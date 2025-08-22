import { addMessageToConversation, updateConversationAgent } from '../controllers/chatControllers.mjs';

let waitingQueue = [];
let onlineAgents = [];

export const handleSocketConnections = (io) => {
  io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);

    socket.on('join_chat', ({ userId, role, chatId }) => {
      socket.join(chatId);
      socket.userId = userId;
      socket.role = role;
      socket.chatId = chatId;
      if (role === 'agent') {
        onlineAgents.push(socket);
        socket.emit('waiting_queue', waitingQueue);
      }
    });

    socket.on('request_agent', async ({ chatId }) => {
      if (!waitingQueue.some(q => q.chatId === chatId)) {
        waitingQueue.push({ chatId, customerSocketId: socket.id });
        socket.emit('queue_status', { message: 'You are in the queue. Please wait for an agent.' });
        io.to('agent').emit('new_customer_in_queue', { chatId });
      }
    });

    socket.on('take_chat', async ({ chatId }) => {
      const chatIndex = waitingQueue.findIndex(q => q.chatId === chatId);
      if (chatIndex !== -1) {
        const { customerSocketId } = waitingQueue.splice(chatIndex, 1)[0];
        await updateConversationAgent(chatId, socket.userId);
        
        io.to(customerSocketId).emit('agent_joined', { agentId: socket.userId });
        io.to(socket.id).emit('chat_started', { customerId: socket.userId, chatId });
      }
    });

    socket.on('send_message', async ({ chatId, sender, text }) => {
      const newMessage = await addMessageToConversation(chatId, sender, text);
      if (newMessage) {
        io.to(chatId).emit('receive_message', newMessage);
      }
    });

    socket.on('disconnect', () => {
      console.log(`User disconnected: ${socket.id}`);
      waitingQueue = waitingQueue.filter(q => q.customerSocketId !== socket.id);
      onlineAgents = onlineAgents.filter(agent => agent.id !== socket.id);
    });
  });
};