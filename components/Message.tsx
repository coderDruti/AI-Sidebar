
import React from 'react';
import type { ChatMessage } from '../types';
import { UserIcon, BotIcon } from './icons';

interface MessageProps {
  message: ChatMessage;
}

// Simple markdown-to-html for bold and code blocks
const formatMessage = (text: string) => {
    const boldRegex = /\*\*(.*?)\*\*/g;
    const codeBlockRegex = /```([\s\S]*?)```/g;
    const inlineCodeRegex = /`(.*?)`/g;

    let html = text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

    html = html.replace(codeBlockRegex, '<pre class="bg-gray-900 p-3 rounded-md my-2 overflow-x-auto"><code>$1</code></pre>');
    html = html.replace(boldRegex, '<strong>$1</strong>');
    html = html.replace(inlineCodeRegex, '<code class="bg-gray-700 px-1 py-0.5 rounded text-sm">$1</code>');
    
    return { __html: html.replace(/\n/g, '<br />') };
};


export const Message: React.FC<MessageProps> = ({ message }) => {
  const isUser = message.sender === 'user';

  if (!message.text && message.sender === 'bot') {
    return (
      <div className="flex items-start gap-3 justify-start">
        <BotIcon className="w-8 h-8 flex-shrink-0 text-cyan-400" />
        <div className="bg-gray-800 rounded-lg p-3 max-w-xl">
           <div className="animate-pulse flex space-x-2">
                <div className="rounded-full bg-gray-600 h-2 w-2"></div>
                <div className="rounded-full bg-gray-600 h-2 w-2"></div>
                <div className="rounded-full bg-gray-600 h-2 w-2"></div>
            </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-start gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && <BotIcon className="w-8 h-8 flex-shrink-0 text-cyan-400 mt-1" />}
      <div
        className={`rounded-lg p-3 max-w-xl ${
          isUser
            ? 'bg-indigo-600 text-white'
            : 'bg-gray-800 text-gray-200'
        }`}
      >
        <p className="whitespace-pre-wrap" dangerouslySetInnerHTML={formatMessage(message.text)}></p>
      </div>
      {isUser && <UserIcon className="w-8 h-8 flex-shrink-0 text-gray-400 mt-1" />}
    </div>
  );
};
