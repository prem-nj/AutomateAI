# AutomateAI – AI-Powered Workflow Automation Platform

\<p align="center">   \<img src="screenshots/automateai-demo.gif" alt="AutomateAI Project Demo" width="100%"> \</p>

\<p align="center">   \<b>Automate Repetitive Tasks. Work Smarter with AI.\</b> \</p>

\<p align="center">
&#x20; An intelligent AI-powered automation platform that executes everyday tasks using AI agents, LangGraph, Groq and Model Context Protocol (MCP).
\</p>

---

## About the Project

AutomateAI is a full-stack AI-powered workflow automation platform that enables users to automate everyday digital tasks using natural language instructions.

The platform integrates Large Language Models (LLMs), LangGraph and MCP to understand user requests, select appropriate tools and execute tasks through external service integrations.

Instead of manually performing repetitive operations across multiple applications, users can interact with AI agents to automate tasks such as email management, calendar scheduling, image analysis and social media publishing.

## Features

- AI-powered intelligent agents.
- Natural language-based task execution.
- LangGraph workflow orchestration.
- Model Context Protocol (MCP) integration.
- Gmail integration for email automation.
- Google Calendar event management.
- AI-powered image analysis.
- Instagram image publishing.
- Google OAuth authentication.
- Modular and extensible architecture.

## Tech Stack

| Technology   | Purpose                      |
| ------------ | ---------------------------- |
| React.js     | Frontend development         |
| Vite         | Frontend build tool          |
| Node.js      | Backend runtime              |
| Express.js   | Backend framework            |
| MongoDB      | Database                     |
| LangChain    | LLM application development  |
| LangGraph    | AI agent orchestration       |
| Groq         | LLM inference                |
| Gemini API   | AI integration               |
| MCP          | Tool and service integration |
| Google OAuth | Authentication               |
| Tailwind CSS | UI styling                   |

## Architecture

```text
User
 |
 v
React.js Frontend
 |
 v
Node.js + Express.js
 |
 v
LangGraph Agent
 |
 v
Groq LLM
 |
 v
Tool Selection
 |
 v
MCP Integration
 |
 +----------+-----------+-----------+
 |          |           |           |
 v          v           v           v
 Gmail    Calendar   Image AI    Instagram
 |          |           |           |
 +----------+-----------+-----------+
 |
 v
 Tool Execution
 |
 v
 Response to User
```

## Available Tools

| Tool                    | Description                         |
| ----------------------- | ----------------------------------- |
| Current Time            | Retrieves the current date and time |
| Send Email              | Sends emails through Gmail          |
| List Emails             | Retrieves email messages            |
| Read Email              | Reads individual email messages     |
| Create Calendar Event   | Creates calendar events             |
| List Calendar Events    | Retrieves scheduled events          |
| Analyze Image           | Analyzes images using AI            |
| Publish Instagram Image | Publishes images to Instagram       |

## Project Structure

```text
AutomateAI/
├── Frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   └── App.jsx
│   └── package.json
│
├── Backend/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── MCP/
│   ├── index.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone Repository

```bash
git clone https://github.com/prem-nj/AutomateAI.git
cd AutomateAI
```

### 2. Install Backend Dependencies

```bash
cd Backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../Frontend
npm install
```

### 4. Configure Environment Variables

Create the required `.env` files and configure your API credentials.

Example:

```env
PORT=5000
MONGODB_URI=your_mongodb_uri
GROQ_API_KEY=your_groq_api_key
GEMINI_API_KEY=your_gemini_api_key
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

Configure additional OAuth and third-party service credentials as required.

**Never upload API keys, passwords or private credentials to GitHub.**

### 5. Start Backend

```bash
cd Backend
npm run dev
```

### 6. Start Frontend

```bash
cd Frontend
npm run dev
```

Open the local URL provided by Vite.

## Workflow

1. User enters a task using natural language.
2. Backend receives the request.
3. LangGraph manages the agent workflow.
4. Groq LLM interprets the instruction.
5. The agent selects the appropriate tool.
6. MCP connects with the relevant external service.
7. The tool executes the requested operation.
8. The result is returned to the user.

## Future Enhancements

- Drag-and-drop workflow builder.
- Advanced multi-agent collaboration.
- More third-party integrations.
- Scheduled automation.
- Automation execution history.
- Workflow monitoring and analytics.

## Author

**Prem Navnath Jadhav**

- GitHub: [prem-nj](https://github.com/prem-nj)
- LinkedIn: [Prem Navnath Jadhav](https://www.linkedin.com/in/prem-navnath-jadhav/)

---

\<p align="center">
&#x20; \*\*Automate Smarter. Work Faster. Build with AI.\*\*
\</p>
