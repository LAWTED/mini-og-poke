# Mini-OG-Poke

An intelligent email-to-iMessage card conversion tool that automatically analyzes email content and generates visual OG cards.

## Project Overview

When a user receives an email, the system will:
1. Parse email content (based on Gmail API format)
2. Use OpenAI to extract key information
3. Generate beautiful OG cards
4. Send to users via iMessage

Users can view important email information directly in iMessage without opening the email app.

## Core Features

### 📧 Email Parsing
- Supports Gmail API email format (multipart/mixed)
- Extracts plain text and HTML content
- Processes email attachment information
- Parses sender, recipient, subject and other metadata

### 🤖 AI Information Extraction
Uses OpenAI GPT to analyze email content and extract:
- **Importance Level** - Urgent/Important/Normal
- **Content Summary** - Core information overview
- **Action Items** - Tasks that users need to execute
- **Sender Importance** - Priority based on sender identity
- **Email Type** - Work/Personal/Marketing/Notification, etc.

### 🎨 OG Card Generation
- Responsive design, adapts to different devices
- Uses different visual styles based on email type
- Displays key information: sender, subject, summary, importance
- Supports custom templates and themes

### 📱 iMessage Integration
- Automatically sends generated cards to iMessage
- Supports real-time push notifications
- Maintains card format and interactivity

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **AI**: OpenAI GPT API
- **Image Generation**: @vercel/og or Canvas API
- **Message Push**: iMessage API or Mac Messages integration

## Project Structure

```
mini-og-poke/
├── app/
│   ├── api/
│   │   ├── process-email/     # Email processing API
│   │   ├── extract-info/      # OpenAI information extraction
│   │   ├── generate-og/       # OG card generation
│   │   └── send-imessage/     # iMessage sending
│   ├── components/
│   │   ├── EmailCard.tsx      # Email card component
│   │   ├── PreviewMode.tsx    # Preview interface
│   │   └── ConfigPanel.tsx    # Configuration panel
│   └── lib/
│       ├── openai.ts          # OpenAI configuration and tools
│       ├── email-parser.ts    # Email parsing tools
│       ├── og-generator.ts    # OG card generation
│       └── imessage.ts        # iMessage integration
├── public/
│   └── template.json          # Sample email data
└── types/
    └── email.ts               # TypeScript type definitions
```

## Data Flow

```mermaid
graph TD
    A[Gmail API Email] --> B[Email Parser]
    B --> C[Extract Text Content]
    C --> D[OpenAI Analysis]
    D --> E[Structured Information]
    E --> F[OG Card Generation]
    F --> G[iMessage Sending]
    G --> H[User Receives Card]
```

## Sample Email Data

The `public/template.json` in the project contains a complete Gmail API email example:

- **Sender**: Marvin von Hagen (hagen@mit.edu)
- **Subject**: [HackMIT-easy] Bill of Sale
- **Content**: Work email with attachments
- **Attachments**: 2 PDF files

## Development Plan

### Phase 1: Core Features
- [x] Email parsing API
- [x] OpenAI information extraction
- [x] Basic OG card generation
- [x] Test interface

### Phase 2: Integration and Optimization
- [ ] iMessage integration
- [ ] Email webhook setup
- [ ] Error handling and logging
- [ ] Performance optimization

### Phase 3: Enhanced Features
- [ ] Custom templates
- [ ] User configuration interface
- [ ] Batch processing
- [ ] Analytics and statistics

## Environment Variables

```env
OPENAI_API_KEY=your_openai_api_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Quick Start

```bash
# Install dependencies
npm install

# Development mode
npm run dev

# Build project
npm run build

# Start production server
npm start
```

## API Endpoints

- `POST /api/process-email` - Process email data
- `POST /api/extract-info` - OpenAI information extraction
- `GET /api/generate-og` - Generate OG cards
- `POST /api/send-imessage` - Send to iMessage

## Contributing

Issues and Pull Requests are welcome to improve this project!
