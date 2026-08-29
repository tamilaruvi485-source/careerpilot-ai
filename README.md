# CareerPilot AI

CareerPilot AI is an AI-powered job application tracker that helps job seekers organize their applications and understand how well their skills match a job description.

## Project Brief

CareerPilot AI is designed for job seekers who want to track their job applications and get quick, practical feedback on their suitability for different roles. The application combines a simple application tracker with an AI Career Analyzer that compares a candidate's skills with a job description and provides a match score, strengths, missing skills, preparation suggestions, and interview questions. I chose this idea because managing multiple job applications and understanding skill gaps can be difficult, and I wanted to build a small production-ready tool that solves both problems in one place.

## Live Application

https://careerpilot-ai-tamilaruvi.vercel.app/

The application is deployed and available as a live production application.

## Repository

https://github.com/tamilaruvi485-source/careerpilot-ai

## Features

- Add and manage job applications
- Track application status
- Search and filter applications
- Store application data using browser localStorage
- AI-powered job fit analysis
- Match score from 0–100
- Required skills extracted from the job description
- Candidate strengths
- Missing skills
- Practical preparation suggestions
- Role-specific interview questions
- Loading, empty, and error states
- Responsive frontend interface
- Accessible UI components
- Unit and component tests

## AI Integration

The CareerPilot AI Analyzer uses Google's Gemini API through a secure Vercel serverless API route.

The browser sends the job description and candidate skills to:

`/api/analyze`

The Gemini API key is stored as a server-side environment variable and is never exposed directly to the browser.

The AI is instructed to return a structured JSON response containing:

- `matchScore`
- `requiredSkills`
- `strengths`
- `missingSkills`
- `suggestions`
- `interviewQuestions`

The response is parsed and validated before being returned to the frontend. This prevents malformed AI output from breaking the application.

The analyzer considers the complete skills input provided by the candidate rather than limiting the analysis to only the first few skills.

## Error Handling and Resilience

The application handles several failure scenarios safely:

- Missing job description
- Missing candidate skills
- Missing AI API configuration
- Gemini authentication errors
- Gemini rate-limit errors
- Network failures
- Invalid AI responses
- Empty AI responses
- Malformed JSON responses
- Corrupted localStorage data

Instead of exposing technical errors to users, the application displays clear user-friendly error messages.

## Architecture

### Frontend

The frontend is built with React and Vite.

Main responsibilities include:

- Application tracking
- Application form
- Application list
- Search and filtering
- AI analyzer interface
- AI result display
- Navigation and responsive UI

### API

The `api/analyze.js` serverless function handles AI requests.

It:

1. Validates the incoming request.
2. Reads the Gemini API key from the server environment.
3. Builds the AI prompt.
4. Sends the request to Gemini.
5. Handles API and network errors.
6. Parses and validates the AI response.
7. Returns structured analysis data to the frontend.

### Data Storage

Application tracker data is stored locally in the browser using `localStorage`.

This keeps the application simple and avoids requiring a separate database for the current scope.

## Project Structure

```text
careerpilot-ai/
├── api/
│   ├── analyze.js
│   └── _analysisParser.js
├── src/
│   ├── components/
│   │   ├── AiAnalyzerView.jsx
│   │   ├── AiResultDisplay.jsx
│   │   ├── ApplicationCard.jsx
│   │   ├── ApplicationForm.jsx
│   │   ├── ApplicationList.jsx
│   │   ├── ApplicationTrackerView.jsx
│   │   ├── EmptyState.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── NavTabs.jsx
│   │   └── SearchFilterBar.jsx
│   ├── hooks/
│   │   └── useApplications.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── tests/
│   ├── AiAnalyzerView.test.jsx
│   ├── ApplicationForm.test.jsx
│   ├── ApplicationList.test.jsx
│   ├── SearchFilter.test.jsx
│   ├── analysisParser.test.js
│   ├── setup.js
│   └── useApplications.test.js
├── index.html
├── package.json
├── vercel.json
└── vite.config.js

Setup and Run Locally
Requirements
Node.js
npm
Gemini API key
Installation

Clone the repository:

git clone https://github.com/tamilaruvi485-source/careerpilot-ai.git
cd careerpilot-ai

Install dependencies:

npm install

Create the required environment variable:

GEMINI_API_KEY=your_gemini_api_key

For local development, place the variable in the appropriate environment configuration used by the Vercel serverless function.

Start the development server:

npm run dev

Open the local URL shown by Vite in the terminal.

Testing

The project uses Vitest and React Testing Library.

Run the complete test suite:

npm test

The test suite covers:

AI analyzer behavior
Application form behavior
Application list behavior
Search and filtering
AI response parsing and validation
localStorage handling
Error and failure paths
Test Result

The current test suite contains:

6 test files
37 passing tests

All tests pass successfully.

Accessibility and Performance

The deployed application was tested using Lighthouse and WAVE.

The audits were used to check:

Accessibility
Performance
Best practices
Mobile usability
WCAG-related accessibility issues

Accessibility findings were reviewed and improvements were made to the application UI based on the audit results.

Deployment

The application is deployed using Vercel.

Production deployment:

https://careerpilot-ai-tamilaruvi.vercel.app/

The GitHub repository is connected to the project and the application can be redeployed from the main branch.

Deployment Checklist
 Application builds successfully
 Application deployed to production
 Production URL tested
 AI API environment variable configured
 AI functionality tested
 Error states implemented
 Tests written and passing
 Accessibility audit completed
 Lighthouse audit completed
 Repository pushed to GitHub
 README documentation added
Rollback Plan

The project source code is maintained in GitHub on the main branch.

If a production deployment introduces a problem, the previous working commit can be restored and redeployed through Vercel.

Known Limitations
Application data is stored in browser localStorage, so it is not synchronized between devices.
AI analysis depends on the availability and limits of the Gemini API.
The application currently focuses on individual job seekers rather than teams or organizations.
There is no authentication or cloud database in the current version.
Future Improvements

Possible future improvements include:

User authentication
Cloud-based application storage
Resume upload and AI resume analysis
Automatic job description importing
Job recommendation features
Application reminders
Email notifications
More detailed analytics and application statistics
Support for additional AI providers
Reflection

The hardest part of this project was connecting the AI capability to a real frontend workflow while keeping the application reliable when the AI service fails. It was important to make the AI feature useful rather than simply adding a chatbot. Building structured AI responses, validating the returned data, and handling network and API failures helped me understand the importance of resilience in AI-powered applications.

If I built the project again, I would plan the data model and API architecture earlier and add automated end-to-end testing sooner. I would also consider using a backend database from the beginning if the application needed to support multiple devices or users.

One thing I learned that surprised me was how much work is required after the main feature is working. Accessibility testing, error handling, testing, performance checks, documentation, and deployment are all important parts of making a project production-ready.

Author

Tamilaruvi S

CareerPilot AI — FlyRank AI Internship Capstone