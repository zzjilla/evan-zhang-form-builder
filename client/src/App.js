import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import FormBuilder from './components/FormBuilder';
import FormList from './components/FormList';
import FormRenderer from './components/FormRenderer';
import ThankYou from './components/ThankYou';

function App() {
  return (
    <Router>
      <div style={{ padding: '20px' }}>
        <nav style={{ marginBottom: '20px' }}>
          <Link to="/" style={{ marginRight: '20px' }}>My Forms</Link>
          <Link to="/create">Create Form</Link>
        </nav>
        
        <Routes>
          <Route path="/" element={<FormList />} />
          <Route path="/create" element={<FormBuilder />} />
          <Route path="/form/:id" element={<FormRenderer />} />
          <Route path="/thank-you" element={<ThankYou />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
