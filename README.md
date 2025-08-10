# Broadcast Server

## Description

The Broadcast Server is a real-time WebSocket server that enables multiple clients to communicate with each other. It listens for incoming WebSocket connections, stores connected clients, and broadcasts messages to all clients. This project is built using TypeScript and leverages the `ws` library for WebSocket functionality.

### Features

- Real-time message broadcasting to connected clients.
- Handles client connections and disconnections gracefully.
- Simple setup and configuration.

## Installation

To get started with the Broadcast Server, follow these steps:

### Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)

### Steps

1. **Clone the Repository**

   Clone the repository to your local machine:

   ```bash
   git clone https://github.com/xeureka/broadcast-server.git
   cd broadcast-server
   npm install
   npm run dev
