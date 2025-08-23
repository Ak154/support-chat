import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ChatPage from './pages/ChatPage'; // The customer's chat interface
import AgentDashboard from './pages/AgentDashboard'; // The agent's view

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/*
          The main route for the customer-facing chat.
          This will be the default page for your website.
        */}
        <Route path="/" element={<ChatPage />} />

        {/*
          A separate, protected route for the agent dashboard.
          You'd typically add authentication logic here to
          ensure only agents can access it.
        */}
        <Route path="/agent-dashboard" element={<AgentDashboard />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;