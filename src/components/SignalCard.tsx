import { ThumbsUp, ThumbsDown, AlertTriangle, CheckCircle, Info, UserCircle, MapPin, Briefcase, GraduationCap, Calendar, MessageSquareQuote } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';

import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Signal } from '@/lib/types';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

interface SignalCardProps {
  signal: Signal;
}

const typeDetails = {
  positive: {
    icon: <CheckCircle className="h-5 w-5 text-primary" />,
    label: 'Positivo',
    badgeVariant: 'default' as 'default',
    colorClass: 'border-l-4 border-primary',
  },
  negative: {
    icon: <AlertTriangle className="h-5 w-5 text-destructive" />,
    label: 'Alerta',
    badgeVariant: 'destructive' as 'destructive',
    colorClass: 'border-l-4 border-destructive',
  },
  neutral: {
    icon: <Info className="h-5 w-5 text-accent" />,
    label: 'Neutro',
    badgeVariant: 'secondary' as 'secondary',
    colorClass: 'border-l-4 border-accent',
  },
};

const categoryIcons = {
    place: <MapPin className="h-4 w-4" />,
    service: <Briefcase className="h-4 w-4" />,
    course: <GraduationCap className="h-4 w-4" />
}

const categoryLabels = {
    place: 'Lugar',
    service: 'Serviço',
    course: 'Curso'
}

export default function SignalCard({ signal }: SignalCardProps) {
  const details = typeDetails[signal.type];
  
  return (
    <Card className={cn("overflow-hidden transition-all hover:shadow-md", details.colorClass)}>
      <CardHeader className="flex flex-row items-start space-x-4 p-4">
        <div className="flex-shrink-0">{details.icon}</div>
        <div className="flex-1">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2">
                <Badge variant={details.badgeVariant}>{details.label}</Badge>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    {categoryIcons[signal.category]}
                    <span>{categoryLabels[signal.category]}</span>
                </div>
            </div>
            <div className="text-xs text-muted-foreground flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {formatDistanceToNow(new Date(signal.createdAt), { addSuffix: true, locale: ptBR })}
            </div>
          </div>
          <p className="mt-2 text-lg font-semibold text-foreground leading-tight">{signal.text}</p>
        </div>
      </CardHeader>
      
      <CardContent className="px-4 pb-4 pt-0">
        <div className="flex items-start gap-3 rounded-lg border bg-muted/50 p-3">
          <MessageSquareQuote className="h-5 w-5 flex-shrink-0 text-muted-foreground mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-muted-foreground">Para quem é relevante?</p>
            <p className="text-sm text-foreground">{signal.relevance}</p>
          </div>
        </div>
        <div className="mt-4 flex items-center space-x-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{signal.location}</span>
        </div>
      </CardContent>

      <CardFooter className="flex flex-wrap items-center justify-between gap-4 bg-muted/30 p-4">
        <div className="flex items-center space-x-2">
          <Avatar className="h-8 w-8">
            {signal.author.avatarUrl ? <AvatarImage src={signal.author.avatarUrl} alt={signal.author.name} /> : null}
            <AvatarFallback>
                <UserCircle className="h-6 w-6"/>
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium">{signal.author.name}</p>
            <p className="text-xs text-muted-foreground">Reputação: {signal.author.reputation}</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="sm" className="gap-1.5">
                  <ThumbsUp className="h-4 w-4" />
                  <span>{signal.confirms}</span>
                  <span className="sr-only">Confirmar sinal</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Confirmo</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="sm" className="gap-1.5">
                  <ThumbsDown className="h-4 w-4" />
                  <span>{signal.contests}</span>
                  <span className="sr-only">Contestar sinal</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Não confere</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </CardFooter>
    </Card>
  );
}
