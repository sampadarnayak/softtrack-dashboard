import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import {
  BarChart, Bar, AreaChart, Area,
  PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer
} from "recharts";
import { useNavigate } from "react-router-dom";
import './layout.css';
import "./Statistics.css";


const SILVER   = "#c8c4bc";
const SILVER_LT= "#e8e4dc";
const SILVER_DK= "#9a9690";
const GREEN    = "#6fcf97";
const WARM1    = "#b5b0a8";
const WARM2    = "#888480";

const PIE_COLORS = [SILVER_LT, SILVER, SILVER_DK, WARM1, WARM2,
  "#d4d0c8", "#a8a49c", "#787470", "#c0bcb4", "#e0dcd4"];

function useCountUp(target, ms = 1400) {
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


const Tip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'rgba(18,17,16,0.97)',
      border: '1px solid rgba(200,196,188,0.14)',
      borderRadius: '4px',
      padding: '14px 18px',
      boxShadow: '0 20px 60px rgba(0,0,0,0.8)',
      minWidth: '180px',
    }}>
      <p style={{
        fontFamily: 'Lato,sans-serif', fontWeight: 700,
        color: '#4a4640', marginBottom: '10px',
        fontSize: '9px', letterSpacing: '2.5px', textTransform: 'uppercase'
      }}>{label}</p>
      {payload.map((p, i) => (
        <div key={i} style={{ display:'flex', justifyContent:'space-between', gap:'18px', marginBottom:'5px' }}>
          <span style={{
            fontFamily:'Lato,sans-serif', color: p.color,
            fontSize: '12px', display:'flex', alignItems:'center', gap:'7px'
          }}>
            <span style={{width:'5px',height:'5px',borderRadius:'50%',background:p.color,display:'inline-block',flexShrink:0}}/>
            {p.name}
          </span>
          <span style={{ fontFamily:'Lato,sans-serif', color:'#f0ece6', fontSize:'13px', fontWeight:700 }}>
            ₹{Number(p.value).toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
};

const ax = { fontSize: 11, fill: '#4a4640', fontFamily: 'Lato, sans-serif' };

export default function Statistics() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:5000/products").then(r => setProducts(r.data));
  }, []);

  const totalProducts  = products.length;
  const totalRevenue   = useCountUp(Math.round(products.reduce((a,p) => a+(parseFloat(p.final_price)||0),0)/100000));
  const avgProfit      = useCountUp(products.length ? Math.round(products.reduce((a,p) => a+(parseFloat(p.profit)||0),0)/products.length) : 0);
  const totalBudget    = useCountUp(Math.round(products.reduce((a,p) => a+(parseFloat(p.budget)||0),0)/100000));

  const barData = products.map(p => ({
    name: p.name.split(' ')[0],
    'Price':  Math.round((parseFloat(p.final_price)||0)/1000),
    'Profit': Math.round((parseFloat(p.profit)||0)/1000),
    'Budget': Math.round((parseFloat(p.budget)||0)/1000),
  }));

  const areaData = products.map(p => ({
    name: p.name.split(' ')[0],
    Revenue: Math.round((parseFloat(p.final_price)||0)/1000),
    Cost:    Math.round((parseFloat(p.actual_cost)||0)/1000),
    Profit:  Math.round((parseFloat(p.profit)||0)/1000),
  }));

  const domainMap = {};
  products.forEach(p => { if (p.domain) domainMap[p.domain] = (domainMap[p.domain]||0)+1; });
  const domainPie = Object.entries(domainMap).map(([n,v]) => ({ name:n, value:v }));

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sb-top">
          <div className="sb-logo">SoftTrack</div>
        </div>
        <nav className="sb-nav">
          <div className="sb-section-label">Navigation</div>
          <button className="sb-nav-item" onClick={() => navigate('/dashboard')}><span className="sb-icon">▦</span> Dashboard</button>
          <button className="sb-nav-item active"><span className="sb-icon">◈</span> Statistics</button>
        </nav>
      </aside>

      <div className="main-area">
        <div className="main-topbar">
          <span className="topbar-title">Statistics & Analytics</span>
        </div>

        <div className="main-content">

          {}
          <div className="kpi-row">
            <div className="kpi on">
              <div className="kpi-label">Total Products</div>
              <div className="kpi-val silver">{totalProducts}</div>
            </div>
            <div className="kpi on">
              <div className="kpi-label">Total Revenue (Lakhs)</div>
              <div className="kpi-val">{totalRevenue}</div>
            </div>
            <div className="kpi on">
              <div className="kpi-label">Avg. Profit</div>
              <div className="kpi-val green">₹{avgProfit.toLocaleString()}</div>
            </div>
            <div className="kpi on">
              <div className="kpi-label">Total Budget (Lakhs)</div>
              <div className="kpi-val muted">{totalBudget}</div>
            </div>
          </div>

          {}
          <div className="charts-top">

            <div className="chart-card">
              <div className="chart-card-header">
                <div>
                  <div className="chart-card-title">Revenue vs Profit</div>
                  <div className="chart-card-sub">Per product · ₹ thousands</div>
                </div>
                <span className="chart-badge">₹K</span>
              </div>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={barData} barSize={13} barGap={3} margin={{top:4,right:4,bottom:0,left:-14}}>
                  <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
                  <XAxis dataKey="name" tick={ax} axisLine={false} tickLine={false} />
                  <YAxis tick={ax} axisLine={false} tickLine={false} />
                  <Tooltip content={<Tip />} cursor={{fill:'rgba(255,255,255,0.025)'}} />
                  <Bar dataKey="Price"  fill="rgba(200,196,188,0.18)" radius={[3,3,0,0]} />
                  <Bar dataKey="Profit" fill={GREEN}                   radius={[3,3,0,0]} />
                </BarChart>
              </ResponsiveContainer>
              <div className="chart-legend">
                <div className="legend-item"><span className="legend-dot" style={{background:'rgba(200,196,188,0.45)'}}/> Revenue</div>
                <div className="legend-item"><span className="legend-dot" style={{background:GREEN}}/> Profit</div>
              </div>
            </div>

            <div className="chart-card">
              <div className="chart-card-header">
                <div>
                  <div className="chart-card-title">Budget vs Actual Cost</div>
                  <div className="chart-card-sub">Cost efficiency · ₹ thousands</div>
                </div>
                <span className="chart-badge">₹K</span>
              </div>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={barData} barSize={13} barGap={3} margin={{top:4,right:4,bottom:0,left:-14}}>
                  <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
                  <XAxis dataKey="name" tick={ax} axisLine={false} tickLine={false} />
                  <YAxis tick={ax} axisLine={false} tickLine={false} />
                  <Tooltip content={<Tip />} cursor={{fill:'rgba(255,255,255,0.025)'}} />
                  <Bar dataKey="Budget" fill="rgba(200,196,188,0.14)" radius={[3,3,0,0]} />
                  <Bar dataKey="Profit" fill={SILVER}                  radius={[3,3,0,0]} />
                </BarChart>
              </ResponsiveContainer>
              <div className="chart-legend">
                <div className="legend-item"><span className="legend-dot" style={{background:'rgba(200,196,188,0.45)'}}/> Budget</div>
                <div className="legend-item"><span className="legend-dot" style={{background:SILVER}}/> Profit</div>
              </div>
            </div>
          </div>

          {}
          <div className="charts-bottom">

            <div className="chart-card">
              <div className="chart-card-header">
                <div>
                  <div className="chart-card-title">Portfolio Performance</div>
                  <div className="chart-card-sub">Revenue, cost and profit · ₹ thousands</div>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={areaData} margin={{top:4,right:4,bottom:0,left:-14}}>
                  <defs>
                    <linearGradient id="gRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor={SILVER_LT} stopOpacity={0.18}/>
                      <stop offset="95%" stopColor={SILVER_LT} stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="gCost" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor={WARM2} stopOpacity={0.15}/>
                      <stop offset="95%" stopColor={WARM2} stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="gProfit" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor={GREEN} stopOpacity={0.22}/>
                      <stop offset="95%" stopColor={GREEN} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
                  <XAxis dataKey="name" tick={ax} axisLine={false} tickLine={false} />
                  <YAxis tick={ax} axisLine={false} tickLine={false} />
                  <Tooltip content={<Tip />} />
                  <Area type="monotone" dataKey="Revenue" stroke={SILVER_LT} strokeWidth={1.5} fill="url(#gRev)"    dot={false} activeDot={{r:4,fill:SILVER_LT,strokeWidth:0}}/>
                  <Area type="monotone" dataKey="Cost"    stroke={WARM2}     strokeWidth={1.5} fill="url(#gCost)"   dot={false} activeDot={{r:4,fill:WARM2,strokeWidth:0}}/>
                  <Area type="monotone" dataKey="Profit"  stroke={GREEN}     strokeWidth={2.5} fill="url(#gProfit)" dot={{fill:GREEN,r:3,strokeWidth:0}} activeDot={{r:5,fill:GREEN,strokeWidth:0}}/>
                </AreaChart>
              </ResponsiveContainer>
              <div className="chart-legend">
                <div className="legend-item"><span className="legend-dot" style={{background:SILVER_LT}}/> Revenue</div>
                <div className="legend-item"><span className="legend-dot" style={{background:WARM2}}/> Cost</div>
                <div className="legend-item"><span className="legend-dot" style={{background:GREEN}}/> Profit</div>
              </div>
            </div>

            <div className="chart-card">
              <div className="chart-card-header">
                <div>
                  <div className="chart-card-title">Domain Distribution</div>
                  <div className="chart-card-sub">Products by business domain</div>
                </div>
              </div>
              <div style={{position:'relative'}}>
                <ResponsiveContainer width="100%" height={240}>
                  <PieChart>
                    <Pie data={domainPie} dataKey="value" nameKey="name"
                      innerRadius={72} outerRadius={104}
                      stroke="none" paddingAngle={2}>
                      {domainPie.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        background:'rgba(18,17,16,0.97)',
                        border:'1px solid rgba(200,196,188,0.14)',
                        borderRadius:'4px',
                        fontFamily:'Lato,sans-serif',
                        fontSize:'13px', color:'#f0ece6',
                        boxShadow:'0 20px 60px rgba(0,0,0,0.8)'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="donut-center">
                  <span className="donut-center-val">{products.length}</span>
                  <span className="donut-center-lbl">Products</span>
                </div>
              </div>
              <div className="chart-legend" style={{flexWrap:'wrap',gap:'8px 16px'}}>
                {domainPie.map((d,i) => (
                  <div className="legend-item" key={i}>
                    <span className="legend-dot" style={{background:PIE_COLORS[i % PIE_COLORS.length]}}/>
                    {d.name}
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}