import os
import time
import random
import requests
import logging
from datetime import datetime, timedelta
from dotenv import load_dotenv

load_dotenv()

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("energy-pulse-simulator")

class RealisticEnergySimulator:
    def __init__(self, backend_url):
        self.backend_url = backend_url
        self.locations = [
            {'id': 'loc-1', 'baseline': 45, 'variance': 15}, # Northeast Manufacturing Hub
        ]
        self.devices = [
            {'location': 'loc-1', 'device_id': 'meter-1-uuid', 'type': 'smart_meter'},
            {'location': 'loc-1', 'device_id': 'hvac-1-uuid', 'type': 'hvac'},
            {'location': 'loc-1', 'device_id': 'motor-1-uuid', 'type': 'machinery'},
        ]
    
    def _interpolate_hourly(self, hour, hourly_factor):
        hours = sorted(hourly_factor.keys())
        if hour in hourly_factor:
            return hourly_factor[hour]
        
        # Find neighboring hours
        smaller = max([h for h in hours if h < hour], default=max(hours))
        larger = min([h for h in hours if h > hour], default=min(hours))
        
        # Simple linear interpolation
        span = (larger - smaller) % 24
        if span == 0: return hourly_factor[smaller]
        
        pos = (hour - smaller) % 24
        weight = pos / span
        return hourly_factor[smaller] * (1 - weight) + hourly_factor[larger] * weight

    def simulate_realistic_pattern(self, device, timestamp):
        hour = timestamp.hour
        day_of_week = timestamp.weekday()
        
        hourly_factor = {
            6: 0.3, 9: 0.8, 12: 1.0, 17: 1.1, 20: 0.7, 23: 0.2
        }
        
        base_factor = self._interpolate_hourly(hour, hourly_factor)
        if day_of_week >= 5: base_factor *= 0.6
        
        location = next(l for l in self.locations if l['id'] == 'loc-1') # Simplified
        power_kw = location['baseline'] * base_factor + random.gauss(0, location['variance'] * 0.1)
        
        # Add occasional anomalies (5% chance)
        if random.random() < 0.05:
            power_kw *= random.uniform(1.3, 2.2)
        
        power_kw += random.gauss(0, power_kw * 0.02)
        return max(0, power_kw)

    def stream_to_backend(self):
        logger.info(f"🚀 Starting energy stream to {self.backend_url}")
        while True:
            for device in self.devices:
                now = datetime.now()
                power_kw = self.simulate_realistic_pattern(device, now)
                
                payload = {
                    'location_id': device['location'],
                    'device_id': device['device_id'],
                    'power_kw': round(power_kw, 3),
                    'voltage_v': round(240 + random.gauss(0, 2), 2),
                    'current_a': round(power_kw / 0.24, 2),
                    'temperature_c': round(22 + random.gauss(0, 1), 2),
                    'timestamp': now.isoformat()
                }
                
                try:
                    res = requests.post(f"{self.backend_url}/api/v1/energy-ingest", json=payload)
                    if res.status_code == 202:
                        logger.info(f"✓ Sent {device['device_id']}: {payload['power_kw']} kW")
                except Exception as e:
                    logger.error(f"Failed to stream: {e}")
            
            time.sleep(random.randint(5, 10)) # Real-time simulation freq

if __name__ == "__main__":
    BACKEND_URL = os.getenv("BACKEND_URL", "http://localhost:4000")
    simulator = RealisticEnergySimulator(BACKEND_URL)
    simulator.stream_to_backend()
