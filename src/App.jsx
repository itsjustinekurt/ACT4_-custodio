import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link, Outlet } from 'react-router-dom';
import HomePage from './Homepage';
import PriceChecker from './PriceChecker';
import ApiPractice from './APIPractice';
import './App.css';

const Layout = () => (
  <div>
    <nav>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/price-checker">Price Checker</Link>
        </li>
        <li>
          <Link to="/api-practice">API Practice</Link>
        </li>
      </ul>
    </nav>
    <Outlet />
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="price-checker" element={<PriceChecker />} />
          <Route path="api-practice" element={<ApiPractice />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;