
import React, { useRef, useEffect } from 'react';
import { SendIcon } from './Icons';

interface MessageInputProps {
  input: string;
  setInput: (value: string) => void;
  onSendMessage: () => void;
  isLoading: boolean;
}

const MessageInput: React.FC<MessageInputProps> = ({ input, setInput, onSendMessage, isLoading }) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [input]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSendMessage();
    }
  };
  
  const canSend = !isLoading && input.trim().length > 0;

  return (
    <footer className="p-4 md:p-6 bg-slate-800/50 backdrop-blur-sm border-t border-slate-700">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-end bg-slate-800 rounded-lg p-2 border border-slate-600 focus-within:border-cyan-500 transition-colors">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message here..."
            className="flex-1 bg-transparent resize-none outline-none p-2 custom-scrollbar"
            rows={1}
            style={{maxHeight: '200px'}}
            disabled={isLoading}
          />
          <button
            onClick={onSendMessage}
            disabled={!canSend}
            className={`p-2 rounded-md transition-colors ${
              canSend
                ? 'bg-cyan-600 text-white hover:bg-cyan-500'
                : 'bg-slate-700 text-slate-500 cursor-not-allowed'
            }`}
          >
            <SendIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default MessageInput;
