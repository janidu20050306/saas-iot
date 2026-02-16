import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { prisma } from './lib/prisma';
import { redis } from './lib/redis';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});


// Priority Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Health Check
app.get('/health', async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    await redis.ping();
    res.status(200).json({ 
      status: 'healthy', 
      services: { db: 'up', redis: 'up' },
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(503).json({ 
      status: 'unhealthy', 
      error: error instanceof Error ? error.message : 'Unknown error' 
    });
  }
});

// Ingestion Pipeline Endpoint (MVP)
app.post('/api/v1/energy-ingest', async (req, res) => {
  const { device_id, power_kw, voltage_v, current_a, timestamp } = req.body;

  if (!device_id || power_kw === undefined || power_kw === null) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    // 1. Push to Redis Stream for Async Processing (ML Engine will consume this)
    await redis.xadd('energy-stream', '*', 
      'device_id', device_id,
      'power_kw', power_kw.toString(),
      'voltage_v', (voltage_v || 0).toString(),
      'current_a', (current_a || 0).toString(),
      'timestamp', timestamp || new Date().toISOString()
    );

    // 2. Broadcast to real-time dashboard via Socket.io
    io.emit(`device:${device_id}:reading`, {
      device_id,
      power_kw,
      voltage_v,
      current_a,
      timestamp: timestamp || new Date().toISOString()
    });

    res.status(202).json({ message: 'Reading accepted', correlation_id: Date.now() });
  } catch (error) {
    console.error('Ingestion Error:', error);
    res.status(500).json({ error: 'Failed to ingest data' });
  }
});

// Start Server
const PORT = process.env.PORT || 4000;
httpServer.listen(PORT, () => {
  console.log(`🚀 EnergyPulse Backend running on port ${PORT}`);
  console.log(`📡 Ingestion stream initialized: energy-stream`);
});

// Graceful Shutdown
process.on('SIGTERM', async () => {
  console.log('SIGTERM signal received: closing connections');
  await prisma.$disconnect();
  await redis.quit();
  httpServer.close();
});
