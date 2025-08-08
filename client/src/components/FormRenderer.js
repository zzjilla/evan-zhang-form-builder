import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../utils/api';

function FormRenderer() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [currentAnswer, setCurrentAnswer] = useState('');

  useEffect(() => {
    loadForm();
  }, [id]);

  const loadForm = async () => {
    try {
      const data = await api.getForm(id);
      setForm(data);
      setAnswers(new Array(data.questions.length).fill(''));
    } catch (error) {
      console.error('Error loading form:', error);
    }
  };

  const nextQuestion = () => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = currentAnswer;
    setAnswers(newAnswers);
    
    if (currentQuestion < form.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setCurrentAnswer(newAnswers[currentQuestion + 1]);
    } else {
      submitForm(newAnswers);
    }
  };

  const submitForm = async (finalAnswers) => {
    try {
      await api.submitResponse(id, finalAnswers);
      navigate('/thank-you');
    } catch (error) {
      alert('Error submitting form');
    }
  };

  if (!form) {
    return <div>Loading...</div>;
  }

  const question = form.questions[currentQuestion];
  const progress = ((currentQuestion + 1) / form.questions.length) * 100;

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <div style={{ marginBottom: '20px' }}>
        <div style={{ 
          width: '100%', 
          height: '4px', 
          backgroundColor: '#f0f0f0',
          borderRadius: '2px'
        }}>
          <div style={{ 
            width: `${progress}%`, 
            height: '100%', 
            backgroundColor: '#007bff',
            borderRadius: '2px',
            transition: 'width 0.3s ease'
          }}></div>
        </div>
        <p style={{ textAlign: 'center', margin: '10px 0' }}>
          Question {currentQuestion + 1} of {form.questions.length}
        </p>
      </div>

      <h2>{form.title}</h2>
      
      <div style={{ marginBottom: '30px' }}>
        <h3>{question.text}</h3>
        <input 
          type="text" 
          value={currentAnswer} 
          onChange={(e) => setCurrentAnswer(e.target.value)}
          placeholder="Type your answer here..."
          style={{ 
            width: '100%', 
            padding: '15px', 
            fontSize: '16px',
            border: '2px solid #ddd',
            borderRadius: '5px'
          }}
          onKeyPress={(e) => e.key === 'Enter' && nextQuestion()}
        />
      </div>

      <button 
        onClick={nextQuestion}
        disabled={!currentAnswer.trim()}
        style={{ 
          padding: '15px 30px', 
          fontSize: '16px',
          backgroundColor: currentAnswer.trim() ? '#007bff' : '#ccc',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: currentAnswer.trim() ? 'pointer' : 'not-allowed'
        }}
      >
        {currentQuestion < form.questions.length - 1 ? 'Next' : 'Submit'}
      </button>
    </div>
  );
}

export default FormRenderer;
