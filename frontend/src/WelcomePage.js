import React from 'react';
import { useNavigate } from 'react-router-dom';
import './WelcomePage.css';

const TICKER_ITEMS = [
  { label: 'Products Tracked', val: '10' },
  { label: 'Portfolio Value',   val: '₹8M+' },
  { label: 'Domains Covered',   val: '5' },
  { label: 'Avg Profit Margin', val: '28%' },
  { label: 'Technologies',      val: '8' },
  { label: 'Completed Phases',  val: '34' },
  { label: 'Active Projects',   val: '10' },
  { label: 'Total Budget',      val: '₹6.8M' },
];

export default function WelcomePage() {
  const navigate = useNavigate();
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="welcome-page">
      <div className="ambient-glow" />

      {}
      <div className="wl">
        <div className="wl-logo">
          
          SoftTrack
        </div>

        <div className="wl-mid">
          <div className="wl-eyebrow">Enterprise Intelligence Platform</div>
          <h1 className="wl-h1">
            Your portfolio,<br />
            <span className="accent">mastered.</span>
          </h1>
          <p className="wl-desc">
            A precision command centre for software products. Every rupee, every milestone, every insight — in one place.
          </p>
          <button className="wl-cta" onClick={() => navigate('/dashboard')}>
            <span className="wl-cta-inner">
              Enter Dashboard
              <span className="wl-cta-arr">→</span>
            </span>
          </button>
        </div>

        <div className="wl-stats">
          <div className="ws">
            <div className="ws-val">10</div>
            <div className="ws-lbl">Products</div>
          </div>
          <div className="ws">
            <div className="ws-val">₹8M</div>
            <div className="ws-lbl">Portfolio</div>
          </div>
          <div className="ws">
            <div className="ws-val">5</div>
            <div className="ws-lbl">Domains</div>
          </div>
        </div>
      </div>

      {}
      <div className="wr">
        <div className="wr-inner">
          <div className="wr-label">Platform Capabilities</div>
          <div className="feat-list">
            {[
              { icon: '◈', title: 'Financial Intelligence', desc: 'Budget, cost and profit broken down per product' },
              { icon: '◎', title: 'Milestone Tracking',     desc: 'Phase-by-phase status from requirement to delivery' },
              { icon: '▦', title: 'Analytics & Charts',     desc: 'Visual breakdowns across your entire portfolio' },
              { icon: '↓', title: 'One-click Export',       desc: 'Download as Excel or PDF instantly' },
            ].map((f, i) => (
              <div className="feat-row" key={i}>
                <div className="feat-icon">{f.icon}</div>
                <div className="feat-text">
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {}
      <div className="ticker-wrap">
        <div className="ticker-track">
          {doubled.map((item, i) => (
            <div className="ticker-item" key={i}>
              <div className="ticker-dot" />
              {item.label}: <span className="ticker-val">&nbsp;{item.val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}