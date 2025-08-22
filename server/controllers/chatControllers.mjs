import Conversation from '../models/model.conversation.mjs';

export const createConversation = async (req, res) => {
  try {
    const { customerId } = req.body;
    const conversation = new Conversation({ customerId });
    await conversation.save();
    res.status(201).json(conversation);
  } catch (error) {
    res.status(500).json({ message: 'Error creating conversation', error });
  }
};

export const addMessageToConversation = async (chatId, sender, text) => {
  try {
    const conversation = await Conversation.findById(chatId);
    if (!conversation) return null;

    conversation.messages.push({ sender, text });
    await conversation.save();
    return conversation.messages[conversation.messages.length - 1];
  } catch (error) {
    console.error('Error adding message:', error);
    return null;
  }
};

export const getConversationHistory = async (req, res) => {
  try {
    const { chatId } = req.params;
    const conversation = await Conversation.findById(chatId);
    if (!conversation) {
      return res.status(404).json({ message: 'Conversation not found' });
    }
    res.json(conversation);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching conversation', error });
  }
};

export const updateConversationAgent = async (chatId, agentId) => {
  try {
    const conversation = await Conversation.findByIdAndUpdate(
      chatId,
      { agentId, status: 'in_progress' },
      { new: true }
    );
    return conversation;
  } catch (error) {
    console.error('Error updating conversation with agent:', error);
    return null;
  }
};