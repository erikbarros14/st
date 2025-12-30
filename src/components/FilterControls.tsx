import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Building, Briefcase, GraduationCap, List } from 'lucide-react';

type Filter = 'all' | 'place' | 'service' | 'course';

interface FilterControlsProps {
  currentFilter: Filter;
  setFilter: (filter: Filter) => void;
}

const filters: { id: Filter; label: string; icon: React.ReactNode }[] = [
  { id: 'all', label: 'Todos', icon: <List className="mr-2 h-4 w-4" /> },
  { id: 'place', label: 'Lugares', icon: <Building className="mr-2 h-4 w-4" /> },
  { id: 'service', label: 'Serviços', icon: <Briefcase className="mr-2 h-4 w-4" /> },
  { id: 'course', label: 'Cursos', icon: <GraduationCap className="mr-2 h-4 w-4" /> },
];

export default function FilterControls({ currentFilter, setFilter }: FilterControlsProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 rounded-lg bg-card p-1 border">
      {filters.map(({ id, label, icon }) => (
        <Button
          key={id}
          variant={currentFilter === id ? 'default' : 'ghost'}
          onClick={() => setFilter(id)}
          className={cn('flex-1 sm:flex-none justify-center')}
        >
          {icon}
          {label}
        </Button>
      ))}
    </div>
  );
}
