/**
 * Editorial Dashboard - Main App Component
 *
 * This is a starter template. Students should:
 * 1. Implement real-time updates (WebSocket/SSE/polling)
 * 2. Add visualization components
 * 3. Implement error handling
 * 4. Add loading states
 * 5. Consider accessibility (keyboard nav, screen readers)
 */

import React, { useState, useEffect } from 'react';
import ArticleMetrics from './components/ArticleMetrics';
import './App.css';

const API_URL = 'http://localhost:3002';
const WS_URL = 'ws://localhost:3002';

function App() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [connectionStatus, setConnectionStatus] = useState('disconnected');

  // TODO: Implement WebSocket connection
  // Students should decide: WebSocket vs Server-Sent Events vs Polling
  useEffect(() => {
    // Fetch initial data
    fetchArticles();

    // TODO: Set up real-time connection
    // Option 1: WebSocket
    // const ws = new WebSocket(WS_URL);
    // ws.onopen = () => setConnectionStatus('connected');
    // ws.onmessage = (event) => handleRealtimeUpdate(event);
    // ws.onerror = () => setConnectionStatus('error');
    // ws.onclose = () => setConnectionStatus('disconnected');
    //
    // return () => ws.close();

    // Option 2: Polling (simpler but less efficient)
    // const interval = setInterval(fetchArticles, 5000);
    // return () => clearInterval(interval);
  }, []);

  const fetchArticles = async () => {
    try {
      const response = await fetch(`${API_URL}/api/articles`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setArticles(data.articles);
      setLoading(false);
      setError(null);
    } catch (err) {
      console.error('Failed to fetch articles:', err);
      setError('Failed to load dashboard. Please try again.');
      setLoading(false);
    }
  };

  const handleRealtimeUpdate = (event) => {
    try {
      const update = JSON.parse(event.data);

      if (update.type === 'initial') {
        setArticles(update.data);
        setLoading(false);
      } else if (update.type === 'metrics_update') {
        // Update specific article
        setArticles(prev =>
          prev.map(article =>
            article.id === update.data.id ? update.data : article
          )
        );
      }
    } catch (err) {
      console.error('Failed to parse WebSocket message:', err);
    }
  };

  // Simulate event for testing
  const simulateEvent = async (articleId, eventType) => {
    try {
      await fetch(`${API_URL}/api/articles/${articleId}/event`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eventType })
      });
    } catch (err) {
      console.error('Failed to simulate event:', err);
    }
  };

  if (loading) {
    return (
      <div className="dashboard loading">
        <div className="spinner" aria-label="Loading dashboard"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard error" role="alert">
        <h2>Error</h2>
        <p>{error}</p>
        <button onClick={fetchArticles}>Retry</button>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>📊 Editorial Dashboard</h1>
        <div className="connection-status">
          <span className={`status-indicator ${connectionStatus}`}></span>
          <span>{connectionStatus === 'connected' ? 'Live' : 'Offline'}</span>
        </div>
      </header>

      <main className="dashboard-content">
        <section className="metrics-overview">
          <h2>Real-time Article Metrics</h2>

          {articles.length === 0 ? (
            <p>No articles found.</p>
          ) : (
            <div className="articles-grid">
              {articles.map(article => (
                <ArticleMetrics
                  key={article.id}
                  article={article}
                  onSimulateEvent={simulateEvent}
                />
              ))}
            </div>
          )}
        </section>

        {/* TODO: Students should add:
          - Charts/visualizations
          - Filters (by date, category, etc.)
          - Sorting controls
          - Export functionality
        */}
      </main>

      <footer className="dashboard-footer">
        <p>Last updated: {new Date().toLocaleTimeString()}</p>
      </footer>
    </div>
  );
}

export default App;
