
import React from 'react';
import { MessageList } from './MessageList';
import { MessageInput } from './MessageInput';
import type { ChatMessage } from '../types';

interface ChatWindowProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
  isLoading: boolean;
  targetURL: string;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ messages, onSendMessage, isLoading, targetURL }) => {
  return (
    <div className="flex-grow flex flex-col h-full overflow-hidden">
        <div className="p-3 bg-gray-800/60 rounded-t-lg border-b border-gray-700">
            <p className="text-sm text-gray-400 truncate">
                Chatting with: <a href={targetURL} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">{targetURL}</a>
            </p>
        </div>
        <div className="flex-grow overflow-y-auto">
             <MessageList messages={messages} isLoading={isLoading} />
        </div>
        <div className="p-4 border-t border-gray-700">
            <MessageInput onSendMessage={onSendMessage} isLoading={isLoading} />
        </div>
    </div>
  );
};
