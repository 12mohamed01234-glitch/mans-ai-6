
import React from 'react';
import type { Message } from '../types';
import { UserIcon, MansAiIcon } from './Icons';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';


const ChatMessage: React.FC<{ message: Message }> = ({ message }) => {
  const isUser = message.role === 'user';

  const avatar = isUser ? (
    <UserIcon className="w-7 h-7 text-slate-400" />
  ) : (
    <MansAiIcon className="w-7 h-7 text-cyan-400" />
  );

  return (
    <div className={`flex items-start gap-4 ${isUser ? 'justify-end' : ''}`}>
      {!isUser && <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">{avatar}</div>}
      <div
        className={`max-w-xl md:max-w-2xl px-5 py-3 rounded-2xl ${
          isUser
            ? 'bg-cyan-600 rounded-br-none'
            : 'bg-slate-700 rounded-bl-none'
        }`}
      >
        <div className="prose prose-invert prose-sm max-w-none">
            <ReactMarkdown
                children={message.content}
                components={{
                    code({node, inline, className, children, ...props}) {
                        const match = /language-(\w+)/.exec(className || '')
                        return !inline && match ? (
                        <SyntaxHighlighter
                            children={String(children).replace(/\n$/, '')}
                            style={vscDarkPlus}
                            language={match[1]}
                            PreTag="div"
                            {...props}
                        />
                        ) : (
                        <code className="text-cyan-300 bg-slate-800 px-1 py-0.5 rounded" {...props}>
                            {children}
                        </code>
                        )
                    }
                }}
            />
        </div>
      </div>
      {isUser && <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">{avatar}</div>}
    </div>
  );
};

export default ChatMessage;
