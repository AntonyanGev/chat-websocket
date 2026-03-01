# Chat WebSocket 💬

A real-time chat application built with **Node.js**, **Express**, and **Socket.IO**. Users can send and receive messages instantly, see how many people are online, and get live typing indicators — all without refreshing the page.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat&logo=express&logoColor=white)
![Socket.IO](https://img.shields.io/badge/Socket.IO-010101?style=flat&logo=socketdotio&logoColor=white)

## Features

- **Real-time messaging** — Messages are delivered instantly to all connected clients via WebSockets
- **Live user count** — See how many users are currently online
- **Typing indicator** — Get notified when someone is typing a message
- **Custom usernames** — Set your display name (defaults to "anonymous")
- **Message timestamps** — Each message shows the sender's name and time
- **Sound notifications** — Plays a tone when a new message arrives
- **XSS-safe** — User input is sanitized to prevent script injection

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Server** | [Node.js](https://nodejs.org/) + [Express](https://expressjs.com/) |
| **WebSockets** | [Socket.IO](https://socket.io/) |
| **Frontend** | Vanilla HTML, CSS, JavaScript |
| **Icons** | [Font Awesome](https://fontawesome.com/) |

## Project Structure

```
chat-websocket/
├── app.js                 # Express server & Socket.IO event handling
├── package.json           # Project metadata & dependencies
├── .gitignore             # Files excluded from version control
├── README.md              # Project documentation
└── public/                # Static frontend files
    ├── index.html         # Main HTML page
    ├── main.js            # Client-side Socket.IO logic
    ├── style.css          # Styles
    └── message-tone.mp3   # Notification sound
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- npm (comes with Node.js)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/AntonyanGev/chat-websocket.git
   cd chat-websocket
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the server**

   ```bash
   # Production
   npm start

   # Development (auto-restarts on file changes)
   npm run dev
   ```

4. **Open in browser**

   Navigate to [http://localhost:4000](http://localhost:4000)

5. **Test it out** — Open multiple browser tabs to simulate multiple users chatting in real time!

## How It Works

### Server (`app.js`)

The server uses Express to serve static files and Socket.IO to handle real-time communication. It tracks connected clients using a `Set` and broadcasts events:

| Event | Direction | Description |
|-------|-----------|-------------|
| `clients-total` | Server → All Clients | Sends the current number of connected users |
| `message` | Client → Server | Client sends a new chat message |
| `chat-message` | Server → Other Clients | Broadcasts the message to everyone except the sender |
| `feedback` | Client → Server → Other Clients | Broadcasts typing indicator status |

### Client (`public/main.js`)

The client connects to the Socket.IO server and handles:

- **Sending messages** — Captures form submission, emits the message to the server, and appends it to the UI
- **Receiving messages** — Listens for incoming messages and renders them with a notification sound
- **Typing indicators** — Emits a `feedback` event when the user types (debounced to avoid flooding), and auto-clears after 2 seconds of inactivity
- **DOM manipulation** — Uses `document.createElement()` and `textContent` (instead of `innerHTML`) to prevent XSS attacks

## Configuration

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `4000` | Server port. Override with the `PORT` environment variable |

Example:

```bash
PORT=3000 npm start
```

## License

This project is licensed under the ISC License.
