import React, { useEffect } from 'react';

function HomePage() {
  useEffect(() => {
    document.title = 'Home';
  }, []);

  return (
    <div>
      <h2>Home Page</h2>
      <p>
        This page explains the following concepts:
        <ul>
          <li><b>Conditional Rendering:</b> Rendering different UI elements based on conditions.</li>
          <li><b>UseEffects:</b>  React hook to perform side effects in functional components.</li>
          <li><b>Routing Components:</b> (BrowserRouter, Routes, Route, Link) - Used for navigation in React apps.</li>
        </ul>
      </p>
    </div>
  );
}

export default HomePage;