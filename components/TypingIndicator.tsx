
import React from 'react';
import { BotIcon } from './icons';

export const TypingIndicator: React.FC = () => (
    <div className="flex items-start gap-3 justify-start">
        <BotIcon className="w-8 h-8 flex-shrink-0 text-cyan-400" />
        <div className="bg-gray-800 rounded-lg p-3 max-w-xl">
           <div className="flex space-x-2">
                <div className="rounded-full bg-gray-600 h-2 w-2 animate-bounce [animation-delay:-0.3s]"></div>
                <div className="rounded-full bg-gray-600 h-2 w-2 animate-bounce [animation-delay:-0.15s]"></div>
                <div className="rounded-full bg-gray-600 h-2 w-2 animate-bounce"></div>
            </div>
        </div>
      </div>
);
