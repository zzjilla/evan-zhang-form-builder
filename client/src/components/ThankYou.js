import React from 'react';

function ThankYou() {
  return (
    <div style={{ 
      textAlign: 'center', 
      maxWidth: '600px', 
      margin: '50px auto', 
      padding: '20px' 
    }}>
      <h1>Thank You!</h1>
      <p style={{ fontSize: '18px', color: '#666' }}>
        Your response has been submitted successfully.
      </p>
    </div>
  );
}

export default ThankYou;
