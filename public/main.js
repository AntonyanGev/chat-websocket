const socket = io();

const clientsTotal = document.getElementById('clients-total');
const messageContainer = document.getElementById('message-container');
const nameInput = document.getElementById('name-input');
const messageForm = document.getElementById('message-form');
const messageInput = document.getElementById('message-input');
const messageTone = new Audio('/message-tone.mp3');

// --- Event Listeners ---

messageForm.addEventListener('submit', (e) => {
  e.preventDefault();
  sendMessage();
});

socket.on('clients-total', (data) => {
  clientsTotal.innerText = `Total Clients: ${data}`;
});

socket.on('chat-message', (data) => {
  messageTone.play().catch(() => {}); // ignore autoplay restrictions
  addMessageToUI(false, data);
});

socket.on('feedback', (data) => {
  clearFeedback();
  if (!data.feedback) return;

  const li = document.createElement('li');
  li.classList.add('message-feedback');

  const p = document.createElement('p');
  p.classList.add('feedback');
  p.id = 'feedback';
  p.textContent = data.feedback;

  li.appendChild(p);
  messageContainer.appendChild(li);
});

// Debounced typing feedback — auto-clears after 2s of inactivity
let feedbackTimeout;
messageInput.addEventListener('input', () => {
  clearTimeout(feedbackTimeout);
  socket.emit('feedback', {
    feedback: `✍🏼 ${nameInput.value || 'anonymous'} is typing a message`,
  });
  feedbackTimeout = setTimeout(() => {
    socket.emit('feedback', { feedback: '' });
  }, 2000);
});

messageInput.addEventListener('blur', () => {
  clearTimeout(feedbackTimeout);
  socket.emit('feedback', { feedback: '' });
});

// --- Functions ---

function sendMessage() {
  const message = messageInput.value.trim();
  if (!message) return;

  const data = {
    name: nameInput.value || 'anonymous',
    message,
    dateTime: new Date(),
  };

  socket.emit('message', data);
  addMessageToUI(true, data);
  messageInput.value = '';
}

function addMessageToUI(isOwnMessage, data) {
  clearFeedback();

  const li = document.createElement('li');
  li.classList.add(isOwnMessage ? 'message-right' : 'message-left');

  const p = document.createElement('p');
  p.classList.add('message');

  // Use textContent to prevent XSS
  p.textContent = data.message;

  const span = document.createElement('span');
  span.textContent = `${data.name} · ${formatDate(data.dateTime)}`;

  p.appendChild(span);
  li.appendChild(p);
  messageContainer.appendChild(li);
  scrollToBottom();
}

function formatDate(dateInput) {
  const date = new Date(dateInput);
  if (isNaN(date)) return '';
  return date
    .toLocaleString('en-US', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    })
    .toUpperCase()
    .replace(',', '');
}

function scrollToBottom() {
  messageContainer.scrollTo(0, messageContainer.scrollHeight);
}

function clearFeedback() {
  document.querySelectorAll('li.message-feedback').forEach((el) => el.remove());
}
