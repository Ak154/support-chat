import React, { useState } from 'react';
import axios from 'axios';
import ChatWindow from '../components/ChatWindow';

const ChatPage = () => {
  const [showChat, setShowChat] = useState<boolean>(false);
  const [chatId, setChatId] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const userId: string = '68ac61d7dd6c28a852045588';

  const startChat = async () => {
    setLoading(true);
    try {
      const response = await axios.post<{ _id: string }>('http://localhost:5000/api/chats', { customerId: userId });
      setChatId(response.data._id);
      setShowChat(true);
      setLoading(false);
    } catch (error) {
      console.error('Failed to start chat', error);
      setLoading(false);
    }
  };

  if (!showChat) {
    return (
      <div className="fixed bottom-5 right-5 z-50">
        <button
          onClick={startChat}
          className="bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-colors"
          disabled={loading}
        >
          {loading ? 'Starting...' : 'Start Chat'}
        </button>
      </div>
    );
  }

  return (
    <div className="chat-container z-50">
      {chatId && <ChatWindow isAgent={false} userId={userId} chatId={chatId} />}
    </div>
  );
};

export default ChatPage;