const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);

// Environment configuration
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// CORS configuration for production
const corsOptions = {
  origin: NODE_ENV === 'production' 
    ? [process.env.FRONTEND_URL || 'https://your-domain.com']
    : "*",
  methods: ["GET", "POST"],
  credentials: true
};

const io = new Server(server, {
  cors: corsOptions,
  transports: ['websocket', 'polling']
});

// Serve static files
app.use(express.static(path.join(__dirname, "public")));

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ 
    status: "healthy", 
    timestamp: new Date().toISOString(),
    environment: NODE_ENV,
    uptime: process.uptime()
  });
});

// Store connected users
const connectedUsers = new Map();

io.on("connection", (socket) => {
  console.log("a user connected:", socket.id);
  
  // Store user info
  const userInfo = {
    id: socket.id,
    userName: `User_${Math.random().toString(36).substr(2, 9)}`,
    connectedAt: new Date()
  };
  connectedUsers.set(socket.id, userInfo);

  // Send user info to client
  socket.emit("user-info", userInfo);

  // Handle WebRTC signaling
  socket.on("offer", (data) => {
    console.log("Offer received from:", socket.id);
    socket.broadcast.emit("offer", data);
  });

  socket.on("answer", (data) => {
    console.log("Answer received from:", socket.id);
    socket.broadcast.emit("answer", data);
  });

  socket.on("ice-candidate", (data) => {
    socket.broadcast.emit("ice-candidate", data);
  });

  // Handle chat messages
  socket.on("chat-message", (data) => {
    console.log("Chat message from:", data.user, ":", data.message);
    // Broadcast to all other clients
    socket.broadcast.emit("chat-message", {
      user: data.user,
      message: data.message,
      timestamp: data.timestamp
    });
  });

  // Handle user join/leave notifications
  socket.on("user-joined", (data) => {
    console.log("User joined:", data.user);
    socket.broadcast.emit("user-joined", data);
  });

  socket.on("user-left", (data) => {
    console.log("User left:", data.user);
    socket.broadcast.emit("user-left", data);
  });

  // Handle disconnect
  socket.on("disconnect", () => {
    const userInfo = connectedUsers.get(socket.id);
    if (userInfo) {
      console.log("user disconnected:", userInfo.userName, "(", socket.id, ")");
      // Notify other users
      socket.broadcast.emit("user-left", { user: userInfo.userName });
      connectedUsers.delete(socket.id);
    } else {
      console.log("user disconnected:", socket.id);
    }
  });
});

// Add a simple status endpoint
app.get("/status", (req, res) => {
  res.json({
    status: "running",
    connectedUsers: connectedUsers.size,
    users: Array.from(connectedUsers.values()).map(user => ({
      id: user.id,
      userName: user.userName,
      connectedAt: user.connectedAt
    }))
  });
});

server.listen(PORT, () => {
  console.log(`🚀 Video Call POC Server running on port ${PORT}`);
  console.log(`📊 Status endpoint: http://localhost:${PORT}/status`);
  console.log(`🏥 Health check: http://localhost:${PORT}/health`);
  console.log(`🌍 Environment: ${NODE_ENV}`);
  if (NODE_ENV === 'development') {
    console.log(`🎥 Open multiple browser tabs/windows to test the video calling feature`);
  }
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  server.close(() => {
    console.log('Process terminated');
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully');
  server.close(() => {
    console.log('Process terminated');
  });
});
