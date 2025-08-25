import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  sender: {
    type: String,
    enum: ['customer', 'agent', 'bot'],
    required: true,
  },
  text: {
    type: String,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

const conversationSchema = new mongoose.Schema({
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'users',
    required: true,
  },
  agentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'users',
    default: null,
  },
  status: {
    type: String,
    enum: ['in_progress', 'queued', 'closed'],
    default: 'in_progress',
  },
  messages: [messageSchema],
});

const Conversation = mongoose.model('Conversation', conversationSchema);
export default Conversation;