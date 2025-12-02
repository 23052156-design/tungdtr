import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Message } from '../types';
import { Bot, User, AlertCircle } from 'lucide-react';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === 'user';
  const isError = message.isError;

  return (
    <div className={`flex w-full mb-6 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex max-w-[85%] md:max-w-[75%] gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        
        {/* Avatar */}
        <div className={`
          flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center
          ${isUser ? 'bg-primary-600 text-white' : isError ? 'bg-red-100 text-red-600' : 'bg-white border border-gray-200 text-primary-600 shadow-sm'}
        `}>
          {isUser ? <User size={16} /> : isError ? <AlertCircle size={16} /> : <Bot size={16} />}
        </div>

        {/* Message Bubble */}
        <div className={`
          flex flex-col
          ${isUser ? 'items-end' : 'items-start'}
        `}>
          <div className={`
            px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm
            ${isUser 
              ? 'bg-primary-600 text-white rounded-tr-sm' 
              : isError
                ? 'bg-red-50 text-red-800 border border-red-100 rounded-tl-sm'
                : 'bg-white border border-gray-100 text-gray-800 rounded-tl-sm'
            }
          `}>
            {isError ? (
              <span>{message.text}</span>
            ) : (
              <div className={`markdown-body ${isUser ? 'text-white' : 'text-gray-800'}`}>
                <ReactMarkdown
                   components={{
                    code({node, className, children, ...props}) {
                      const match = /language-(\w+)/.exec(className || '')
                      return match ? (
                        <div className="bg-gray-800 text-gray-100 rounded p-2 my-2 overflow-x-auto text-xs">
                           <code className={className} {...props}>
                            {children}
                          </code>
                        </div>
                      ) : (
                        <code className={`${isUser ? 'bg-primary-700' : 'bg-gray-100'} px-1 py-0.5 rounded text-xs font-mono`} {...props}>
                          {children}
                        </code>
                      )
                    }
                  }}
                >
                  {message.text}
                </ReactMarkdown>
              </div>
            )}
          </div>
          
          <span className="text-[10px] text-gray-400 mt-1 px-1">
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>
    </div>
  );
};