
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Chat } from '@google/genai';
import { initializeChat } from './services/geminiService';
import type { Message } from './types';
import ChatWindow from './components/ChatWindow';
import MessageInput from './components/MessageInput';
import { MansAiIcon } from './components/Icons';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      content: "Hello! I am Mans AI. How can I help you today?",
    },
  ]);
  const [currentInput, setCurrentInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const chatRef = useRef<Chat | null>(null);

  useEffect(() => {
    try {
      chatRef.current = initializeChat();
    } catch (e) {
      console.error(e);
      setError("Failed to initialize the AI. Please check your API key.");
    }
  }, []);

  const handleSendMessage = useCallback(async () => {
    if (!currentInput.trim() || isLoading || !chatRef.current) return;

    const userMessage: Message = { role: 'user', content: currentInput };
    setMessages(prev => [...prev, userMessage]);
    setCurrentInput('');
    setIsLoading(true);
    setError(null);

    try {
      const stream = await chatRef.current.sendMessageStream({ message: userMessage.content });

      let modelResponse = '';
      setMessages(prev => [...prev, { role: 'model', content: '' }]);

      for await (const chunk of stream) {
        modelResponse += chunk.text;
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1].content = modelResponse;
          return newMessages;
        });
      }
    } catch (e) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`Sorry, something went wrong. ${errorMessage}`);
      setMessages(prev => [...prev, { role: 'model', content: `Sorry, I encountered an error. Please try again. \n\n${errorMessage}` }]);
    } finally {
      setIsLoading(false);
    }
  }, [currentInput, isLoading]);

  return (
    <div className="flex flex-col h-screen bg-slate-900 text-white font-sans">
      <header className="flex items-center p-4 border-b border-slate-700 bg-slate-800/50 backdrop-blur-sm">
        <MansAiIcon className="w-8 h-8 mr-3 text-cyan-400" />
        <h1 className="text-xl font-bold text-slate-100">Mans AI</h1>
      </header>
      <ChatWindow messages={messages} isLoading={isLoading} />
      <MessageInput
        input={currentInput}
        setInput={setCurrentInput}
        onSendMessage={handleSendMessage}
        isLoading={isLoading}
      />
      {error && <div className="text-red-500 text-center p-2 text-sm">{error}</div>}
    </div>
  );
};

export default App;
