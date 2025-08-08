import React, { useState, useEffect } from 'react';
import { api } from '../utils/api';

function FormList() {
  const [forms, setForms] = useState([]);

  useEffect(() => {
    loadForms();
  }, []);

  const loadForms = async () => {
    try {
      const data = await api.getForms();
      setForms(data);
    } catch (error) {
      console.error('Error loading forms:', error);
    }
  };

  const copyUrl = (formId) => {
    const url = `${window.location.origin}/form/${formId}`;
    navigator.clipboard.writeText(url);
    alert('URL copied to clipboard!');
  };

  return (
    <div>
      <h2>My Forms</h2>
      
      {forms.length === 0 ? (
        <p>No forms created yet. <a href="/create">Create your first form</a></p>
      ) : (
        <div>
          {forms.map(form => (
            <div key={form.id} style={{ 
              border: '1px solid #ccc', 
              padding: '15px', 
              marginBottom: '10px',
              borderRadius: '5px'
            }}>
              <h3>{form.title}</h3>
              <p>{form.questions.length} question(s)</p>
              <p>Created: {new Date(form.createdAt).toLocaleDateString()}</p>
              
              <div style={{ marginTop: '10px' }}>
                <strong>Shareable URL:</strong><br />
                <input 
                  type="text" 
                  value={`${window.location.origin}/form/${form.id}`}
                  readOnly 
                  style={{ width: '70%', padding: '5px', marginRight: '10px' }}
                />
                <button onClick={() => copyUrl(form.id)}>Copy</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FormList;
