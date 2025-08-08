const express = require('express');
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();
const formsFile = path.join(__dirname, '../data/forms.json');

// Initialize forms file if it doesn't exist
if (!fs.existsSync(formsFile)) {
  fs.writeFileSync(formsFile, JSON.stringify([]));
}

// Get all forms
router.get('/', (req, res) => {
  const forms = JSON.parse(fs.readFileSync(formsFile));
  res.json(forms);
});

// Get specific form
router.get('/:id', (req, res) => {
  const forms = JSON.parse(fs.readFileSync(formsFile));
  const form = forms.find(f => f.id === req.params.id);
  if (!form) {
    return res.status(404).json({ error: 'Form not found' });
  }
  res.json(form);
});

// Create/save form
router.post('/', (req, res) => {
  const { title, questions } = req.body;
  
  if (!questions || questions.length === 0) {
    return res.status(400).json({ error: 'Form must contain at least one question' });
  }

  const forms = JSON.parse(fs.readFileSync(formsFile));
  const newForm = {
    id: uuidv4(),
    title: title || 'Untitled Form',
    questions,
    createdAt: new Date().toISOString()
  };

  forms.push(newForm);
  fs.writeFileSync(formsFile, JSON.stringify(forms, null, 2));
  
  res.json(newForm);
});

module.exports = router;
