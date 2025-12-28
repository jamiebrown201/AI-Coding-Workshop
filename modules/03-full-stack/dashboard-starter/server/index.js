/**
 * Editorial Dashboard API Server
 *
 * This is a starter template for the full-stack feature exercise.
 * Students will implement real-time engagement metrics using this foundation.
 *
 * TODO for students:
 * 1. Decide on real-time approach (WebSockets vs SSE vs polling)
 * 2. Implement engagement metrics endpoints
 * 3. Add authentication (bonus)
 * 4. Implement rate limiting
 */

import express from 'express';
import cors from 'cors';
import { WebSocketServer } from 'ws';
import { createServer } from 'http';

const app = express();
const PORT = process.env.PORT || 3002;

// Middleware
app.use(cors());
app.use(express.json());

// Request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Mock data for articles
const mockArticles = [
  { id: '1', title: 'Breaking: Market Update', views: 1250, comments: 45, likes: 89 },
  { id: '2', title: 'Tech Industry Analysis', views: 980, comments: 32, likes: 67 },
  { id: '3', title: 'Global Economics Report', views: 2100, comments: 78, likes: 145 },
];

// API Routes

/**
 * GET /api/articles
 * Returns list of articles with current engagement metrics
 *
 * TODO: Students should enhance this with:
 * - Pagination
 * - Filtering by date/category
 * - Sorting options
 */
app.get('/api/articles', (req, res) => {
  res.json({
    articles: mockArticles,
    timestamp: new Date().toISOString()
  });
});

/**
 * GET /api/articles/:id/metrics
 * Returns detailed metrics for a specific article
 *
 * TODO: Students should add:
 * - Historical data (views over time)
 * - Demographic breakdown
 * - Traffic sources
 */
app.get('/api/articles/:id/metrics', (req, res) => {
  const article = mockArticles.find(a => a.id === req.params.id);

  if (!article) {
    return res.status(404).json({ error: 'Article not found' });
  }

  res.json({
    articleId: article.id,
    title: article.title,
    metrics: {
      views: article.views,
      comments: article.comments,
      likes: article.likes,
      engagement_rate: ((article.comments + article.likes) / article.views * 100).toFixed(2)
    },
    timestamp: new Date().toISOString()
  });
});

/**
 * POST /api/articles/:id/event
 * Simulates a real-time event (view, comment, like)
 *
 * This endpoint allows testing real-time updates
 */
app.post('/api/articles/:id/event', (req, res) => {
  const article = mockArticles.find(a => a.id === req.params.id);

  if (!article) {
    return res.status(404).json({ error: 'Article not found' });
  }

  const { eventType } = req.body;

  switch(eventType) {
    case 'view':
      article.views += 1;
      break;
    case 'comment':
      article.comments += 1;
      break;
    case 'like':
      article.likes += 1;
      break;
    default:
      return res.status(400).json({ error: 'Invalid event type' });
  }

  // Broadcast update via WebSocket (if implemented)
  broadcastMetricsUpdate(article);

  res.json({
    success: true,
    article: article
  });
});

// Error handling
app.use((err, req, res, next) => {
  console.error('Error:', err);

  if (process.env.NODE_ENV === 'production') {
    res.status(500).json({ error: 'Internal server error' });
  } else {
    res.status(500).json({
      error: err.message,
      stack: err.stack
    });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Create HTTP server
const server = createServer(app);

// WebSocket Setup (Optional - students can implement this)
const wss = new WebSocketServer({ server });

wss.on('connection', (ws) => {
  console.log('WebSocket client connected');

  // Send initial data
  ws.send(JSON.stringify({
    type: 'initial',
    data: mockArticles
  }));

  ws.on('message', (message) => {
    console.log('Received:', message.toString());
  });

  ws.on('close', () => {
    console.log('WebSocket client disconnected');
  });
});

// Broadcast function for real-time updates
function broadcastMetricsUpdate(article) {
  const update = {
    type: 'metrics_update',
    data: article,
    timestamp: new Date().toISOString()
  };

  wss.clients.forEach((client) => {
    if (client.readyState === 1) { // OPEN state
      client.send(JSON.stringify(update));
    }
  });
}

// Simulate random events for testing (optional)
if (process.env.SIMULATE_EVENTS === 'true') {
  setInterval(() => {
    const randomArticle = mockArticles[Math.floor(Math.random() * mockArticles.length)];
    const events = ['view', 'comment', 'like'];
    const randomEvent = events[Math.floor(Math.random() * events.length)];

    switch(randomEvent) {
      case 'view':
        randomArticle.views += 1;
        break;
      case 'comment':
        randomArticle.comments += 1;
        break;
      case 'like':
        randomArticle.likes += 1;
        break;
    }

    broadcastMetricsUpdate(randomArticle);
  }, 3000); // Every 3 seconds
}

// Start server
server.listen(PORT, () => {
  console.log(`\n📊 Editorial Dashboard API`);
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`🔌 WebSocket available on ws://localhost:${PORT}`);
  console.log(`\nEndpoints:`);
  console.log(`  GET  /health`);
  console.log(`  GET  /api/articles`);
  console.log(`  GET  /api/articles/:id/metrics`);
  console.log(`  POST /api/articles/:id/event`);
  console.log(`\nSet SIMULATE_EVENTS=true to generate random events\n`);
});
