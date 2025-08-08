const API_BASE = 'http://localhost:5000/api';

export const api = {
  getForms: () => fetch(`${API_BASE}/forms`).then(res => res.json()),
  
  getForm: (id) => fetch(`${API_BASE}/forms/${id}`).then(res => res.json()),
  
  saveForm: (formData) => 
    fetch(`${API_BASE}/forms`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    }).then(res => res.json()),
  
  submitResponse: (formId, answers) =>
    fetch(`${API_BASE}/responses/${formId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ answers })
    }).then(res => res.json())
};
