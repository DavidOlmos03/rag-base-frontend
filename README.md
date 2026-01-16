# RAG Docs Frontend

A modern React + TypeScript frontend application for testing and interacting with the RAG (Retrieval-Augmented Generation) system.

## Overview

This project is a **frontend interface for testing the RAG project** built in [DavidOlmos03/rag-base](https://github.com/DavidOlmos03/rag-base). It provides a user-friendly chat interface to interact with the RAG backend, allowing users to upload documents, configure LLM settings, and query the knowledge base.

## Features

### 🔐 Authentication
- User registration and login
- JWT-based authentication
- Protected routes

### 💬 Chat Interface
- Real-time streaming responses
- Message history
- Clean and responsive UI

### 📄 Document Management
- Upload documents (PDF, DOCX, TXT)
- Automatic document processing
- Document ingestion into vector store

### ⚙️ LLM Configuration
- Configure LLM providers (OpenAI, Ollama, DeepSeek)
- Adjust model parameters (temperature, max tokens)
- Switch between different models
- Test connection before saving

### 🎛️ Query Settings
- **Top K**: Number of documents to retrieve (1-20)
- **Score Threshold**: Minimum similarity score (0-1)
- **Temperature**: Control response randomness (0-2)
- **Max Tokens**: Maximum response length (100-4000)
- **Hybrid Search**: Toggle between vector-only and hybrid search

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS v4** - Styling
- **React Router** - Navigation

## Prerequisites

- Node.js 18+ and npm
- Running instance of [rag-base backend](https://github.com/DavidOlmos03/rag-base)

## Installation

1. Clone the repository:
```bash
git clone https://github.com/DavidOlmos03/rag-docs-frontend.git
cd rag-docs-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Make sure the backend is running at `http://localhost:8000`

4. Start the development server:
```bash
npm run dev
```

5. Open your browser at `http://localhost:5173`

## Usage

### 1. Register & Login
- Create a new account or login with existing credentials
- JWT token is stored in localStorage

### 2. Configure LLM (First Time)
- Click **"Configure LLM"** button in the header
- Select your LLM provider:
  - **Ollama** (local, free): No API key needed
  - **OpenAI**: Requires API key
  - **DeepSeek**: Requires API key
- Enter model name (e.g., `llama3`, `gpt-4`)
- Adjust temperature and max tokens
- Save configuration

### 3. Upload Documents
- Click **"Upload"** button
- Select PDF, DOCX, or TXT files
- Wait for processing confirmation

### 4. Query the Knowledge Base
- Type your question in the chat input
- Optionally, click the **gear icon** to adjust query settings:
  - Top K (number of relevant documents)
  - Score threshold (relevance cutoff)
  - Temperature (response creativity)
  - Max tokens (response length)
  - Hybrid search toggle
- Press Enter or click **"Send"**
- Watch the streaming response appear in real-time

## API Configuration

The frontend connects to the backend at `http://localhost:8000/api/v1` by default. To change this, edit:

```typescript
// src/services/api.ts
const API_URL = 'http://localhost:8000/api/v1';
```


## Backend Repository

This frontend is designed to work with the RAG backend:

🔗 **[DavidOlmos03/rag-base](https://github.com/DavidOlmos03/rag-base)**

Make sure to have the backend running before using this frontend application.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Related Projects

- [rag-base](https://github.com/DavidOlmos03/rag-base) - Backend RAG system
