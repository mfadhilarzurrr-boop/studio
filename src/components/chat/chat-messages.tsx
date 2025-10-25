'use client';
    
import { type Message } from '@/lib/types';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ChatAvatar } from '@/components/chat/chat-avatar';
import { cn } from '@/lib/utils';
import { useEffect, useRef } from 'react';

interface ChatMessagesProps {
  messages: Message[];
  isLoading: boolean;
}

export function ChatMessages({ messages, isLoading }: ChatMessagesProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, isLoading]);

  return (
    <ScrollArea className="flex-1">
      <div className="p-4 md:p-6 space-y-6">
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn('flex items-start gap-4 animate-in fade-in', {
              'justify-end': message.role === 'user',
            })}
          >
            {message.role === 'assistant' && <ChatAvatar role="assistant" />}
            <div
              className={cn(
                'max-w-xs sm:max-w-md md:max-w-lg rounded-lg px-4 py-3 shadow-sm',
                message.role === 'user'
                  ? 'bg-accent text-accent-foreground'
                  : 'bg-card'
              )}
            >
              <p className="text-sm whitespace-pre-wrap">{message.content}</p>
            </div>
            {message.role === 'user' && <ChatAvatar role="user" />}
          </div>
        ))}
        {isLoading && (
          <div className="flex items-start gap-4 animate-in fade-in">
            <ChatAvatar role="assistant" />
            <div className="max-w-md rounded-lg px-4 py-3 bg-card shadow-sm">
              <div className="flex items-center space-x-1">
                <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse [animation-delay:-0.3s]" />
                <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse [animation-delay:-0.15s]" />
                <span className="h-2 w-2 bg-muted-foreground rounded-full animate-pulse" />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
    </ScrollArea>
  );
}
