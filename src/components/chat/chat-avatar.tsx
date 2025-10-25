import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { User, Bot } from 'lucide-react';
import { cn } from "@/lib/utils";

interface ChatAvatarProps {
  role: 'user' | 'assistant';
}

export function ChatAvatar({ role }: ChatAvatarProps) {
  return (
    <Avatar className={cn(
      "h-10 w-10 border-2",
      role === 'user' ? 'border-accent' : 'border-primary'
    )}>
      <AvatarFallback className={cn(
        "bg-transparent",
        role === 'user' ? 'text-accent-foreground' : 'text-primary-foreground'
      )}>
        {role === 'user' ? <User className="h-5 w-5" /> : <Bot className="h-5 w-5" />}
      </AvatarFallback>
    </Avatar>
  );
}
