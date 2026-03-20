import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { saveAs } from "file-saver";
import './layout.css';
import "./Dashboard.css";

function useCountUp(target, ms = 1300) {
  const [n, setN] = useState(0);
  const r = useRef(null);
  useEffect(() => {
    if (!target) return;
    let s = null;
    const step = ts => {
      if (!s) s = ts;
      const p = Math.min((ts - s) / ms, 1);
      setN(Math.floor((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) r.current = requestAnimationFrame(step);
    };
    r.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(r.current);
  }, [target, ms]);
  return n;
}

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:5000/products").then(r => setProducts(r.data));
  }, []);

  const totalBudget = useCountUp(Math.round(products.reduce((a, p) => a + (parseFloat(p.budget) || 0), 0) / 100000));
  const avgProfit   = useCountUp(products.length ? Math.round(products.reduce((a, p) => a + (parseFloat(p.profit) || 0), 0) / products.length) : 0);
  const tech = {};
  products.forEach(p => { if (p.technology_used) tech[p.technology_used] = (tech[p.technology_used] || 0) + 1; });
  const topTech = Object.entries(tech).sort((a, b) => b[1] - a[1])[0]?.[0] || "—";

  const exportExcel = () => {
    axios.get("http://localhost:5000/export/excel", { responseType: 'blob' })
      .then(r => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([r.data])); a.download = 'products.xlsx'; document.body.appendChild(a); a.click(); })
      .catch(() => alert("Export failed."));
  };
  const exportPDF = () => {
    axios.get("http://localhost:5000/export/pdf", { responseType: "blob" })
      .then(r => saveAs(new Blob([r.data], { type: 'application/pdf' }), "products.pdf"));
  };

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  ).slice(0, 7);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sb-top">
          <div className="sb-logo">
            
            SoftTrack
          </div>
        </div>
        <nav className="sb-nav">
          <div className="sb-section-label">Navigation</div>
          <button className="sb-nav-item active"><span className="sb-icon">▦</span> Dashboard</button>
          <button className="sb-nav-item" onClick={() => navigate('/statistics')}><span className="sb-icon">◈</span> Statistics</button>
        </nav>
        <div className="sb-bottom">
          <button className="sb-btn" onClick={exportExcel}>↓ Export Excel</button>
          <button className="sb-btn silver" onClick={exportPDF}>↓ Export PDF</button>
        </div>
      </aside>

      <div className="main-area">
        <div className="main-topbar">
          <span className="topbar-title">Dashboard</span>
          <div className="search-wrap">
            <span className="search-ico">⌕</span>
            <input
              className="search-input"
              placeholder="Search products…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="main-content">
          <div className="kpi-row">
            <div className="kpi">
              <div className="kpi-label">Total Products</div>
              <div className="kpi-val silver">{products.length}</div>
            </div>
            <div className="kpi">
              <div className="kpi-label">Total Budget (Lakhs)</div>
              <div className="kpi-val">{totalBudget}</div>
            </div>
            <div className="kpi">
              <div className="kpi-label">Avg. Profit</div>
              <div className="kpi-val green">₹{avgProfit.toLocaleString()}</div>
            </div>
            <div className="kpi">
              <div className="kpi-label">Top Technology</div>
              <div className="kpi-val sm">{topTech}</div>
            </div>
          </div>

          <div className="table-card">
            <div className="tc-header">
              <span className="tc-title">All Products</span>
              <span className="tc-badge">{products.length} Records</span>
            </div>
            <table className="products-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Product Name</th>
                  <th>Domain</th>
                  <th>Technology</th>
                  <th>Final Price</th>
                  <th>Profit</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(p => (
                  <tr key={p.id}>
                    <td><span className="p-id">#{String(p.id).padStart(3,'0')}</span></td>
                    <td><span className="p-name">{p.name}</span></td>
                    <td><span className="domain-tag">{p.domain}</span></td>
                    <td className="td-tech">{p.technology_used}</td>
                    <td><span className="p-price">₹{Number(p.final_price).toLocaleString()}</span></td>
                    <td><span className="p-profit">₹{Number(p.profit).toLocaleString()}</span></td>
                    <td>
                      <button className="view-btn" onClick={() => navigate(`/product/${p.id}`)}>
                        View →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}