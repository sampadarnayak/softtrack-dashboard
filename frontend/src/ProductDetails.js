import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import './layout.css';
import "./ProductDetails.css";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [p, setP] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/product/${id}`).then(r => setP(r.data));
  }, [id]);

  if (!p) return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sb-top">
          <div className="sb-logo"><div className="sb-logo-mark">S</div>SoftTrack</div>
        </div>
      </aside>
      <div className="main-area"><div className="loading">Loading…</div></div>
    </div>
  );

  const fmt = v => `₹${Number(v).toLocaleString()}`;
  const phases = [
    { label: 'Requirement', key: 'requirement_done' },
    { label: 'Design',      key: 'design_done'      },
    { label: 'Coding',      key: 'coding_done'      },
    { label: 'Testing',     key: 'testing_done'     },
    { label: 'Delivery',    key: 'delivery_done'    },
  ];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sb-top">
          <div className="sb-logo">SoftTrack</div>
        </div>
        <nav className="sb-nav">
          <div className="sb-section-label">Navigation</div>
          <button className="sb-nav-item" onClick={() => navigate('/dashboard')}><span className="sb-icon">▦</span> Dashboard</button>
          <button className="sb-nav-item" onClick={() => navigate('/statistics')}><span className="sb-icon">◈</span> Statistics</button>
        </nav>
        <div className="sb-bottom">
          <button className="sb-btn" onClick={() => navigate('/dashboard')}>← Back</button>
        </div>
      </aside>

      <div className="main-area">
        <div className="main-topbar">
          <span className="topbar-title">{p.name}</span>
        </div>

        <div className="main-content">
          <div className="product-hero">
            <div className="ph-eyebrow">Product Details</div>
            <div className="ph-name">{p.name}</div>
            <div className="ph-chips">
              <span className="ph-chip">#{String(p.id).padStart(3,'0')}</span>
              <span className="ph-chip silver-chip">{p.domain}</span>
              <span className="ph-chip">{p.technology_used}</span>
              <span className="ph-chip">{p.timeline_planned}</span>
            </div>
          </div>

          <div className="detail-grid">
            <div className="det-card">
              <div className="det-card-title">Overview</div>
              <div className="det-row"><span className="dl">Technology</span><span className="dv bold">{p.technology_used}</span></div>
              <div className="det-row"><span className="dl">Competitor</span><span className="dv">{p.competitor}</span></div>
              <div className="det-row"><span className="dl">Resources</span><span className="dv sm">{p.resources_used}</span></div>
              <div className="det-row"><span className="dl">Planned Timeline</span><span className="dv">{p.timeline_planned}</span></div>
              <div className="det-row"><span className="dl">Actual Duration</span><span className="dv">{p.actual_duration}</span></div>
            </div>

            <div className="det-card">
              <div className="det-card-title">Financials</div>
              <div className="det-row"><span className="dl">Budget</span><span className="dv">{fmt(p.budget)}</span></div>
              <div className="det-row"><span className="dl">Actual Cost</span><span className="dv">{fmt(p.actual_cost)}</span></div>
              <div className="det-row"><span className="dl">Final Price</span><span className="dv silver">{fmt(p.final_price)}</span></div>
              <div className="det-row"><span className="dl">Profit</span><span className="dv green">{fmt(p.profit)}</span></div>
              <div className="det-row"><span className="dl">Customer Budget</span><span className="dv">{fmt(p.customer_budget)}</span></div>
            </div>

            <div className="det-card">
              <div className="det-card-title">Cost Breakdown</div>
              <div className="det-row"><span className="dl">Requirement</span><span className="dv">{fmt(p.requirement_cost)}</span></div>
              <div className="det-row"><span className="dl">Design</span><span className="dv">{fmt(p.design_cost)}</span></div>
              <div className="det-row"><span className="dl">Coding</span><span className="dv">{fmt(p.coding_cost)}</span></div>
              <div className="det-row"><span className="dl">Testing</span><span className="dv">{fmt(p.testing_cost)}</span></div>
              <div className="det-row"><span className="dl">Maintenance</span><span className="dv">{fmt(p.maintenance_cost)}</span></div>
              <div className="det-row"><span className="dl">Miscellaneous</span><span className="dv">{fmt(p.miscellaneous_cost)}</span></div>
            </div>

            <div className="det-card">
              <div className="det-card-title">Notes & Insights</div>
              <div className="det-row"><span className="dl">Procurement</span><span className="dv">{fmt(p.procurement_cost)}</span></div>
              <div className="det-row"><span className="dl">Outsourcing</span><span className="dv">{fmt(p.outsourcing_cost)}</span></div>
              <div className="det-row" style={{flexDirection:'column',gap:'6px',alignItems:'flex-start'}}>
                <span className="dl">Description</span>
                <span className="dv sm" style={{textAlign:'left'}}>{p.description}</span>
              </div>
              <div className="det-row" style={{flexDirection:'column',gap:'6px',alignItems:'flex-start',borderBottom:'none'}}>
                <span className="dl">Key Takeaways</span>
                <span className="dv sm green" style={{textAlign:'left'}}>{p.key_takeaways}</span>
              </div>
            </div>
          </div>

          <div className="milestone-card">
            <div className="det-card-title">Project Milestones</div>
            <div className="milestone-track">
              {phases.map((ph, i) => {
                const done = p[ph.key] === true;
                return (
                  <div className="ms-phase" key={i}>
                    <div className={`ms-circle ${done ? 'done' : ''}`}>{done ? '✓' : i + 1}</div>
                    <div className={`ms-label ${done ? 'done' : ''}`}>{ph.label}</div>
                    <div className="ms-num">Phase {i + 1}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}