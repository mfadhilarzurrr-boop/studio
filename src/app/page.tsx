'use client';

import { useState, useTransition } from 'react';
import { Bot, RefreshCw } from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { ChatMessages } from '@/components/chat/chat-messages';
import { ChatInput } from '@/components/chat/chat-input';
import type { Message } from '@/lib/types';
import { getAiResponse } from '@/app/actions';

const initialMessages: Message[] = [
  {
    id: 'init',
    role: 'assistant',
    content: "Hello! I'm Bahlul AI, your friendly assistant. How can I help you today?",
  },
];

export default function Home() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleSubmit = (question: string) => {
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: question,
    };
    setMessages((prev) => [...prev, userMessage]);

    startTransition(async () => {
      const { response, error } = await getAiResponse(question);

      if (error || !response) {
        toast({
          variant: 'destructive',
          title: 'Uh oh! Something went wrong.',
          description: error || 'Failed to get a response.',
        });
        setMessages((prev) => prev.slice(0, -1));
        return;
      }

      const aiMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: response,
      };
      setMessages((prev) => [...prev, aiMessage]);
    });
  };

  const handleReset = () => {
    setMessages(initialMessages);
    toast({
      title: 'Chat Reset',
      description: 'The conversation has been cleared.',
    })
  };

  return (
    <main className="flex justify-center items-center min-h-screen bg-background p-2 sm:p-4">
      <Card className="w-full max-w-2xl h-[95vh] sm:h-[90vh] flex flex-col shadow-2xl shadow-primary/10">
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary rounded-full">
              <Bot className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <CardTitle className="font-headline text-xl">Bahlul AI Assistant</CardTitle>
              <CardDescription>Your friendly conversational AI</CardDescription>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={handleReset} aria-label="Reset chat">
            <RefreshCw className="h-5 w-5" />
          </Button>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col p-0 overflow-hidden">
          <ChatMessages messages={messages} isLoading={isPending} />
          <ChatInput onSubmit={handleSubmit} isLoading={isPending} />
        </CardContent>
      </Card>
    </main>
  );
}
