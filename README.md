# 🎥 Video Call POC with Chat

A complete WebRTC video calling proof-of-concept with real-time chat functionality, built with Node.js, Express, and Socket.IO.

## ✨ Features

- **Video Calling**: WebRTC peer-to-peer video communication
- **Real-time Chat**: Send messages during video calls
- **Call Controls**: Join/Leave call, Enable/Disable video and audio
- **User Management**: Automatic user identification and notifications
- **Responsive UI**: Modern, mobile-friendly interface
- **Status Indicators**: Real-time connection and call status

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- A modern web browser with camera/microphone access
- HTTPS or localhost (required for WebRTC)

### Installation

1. **Clone or download the project**
2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the server**:
   ```bash
   npm start
   ```

4. **Open your browser** and navigate to:
   ```
   http://localhost:3000
   ```

## 🧪 How to Test Locally

### Method 1: Multiple Browser Tabs (Recommended)
1. **Start the server**: `npm start`
2. **Open first tab**: Go to `http://localhost:3000`
3. **Allow camera/microphone access** when prompted
4. **Open second tab**: Go to `http://localhost:3000` (same URL)
5. **Allow camera/microphone access** in the second tab
6. **Click "Join Call"** in one tab - the other tab should automatically receive the call
7. **Test features**:
   - Video should appear in both tabs
   - Audio should work (speak into one microphone, listen in the other)
   - Chat messages should appear in both tabs
   - Try enabling/disabling video and audio
   - Try leaving and rejoining calls

### Method 2: Multiple Browser Windows
1. **Open multiple browser windows** (Chrome, Firefox, Safari, Edge)
2. **Navigate to** `http://localhost:3000` in each window
3. **Follow the same testing steps** as Method 1

### Method 3: Different Devices
1. **Find your computer's IP address**:
   - Windows: `ipconfig`
   - Mac/Linux: `ifconfig` or `ip addr`
2. **Start the server**: `npm start`
3. **Access from other devices** on the same network:
   ```
   http://YOUR_IP_ADDRESS:3000
   ```
4. **Test the same features** across devices

## 🎮 Testing Checklist

### Basic Functionality
- [ ] Server starts without errors
- [ ] Camera and microphone access is granted
- [ ] Video appears in "You" section
- [ ] Status shows "Ready to join call"

### Video Calling
- [ ] "Join Call" button works
- [ ] Remote video appears when call is established
- [ ] Audio works in both directions
- [ ] "Leave Call" button works
- [ ] Call ends properly when one user leaves

### Chat System
- [ ] Chat input is enabled during calls
- [ ] Messages appear in both tabs/windows
- [ ] Own messages appear in blue
- [ ] Other user's messages appear in gray
- [ ] System messages appear for join/leave events
- [ ] Enter key sends messages
- [ ] Send button works

### Controls
- [ ] "Disable Video" button works (video stops)
- [ ] "Enable Video" button works (video resumes)
- [ ] "Mute Audio" button works (audio stops)
- [ ] "Unmute Audio" button works (audio resumes)
- [ ] Button states update correctly
- [ ] Chat shows control changes

### Error Handling
- [ ] Works when camera/mic access is denied
- [ ] Handles network disconnections
- [ ] Shows appropriate error messages
- [ ] Recovers from connection issues

## 🔧 Troubleshooting

### Common Issues

**Camera/Microphone not working:**
- Ensure you're using HTTPS or localhost
- Check browser permissions for camera/microphone
- Try refreshing the page
- Check if other applications are using the camera

**No remote video:**
- Check browser console for errors
- Ensure both tabs/windows are on the same page
- Try refreshing both tabs
- Check network connectivity

**Chat not working:**
- Check if you're in a call (chat is only enabled during calls)
- Check browser console for Socket.IO errors
- Ensure server is running

**Audio issues:**
- Check system volume levels
- Ensure microphone is not muted
- Check browser audio permissions
- Try different browsers

### Browser Compatibility
- **Chrome**: Full support ✅
- **Firefox**: Full support ✅
- **Safari**: Full support ✅
- **Edge**: Full support ✅

### Network Requirements
- **Local testing**: No special requirements
- **Cross-device testing**: Devices must be on the same network
- **Internet**: Required for STUN servers (Google's public STUN server)

## 📊 Server Status

Check server status and connected users:
```
http://localhost:3000/status
```

This endpoint returns:
```json
{
  "status": "running",
  "connectedUsers": 2,
  "users": [
    {
      "id": "socket_id_1",
      "userName": "User_abc123",
      "connectedAt": "2024-01-01T12:00:00.000Z"
    }
  ]
}
```

## 🛠️ Technical Details

### Architecture
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Backend**: Node.js, Express
- **Real-time Communication**: Socket.IO
- **Video/Audio**: WebRTC
- **Signaling**: Socket.IO for offer/answer/ICE candidates

### Key Components
- **WebRTC PeerConnection**: Handles video/audio streams
- **Socket.IO**: Real-time signaling and chat
- **MediaStream API**: Camera and microphone access
- **Responsive CSS**: Mobile-friendly interface

### Security Notes
- This is a POC - not production-ready
- No authentication or authorization
- No encryption beyond WebRTC's built-in encryption
- STUN servers are public (Google's)

## 🚀 Next Steps

To make this production-ready, consider:
- User authentication
- Room-based calling (multiple participants)
- Screen sharing
- File sharing in chat
- Call recording
- Better error handling
- HTTPS deployment
- TURN servers for NAT traversal

## 📝 License

ISC License - feel free to use and modify for your projects!
