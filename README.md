<div align="center">

# AutoMate AI

### Your Personal AI Automation Platform

Create custom AI agents and automate your everyday tasks: read and send email, manage your calendar and publish to Instagram.

![Demo]<img width="1024" height="576" alt="AutoMate-AI-Demo-under10MB" src="https://github.com/user-attachments/assets/8ed3f428-4ffb-44e7-ba9d-7a88eee7de14" />





</div>

---

## Overview

Everyday work is spread across many apps: checking email, scheduling events, posting online. **AutoMate AI** brings these into one chat workspace where AI agents do the work for you. Each agent has its own instructions, AI model and set of tools, and you stay in control: emails are shown for your approval before they are sent.

## Features

- **Custom AI agents**: name an agent, write its instructions, pick an AI model and choose the tools it can use.
- **Multiple agents, one chat**: keep agents such as an Email Assistant, a Personal AI Assistant and Cricket Live Updates, and switch between them from the chat.
- **Email automation**: read and summarize unread emails, draft and send emails.
- **Approval before sending**: the agent drafts the email and waits for you to *Approve & Send* or *Reject*.
- **Calendar management**: schedule events on Google Calendar.
- **Instagram automation**: publish a post with an AI-written caption and hashtags.
- **Web search**: let an agent look up information on the web.
- **Image analysis**: analyze uploaded images.
- **Plans**: Starter (free), Pro and Team with credit-based usage.

## Available Agent Tools

| Tool | What it does |
|------|--------------|
| Web Search | Search for information on the web |
| Read Emails | Read and summarize emails |
| Send Emails | Draft and send emails |
| Schedule Events | Schedule events on Google Calendar |
| Analyze Image | Analyze an image |
| Post on Instagram | Publish a post on Instagram |

## User Workflow

1. **Ask**: tell an agent what you need in plain language.
2. **Approve**: review the drafted email and approve or reject it.
3. **Deliver**: once approved, the email arrives in the recipient's inbox.
4. **Publish**: ask the agent to post an image to Instagram with a generated caption.
5. **Live**: the post appears on your Instagram profile.

## Tech Stack

| Technology | |
|------------|--|
| React.js | Frontend |
| Node.js | Runtime |
| Express.js | Backend |
| MongoDB | Database |
| LangGraph | AI agent orchestration |
| MCP | Tool and integration protocol |
| Firebase | Firebase services |

## Getting Started

> Replace the placeholders below with your own repository details.

```bash
# Clone the repository
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>

# Install dependencies (adjust folder names to your project structure)
cd server && npm install
cd ../client && npm install
```

Create a `.env` file in the server folder with your own keys, for example:

```env
# Names are examples. Use the variables your project actually reads.
MONGODB_URI=
FIREBASE_CONFIG=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
INSTAGRAM_ACCESS_TOKEN=
LLM_API_KEY=
```

Run the app:

```bash
# Backend
cd server && npm run dev

# Frontend (new terminal)
cd client && npm run dev
```

## Screenshots

| Dashboard | Create an agent |
|-----------|-----------------|
| <img src="https://github.com/user-attachments/assets/1e1de5f6-cfa6-451c-9a12-a5d026ee7acd" alt="Dashboard" width="100%"> | <img src="https://github.com/user-attachments/assets/fa73cfba-1c45-4be2-b028-5822d35b4fd9" alt="Create agent" width="100%"> |

| Email approval | Instagram post |
|----------------|----------------|
| <img src="https://github.com/user-attachments/assets/7e7f197c-a619-482b-8b17-76c469b7ed6f" alt="Email approval" width="100%"> | <img src="https://github.com/user-attachments/assets/8d333b90-4f6b-42af-b369-9e88a52273c2" alt="Instagram post" width="100%"> <img width="512" height="254" alt="image" src="https://github.com/user-attachments/assets/f25c9cca-a696-4f87-a995-2df6def95d67" />
|


## Live Demo

[Add your live demo URL here]

## Contributing

Contributions, issues and feature requests are welcome. Open an issue or submit a pull request.

## License

Add your license here (for example MIT).
