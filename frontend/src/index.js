import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./Dashboard";
import ProductDetails from "./ProductDetails";
import Statistics from "./Statistics";
import WelcomePage from "./WelcomePage";  
import "./Dashboard.css";
import './index.css';


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<WelcomePage />} />    
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/statistics" element={<Statistics />} />
    </Routes>
  </BrowserRouter>
);
