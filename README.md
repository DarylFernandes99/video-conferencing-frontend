# Meet Clone - Frontend

Modern Video Conferencing Frontend built with React, Vite, and Material UI.

## Features
- **UI Framework**: Material UI (v5).
- **State Management**: Redux Toolkit (Auth, Room, Peers state).
- **Real-time**: Socket.IO Client for signaling.
- **WebRTC**: Peer-to-Peer mesh networking (Phase 3).

## Setup
### Prerequisites
- Node.js 18+
- Docker (optional)

### Development
```bash
# Install dependencies
npm install

# Run dev server
npm run dev
```

### Docker Build
```bash
docker build -t frontend .
docker run -p 5173:80 frontend
```