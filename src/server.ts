import WebSocket, { WebSocketServer } from "ws";

const server = new WebSocketServer({ port: 8080 });

const clients: WebSocket[] = [];

server.on("connection", (socket) => {
  connectionHandler(socket, clients);

  socket.on("message", (message: string) => {
    broadcast(message, clients);
  });

  socket.on("close", () => {
    const index = clients.indexOf(socket);
    if (index != -1) {
      clients.splice(index, 1);
    }
  });

  socket.on("error", (err) => {
    console.log("Error occured:", (err as Error).message);
  });
});

console.log("WebSocket server running on ws://localhost:8080");

process.on("SIGINT", () => {
  gracefullShutdown(server);
});

// Handler and Utility Functions
const broadcast = (message: string, clients: WebSocket[]) => {
  clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(`${message}`);
    }
  });
};

const connectionHandler = (socket: WebSocket, clients: WebSocket[]) => {
  clients.push(socket);

  console.log("New Client connected: ", clients.length);

  socket.send("Welcome to the WebSocket Server !");
};

const gracefullShutdown = (server: WebSocketServer) => {
  console.log("Shutting down server...");

  server.close(() => {
    console.log("Server closed, Exiting ....");
    process.exit(0);
  });

  setTimeout(() => {
    console.error("Forcing shutdown...");
    process.exit(1);
  }, 5000);
};
