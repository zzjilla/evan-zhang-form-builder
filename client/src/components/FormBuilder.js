import React, { useState } from 'react';
import { api } from '../utils/api';

function FormBuilder() {
  const [title, setTitle] = useState('');
  const [questions, setQuestions] = useState([]);
  const [shareableUrl, setShareableUrl] = useState('');

  const addQuestion = () => {
    setQuestions([...questions, { text: '', type: 'text' }]);
  };

  const updateQuestion = (index, text) => {
    const updated = [...questions];
    updated[index].text = text;
    setQuestions(updated);
  };

  const removeQuestion = (index) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const saveForm = async () => {
    if (questions.length === 0) {
      alert('Form must contain at least one question');
      return;
    }

    try {
      const form = await api.saveForm({ title, questions });
      const url = `${window.location.origin}/form/${form.id}`;
      setShareableUrl(url);
    } catch (error) {
      alert('Error saving form');
    }
  };

  if (shareableUrl) {
    return (
      <div>
        <h2>Form Created Successfully!</h2>
        <p><strong>Shareable URL:</strong></p>
        <input 
          type="text" 
          value={shareableUrl} 
          readOnly 
          style={{ width: '100%', padding: '10px', marginBottom: '10px' }}
        />
        <button onClick={() => navigator.clipboard.writeText(shareableUrl)}>
          Copy URL
        </button>
        <br /><br />
        <button onClick={() => setShareableUrl('')}>Create Another Form</button>
      </div>
    );
  }

  return (
    <div>
      <h2>Create New Form</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <label>Form Title:</label><br />
        <input 
          type="text" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter form title"
          style={{ width: '100%', padding: '10px' }}
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h3>Questions</h3>
        {questions.map((question, index) => (
          <div key={index} style={{ marginBottom: '10px', padding: '10px', border: '1px solid #ccc' }}>
            <input 
              type="text" 
              value={question.text} 
              onChange={(e) => updateQuestion(index, e.target.value)}
              placeholder="Enter question text"
              style={{ width: '80%', padding: '5px' }}
            />
            <button onClick={() => removeQuestion(index)} style={{ marginLeft: '10px' }}>
              Remove
            </button>
          </div>
        ))}
        
        <button onClick={addQuestion}>Add Question</button>
      </div>

      <button onClick={saveForm} disabled={questions.length === 0}>
        Save Form
      </button>
    </div>
  );
}

export default FormBuilder;
