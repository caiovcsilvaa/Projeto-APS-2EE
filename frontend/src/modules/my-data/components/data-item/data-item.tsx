import { cn } from '@/lib/cn';
import { Typography } from '@uigovpe/components';

export interface DataItemProps {
  label: string;
  value: string;
  className?: string;
}

export const DataItem = ({ label, value, className }: DataItemProps) => (
  <div className={cn('space-y-1', className)}>
    <Typography variant="p" size="small" className="text-surface-secondary-default">
      {label}
    </Typography>
    <Typography
      variant="p"
      size="default"
      fontWeight="medium"
      className="text-surface-secondary-strong"
    >
      {value}
    </Typography>
  </div>
);
