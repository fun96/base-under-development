import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <div className="container">
        <div className="content">
          <h1 className="title">Base under development</h1>
          
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: '60%' }}></div>
            </div>
            <span className="progress-text">60%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
