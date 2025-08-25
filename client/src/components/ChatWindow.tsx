// import React, { useState, useEffect, useRef } from 'react';
// import type { FC } from 'react';
// import { io, Socket } from 'socket.io-client';

// // Define types for your data
// interface Message {
//   sender: 'customer' | 'agent' | 'bot';
//   text: string;
//   timestamp: Date;
// }

// interface ChatWindowProps {
//   isAgent: boolean;
//   userId: string;
//   chatId: string;
// }

// const ChatWindow: FC<ChatWindowProps> = ({ isAgent, userId, chatId }) => {
//   const [messages, setMessages] = useState<Message[]>([]);
//   const [input, setInput] = useState<string>('');
//   const chatEndRef = useRef<HTMLDivElement>(null);
//   const socketRef = useRef<Socket | null>(null);

//   useEffect(() => {
//     socketRef.current = io('http://localhost:5000');
//     socketRef.current.emit('join_chat', { userId, role: isAgent ? 'agent' : 'customer', chatId });

//     socketRef.current.on('receive_message', (message: Message) => {
//       setMessages((prevMessages) => [...prevMessages, message]);
//     });

//     socketRef.current.on('agent_joined', () => {
//       setMessages((prevMessages) => [...prevMessages, { sender: 'bot', text: 'An agent has joined the chat.', timestamp: new Date() }]);
//     });

//     return () => {
//       if (socketRef.current) {
//         socketRef.current.disconnect();
//       }
//     };
//   }, [chatId, isAgent, userId]);

//   useEffect(() => {
//     chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
//   }, [messages]);

//   const handleSendMessage = (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     if (input.trim() === '') return;

//     if (socketRef.current) {
//       const newMessage: Message = { sender: isAgent ? 'agent' : 'customer', text: input, timestamp: new Date() };
//       socketRef.current.emit('send_message', { chatId, sender: newMessage.sender, text: newMessage.text });
//       setMessages((prevMessages) => [...prevMessages, newMessage]);
//     }

//     setInput('');
//   };

//   return (
//     <div className="flex flex-col h-full">
//       <div className="messages-box">
//         {messages.map((msg, index) => (
//           <div key={index} className={`message ${msg.sender}`}>
//             {msg.text}
//           </div>
//         ))}
//         <div ref={chatEndRef} />
//       </div>
//       <form onSubmit={handleSendMessage} className="message-form">
//         <input
//           type="text"
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           placeholder="Type a message..."
//           className="flex-1 p-2 border rounded-lg"
//         />
//         <button type="submit" className="ml-2 px-4 py-2 bg-blue-500 text-white rounded-lg">Send</button>
//       </form>
//     </div>
//   );
// };

// export default ChatWindow;

// ChatWindow.tsx

import React, { useState, useEffect, useRef } from "react";
import type { FC } from "react";
import { io, Socket } from "socket.io-client";

// Define types for your data
interface Message {
  sender: "customer" | "agent" | "bot";
  text: string;
  timestamp: Date;
}

interface ChatWindowProps {
  isAgent: boolean;
  userId: string;
  chatId: string;
}

const ChatWindow: FC<ChatWindowProps> = ({ isAgent, userId, chatId }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState<string>("");
  const chatEndRef = useRef<HTMLDivElement>(null);
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    socketRef.current = io("http://localhost:5000");
    socketRef.current.emit("join_chat", {
      userId,
      role: isAgent ? "agent" : "customer",
      chatId,
    });

    // Listen for incoming messages from the server
    socketRef.current.on("receive_message", (message: Message) => {
      setMessages((prevMessages) => [...prevMessages, message]);
    });

    socketRef.current.on("agent_joined", () => {
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          sender: "bot",
          text: "An agent has joined the chat.",
          timestamp: new Date(),
        },
      ]);
    });

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, [chatId, isAgent, userId]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (input.trim() === "") return;

    if (socketRef.current) {
      // Remove the local state update. Only emit to the server.
      socketRef.current.emit("send_message", {
        chatId,
        sender: isAgent ? "agent" : "customer",
        text: input,
      });
    }

    setInput("");
  };

  return (
    <div className="flex flex-col h-full">
      <div className="messages-box">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>
      <form onSubmit={handleSendMessage} className="message-form">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 p-2 border rounded-lg"
        />
        <button
          type="submit"
          className="ml-2 px-4 py-2 bg-blue-500 text-white rounded-lg"
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default ChatWindow;
