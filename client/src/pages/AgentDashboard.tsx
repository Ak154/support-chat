import React, { useState, useEffect, useRef } from 'react';
import type { FC } from 'react';
import { io, Socket } from 'socket.io-client';
import ChatWindow from '../components/ChatWindow';

interface WaitingChat {
  chatId: string;
}

const AgentDashboard: FC = () => {
  const [waitingQueue, setWaitingQueue] = useState<WaitingChat[]>([]);
  const [currentChatId, setCurrentChatId] = useState<string | null>(null);
  const agentId: string = 'agent-xyz-456';
  const socketRef = useRef<Socket | null>(null);

  console.log(waitingQueue)

  useEffect(() => {
    socketRef.current = io('http://localhost:5000');
    socketRef.current.emit('join_chat', { userId: agentId, role: 'agent', chatId: 'agent-room' });

    socketRef.current.on('waiting_queue', (queue: WaitingChat[]) => {
      setWaitingQueue(queue);
    });

    socketRef.current.on('new_customer_in_queue', ({ chatId }: { chatId: string }) => {
      setWaitingQueue((prevQueue) => [...prevQueue, { chatId }]);
    });

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, [agentId]);

  const takeChat = (chatId: string) => {
    if (socketRef.current) {
      socketRef.current.emit('take_chat', { chatId });
      setCurrentChatId(chatId);
      setWaitingQueue((prevQueue) => prevQueue.filter(chat => chat.chatId !== chatId));
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <div className="w-1/4 bg-white p-4 border-r">
        <h2 className="text-xl font-bold mb-4">Waiting Customers</h2>
        <ul>
          {waitingQueue.map((chat) => (
            <li key={chat.chatId} className="p-2 border-b last:border-b-0 flex items-center justify-between">
              <span className="font-semibold">Chat ID: {chat.chatId}</span>
              <button
                onClick={() => takeChat(chat.chatId)}
                className="ml-auto px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
              >
                Take Chat
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex-1 p-4 flex flex-col items-center justify-center">
        {currentChatId ? (
          <div className="w-full h-full bg-white rounded-lg shadow-lg">
            <h3 className="text-center font-bold text-lg p-2 bg-blue-500 text-white rounded-t-lg">
              Chat with Customer
            </h3>
            <ChatWindow isAgent={true} userId={agentId} chatId={currentChatId} />
          </div>
        ) : (
          <div className="flex flex-col items-center text-gray-500">
            <p className="text-lg">Select a chat from the queue to begin.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AgentDashboard;