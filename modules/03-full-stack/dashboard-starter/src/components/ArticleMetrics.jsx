/**
 * ArticleMetrics Component
 *
 * Displays engagement metrics for a single article.
 *
 * TODO for students:
 * 1. Add trend indicators (up/down arrows)
 * 2. Add sparkline charts
 * 3. Implement accessibility (ARIA labels, keyboard navigation)
 * 4. Add animations for metric updates
 */

import React from 'react';

function ArticleMetrics({ article, onSimulateEvent }) {
  const engagementRate = (
    ((article.comments + article.likes) / article.views) * 100
  ).toFixed(1);

  return (
    <article className="article-card">
      <header className="article-header">
        <h3>{article.title}</h3>
      </header>

      <div className="metrics">
        <div className="metric">
          <span className="metric-icon">👁️</span>
          <div className="metric-content">
            <span className="metric-value">{article.views.toLocaleString()}</span>
            <span className="metric-label">Views</span>
          </div>
        </div>

        <div className="metric">
          <span className="metric-icon">💬</span>
          <div className="metric-content">
            <span className="metric-value">{article.comments.toLocaleString()}</span>
            <span className="metric-label">Comments</span>
          </div>
        </div>

        <div className="metric">
          <span className="metric-icon">❤️</span>
          <div className="metric-content">
            <span className="metric-value">{article.likes.toLocaleString()}</span>
            <span className="metric-label">Likes</span>
          </div>
        </div>

        <div className="metric engagement">
          <span className="metric-icon">📈</span>
          <div className="metric-content">
            <span className="metric-value">{engagementRate}%</span>
            <span className="metric-label">Engagement</span>
          </div>
        </div>
      </div>

      {/* Testing controls (remove in production) */}
      {onSimulateEvent && (
        <div className="test-controls">
          <p className="test-label">Simulate Event:</p>
          <button
            onClick={() => onSimulateEvent(article.id, 'view')}
            aria-label={`Simulate view for ${article.title}`}
          >
            👁️ View
          </button>
          <button
            onClick={() => onSimulateEvent(article.id, 'comment')}
            aria-label={`Simulate comment for ${article.title}`}
          >
            💬 Comment
          </button>
          <button
            onClick={() => onSimulateEvent(article.id, 'like')}
            aria-label={`Simulate like for ${article.title}`}
          >
            ❤️ Like
          </button>
        </div>
      )}
    </article>
  );
}

export default ArticleMetrics;
