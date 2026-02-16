import os
import json
import time
import logging
import numpy as np
import pandas as pd
from fastapi import FastAPI, BackgroundTasks
from pydantic import BaseModel
from sklearn.ensemble import IsolationForest
from redis import Redis
from dotenv import load_dotenv

load_dotenv()

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("energy-pulse-ml")

app = FastAPI(title="EnergyPulse ML Engine")
redis_client = Redis.from_url(os.getenv("REDIS_URL", "redis://localhost:6379"), decode_responses=True)

class AnomalyDetector:
    def __init__(self):
        self.model = IsolationForest(contamination=0.05, random_state=42)
        self.is_trained = False
        self.history = []

    def train_initial(self, data):
        if len(data) > 10:
            self.model.fit(data)
            self.is_trained = True
            logger.info("Initial model training complete.")

    def detect(self, features):
        if not self.is_trained:
            self.history.append(features)
            if len(self.history) >= 20:
                self.train_initial(np.array(self.history))
            return False, 0.5
        
        score = self.model.decision_function([features])[0]
        prediction = self.model.predict([features])[0]
        is_anomaly = prediction == -1
        # Simple confidence score
        confidence = 1 / (1 + np.exp(score))
        return is_anomaly, float(confidence)

detector = AnomalyDetector()

@app.get("/health")
def health():
    return {"status": "healthy", "model_trained": detector.is_trained}

def process_stream():
    """Background task to consume from Redis stream"""
    stream_key = "energy-stream"
    group_name = "ml-analyzers"
    consumer_name = "engine-1"

    try:
        redis_client.xgroup_create(stream_key, group_name, id="0", mkstream=True)
    except:
        pass # Group already exists

    logger.info(f"Started consuming from {stream_key}...")
    
    while True:
        try:
            # Read from stream
            messages = redis_client.xreadgroup(group_name, consumer_name, {stream_key: ">"}, count=10, block=2000)
            
            for stream, msg_list in messages:
                for msg_id, data in msg_list:
                    device_id = data.get("device_id")
                    power_kw = float(data.get("power_kw", 0))
                    voltage_v = float(data.get("voltage_v", 0))
                    current_a = float(data.get("current_a", 0))
                    
                    features = [power_kw, voltage_v, current_a]
                    is_anomaly, confidence = detector.detect(features)
                    
                    if is_anomaly:
                        logger.warning(f"🚨 ANOMALY detected for {device_id}! Confidence: {confidence:.2f}")
                        # In real production, this would async-publish to an 'anomalies-stream'
                        # or call a webhook on the backend.
                        redis_client.xadd("anomalies-stream", {
                            "device_id": device_id,
                            "type": "statistical_outlier",
                            "severity": "high" if confidence > 0.8 else "medium",
                            "value": str(power_kw),
                            "confidence": str(confidence),
                            "timestamp": data.get("timestamp")
                        })
                    
                    # Acknowledge message
                    redis_client.xack(stream_key, group_name, msg_id)
                    
        except Exception as e:
            logger.error(f"Stream processing error: {e}")
            time.sleep(5)

@app.on_event("startup")
async def startup_event():
    import threading
    thread = threading.Thread(target=process_stream, daemon=True)
    thread.start()
    logger.info("Background stream consumer started.")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
