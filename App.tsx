
import React, { useState, useCallback } from 'react';
import type { Chat } from '@google/genai';
import { URLInputForm } from './components/URLInputForm';
import { ChatWindow } from './components/ChatWindow';
import { startChatSession, sendMessageToBot } from './services/geminiService';
import type { ChatMessage } from './types';
import { BotIcon, WebIcon } from './components/icons';

const App: React.FC = () => {
  const [targetURL, setTargetURL] = useState<string>('');
  const [chatSession, setChatSession] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleStartChat = useCallback(async (url: string) => {
    setIsLoading(true);
    setError('');
    setTargetURL(url);
    setMessages([]);

    try {
      const session = await startChatSession(url);
      setChatSession(session);

      const initialMessage: ChatMessage = {
        id: Date.now().toString(),
        text: '',
        sender: 'bot',
      };
      setMessages([initialMessage]);
      
      const stream = await sendMessageToBot(session, "Give me a concise summary of the webpage's main content in about 3-4 sentences.");
      
      let fullResponse = '';
      for await (const chunk of stream) {
        fullResponse += chunk;
        setMessages(prev => [
            { ...prev[0], text: fullResponse },
        ]);
      }

    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      console.error(e);
      setError(`Failed to start chat. ${errorMessage}. Please check the URL and your connection.`);
      setTargetURL(''); // Reset on error
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleSendMessage = useCallback(async (text: string) => {
    if (!chatSession) {
        setError('Chat session not initialized.');
        return;
    }

    const userMessage: ChatMessage = {
        id: `user-${Date.now()}`,
        text,
        sender: 'user',
    };
    
    const botMessagePlaceholder: ChatMessage = {
        id: `bot-${Date.now()}`,
        text: '',
        sender: 'bot',
    };

    setMessages(prev => [...prev, userMessage, botMessagePlaceholder]);
    setIsLoading(true);

    try {
        const stream = await sendMessageToBot(chatSession, text);
        
        let fullResponse = '';
        for await (const chunk of stream) {
            fullResponse += chunk;
            setMessages(prev => {
                const newMessages = [...prev];
                newMessages[newMessages.length - 1] = { ...newMessages[newMessages.length - 1], text: fullResponse };
                return newMessages;
            });
        }

    } catch (e) {
        const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
        console.error(e);
        setMessages(prev => {
            const newMessages = [...prev];
            newMessages[newMessages.length - 1] = { ...newMessages[newMessages.length - 1], text: `Sorry, I encountered an error: ${errorMessage}` };
            return newMessages;
        });
    } finally {
        setIsLoading(false);
    }
  }, [chatSession]);

  const handleReset = () => {
    setTargetURL('');
    setChatSession(null);
    setMessages([]);
    setIsLoading(false);
    setError('');
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col font-sans">
      <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 p-4 sticky top-0 z-10">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <BotIcon className="w-8 h-8 text-cyan-400" />
            <h1 className="text-xl font-bold tracking-tight">AI Web Page Chatbot</h1>
          </div>
          {targetURL && (
             <button
              onClick={handleReset}
              className="px-4 py-2 text-sm bg-indigo-600 hover:bg-indigo-700 rounded-md transition-colors duration-200"
            >
              Chat with New Page
            </button>
          )}
        </div>
      </header>

      <main className="flex-grow container mx-auto p-4 flex flex-col">
        {!targetURL ? (
          <div className="flex-grow flex items-center justify-center">
            <URLInputForm onSubmit={handleStartChat} isLoading={isLoading} />
          </div>
        ) : (
          <ChatWindow
            messages={messages}
            onSendMessage={handleSendMessage}
            isLoading={isLoading}
            targetURL={targetURL}
          />
        )}
         {error && (
            <div className="mt-4 p-4 bg-red-900/50 border border-red-700 text-red-300 rounded-md text-center">
                <p><strong>Error:</strong> {error}</p>
            </div>
         )}
      </main>

      <footer className="text-center p-4 text-gray-500 text-sm">
        <p>Powered by Gemini. Note: AI may produce inaccurate information.</p>
      </footer>
    </div>
  );
};

export default App;
