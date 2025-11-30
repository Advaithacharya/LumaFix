require('dotenv').config();
const http = require('http');
const express = require('express');
const { Server } = require('socket.io');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const mongoSanitize = require('express-mongo-sanitize');
const xss = require('xss-clean');
const path = require('path');

const connectDB = require('./src/config/db');
const { registerJobs } = require('./src/jobs/scheduler');
const apiRouter = require('./src/routes');

const PORT = process.env.PORT || 4000;

async function start() {
  await connectDB();

  const app = express();
  const server = http.createServer(app);
  const io = new Server(server, {
    cors: {
      origin: process.env.CORS_ORIGIN?.split(',') || '*',
      credentials: true,
    },
  });

  app.set('io', io);

  app.use(helmet());
  app.use(compression());
  app.use(morgan('dev'));
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser());
  app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') || '*', credentials: true }));
  app.use(mongoSanitize());
  app.use(xss());

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/api', apiRouter);

app.get('/twilio-alert', (req, res) => {
  res.set('Content-Type', 'text/xml');
  const { reportId, reminder } = req.query;
  const message = reminder ? 'Reminder: You have an unresolved IT report. Please check your dashboard.' : 'You have a new IT report assigned. Please check your dashboard.';
  res.send(`<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="alice">${message}</Say>
</Response>`);
});

app.get('/health', (req, res) => res.json({ ok: true }));

  io.on('connection', (socket) => {
    // Optionally authenticate socket here if needed
    socket.on('disconnect', () => {});
  });

  registerJobs(app);

  server.listen(PORT, '0.0.0.0', () => console.log(`LumaFix API listening on :${PORT}`));
}

start().catch((err) => {
  console.error('Fatal startup error', err);
  process.exit(1);
});
