# Form Builder Application

A simple web application for building forms and collecting responses.

## Features

- Create forms with text questions
- Generate shareable URLs for forms
- One-question-at-a-time form rendering
- Response collection and storage
- Form management dashboard

## Setup

1. Install dependencies:
```bash
npm install
cd server && npm install
cd ../client && npm install
```

2. Start the application:
```bash
npm run dev
```

This will start:
- Backend server on http://localhost:5000
- Frontend client on http://localhost:3000

## Usage

1. Visit http://localhost:3000 to see your forms
2. Click "Create Form" to build a new form
3. Add questions and save the form
4. Copy the generated shareable URL
5. Share the URL with respondents
6. Responses are automatically collected

## Project Structure

```
├── server/          # Node.js/Express backend
│   ├── routes/      # API routes
│   └── data/        # JSON file storage
├── client/          # React frontend
│   └── src/
│       └── components/  # React components
└── package.json     # Root package with dev scripts
```
