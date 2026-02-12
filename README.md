# AI Chatbot - Generative AI Chat Application

A modern, production-ready AI chatbot web application built with React, TypeScript, and Supabase, powered by Google's Gemini AI.

## Features

- **Interactive Chat Interface**: Clean, modern UI inspired by ChatGPT and Gemini
- **Chat History**: Persistent storage of conversations with session management
- **Multiple Sessions**: Create and switch between different chat conversations
- **Dark/Light Mode**: Toggle between themes for comfortable viewing
- **Typing Indicator**: Visual feedback when AI is generating responses
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Updates**: Messages are saved and retrieved from Supabase database

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and optimized builds
- **Tailwind CSS** for modern, responsive styling
- **Lucide React** for beautiful icons

### Backend
- **Supabase** for database and backend services
- **Supabase Edge Functions** for serverless API handling
- **PostgreSQL** database with Row Level Security

### AI Integration
- **Google Gemini API** (gemini-1.5-flash model) for AI responses

## Database Schema

### Tables

#### `chat_sessions`
- `id` (uuid) - Unique session identifier
- `title` (text) - Session title (auto-generated from first message)
- `created_at` (timestamptz) - Creation timestamp
- `updated_at` (timestamptz) - Last update timestamp

#### `messages`
- `id` (uuid) - Unique message identifier
- `session_id` (uuid) - Foreign key to chat_sessions
- `role` (text) - Either 'user' or 'assistant'
- `content` (text) - Message content
- `created_at` (timestamptz) - Message timestamp

## Setup Instructions

### Prerequisites

1. Node.js 18+ installed
2. A Supabase account and project
3. A Google Gemini API key

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd <project-directory>
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - The `.env` file is already configured with Supabase credentials

### Configure Gemini API Key

To enable AI responses, you need to add your Gemini API key to the Supabase Edge Function:

1. Get a free Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

2. Add the API key to your Supabase project:
   - Go to your Supabase Dashboard
   - Navigate to Edge Functions → Secrets
   - Add a new secret:
     - Name: `GEMINI_API_KEY`
     - Value: Your Gemini API key

The Edge Function is already deployed and will automatically use the secret once configured.

### Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

Create an optimized production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # React components
│   ├── ChatArea.tsx    # Main chat interface
│   ├── MessageBubble.tsx   # Individual message display
│   ├── Sidebar.tsx     # Session list sidebar
│   └── TypingIndicator.tsx # AI typing animation
├── contexts/           # React contexts
│   └── ThemeContext.tsx    # Dark/light mode management
├── lib/               # Utilities and configurations
│   └── supabase.ts    # Supabase client setup
├── App.tsx            # Main application component
├── main.tsx           # Application entry point
└── index.css          # Global styles

supabase/
└── functions/
    └── chat/          # Edge Function for AI integration
        └── index.ts   # Gemini API integration
```

## API Endpoints

### Edge Function: `/functions/v1/chat`

**POST** - Send a message and get AI response

Request body:
```json
{
  "message": "Your message here",
  "sessionId": "uuid-of-session",
  "conversationHistory": [
    {
      "role": "user",
      "content": "Previous message"
    },
    {
      "role": "assistant",
      "content": "Previous response"
    }
  ]
}
```

Response:
```json
{
  "response": "AI generated response",
  "sessionId": "uuid-of-session"
}
```

## Features Implementation

### ✅ Core Requirements
- [x] Responsive and clean UI similar to modern AI chat apps
- [x] Text input with send button and Enter-to-send
- [x] Chat format display with distinct user/AI messages
- [x] API endpoint for chat and AI response
- [x] Fetch chat history endpoint
- [x] MongoDB-like database schema (using PostgreSQL/Supabase)
- [x] Chat history storage and retrieval
- [x] Integration with free Generative AI API (Gemini)

### ✅ Bonus Features
- [x] Dark/light mode toggle
- [x] Typing indicator ("AI is typing...")
- [x] Continue old conversations by fetching saved history
- [x] Ready for deployment (Netlify/Vercel for frontend, Supabase for backend)

## Code Quality Highlights

- **TypeScript**: Full type safety throughout the application
- **Component Structure**: Clean, reusable components with single responsibility
- **Error Handling**: Comprehensive error handling for API calls and database operations
- **Security**: Row Level Security policies on all database tables
- **Performance**: Optimized builds, lazy loading, and efficient re-renders
- **Accessibility**: Semantic HTML and proper ARIA labels
- **Best Practices**: ESLint configuration, strict TypeScript, React best practices

## Deployment

### Frontend (Netlify/Vercel)
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy

### Backend (Supabase)
Already deployed! The database and Edge Functions are hosted on Supabase.

## License

MIT

## Author

Created as part of a full-stack development assignment demonstrating MERN-like stack capabilities with modern alternatives (Supabase instead of MongoDB/Express/Node separately).
