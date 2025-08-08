const express = require('express');
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();
const responsesFile = path.join(__dirname, '../data/responses.json');

// Initialize responses file if it doesn't exist
if (!fs.existsSync(responsesFile)) {
  fs.writeFileSync(responsesFile, JSON.stringify([]));
}

// Submit form response
router.post('/:formId', (req, res) => {
  const { answers } = req.body;
  const responses = JSON.parse(fs.readFileSync(responsesFile));
  
  const newResponse = {
    id: uuidv4(),
    formId: req.params.formId,
    answers,
    submittedAt: new Date().toISOString()
  };

  responses.push(newResponse);
  fs.writeFileSync(responsesFile, JSON.stringify(responses, null, 2));
  
  res.json({ success: true });
});

module.exports = router;
