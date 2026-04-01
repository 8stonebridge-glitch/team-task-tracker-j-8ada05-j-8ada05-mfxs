import React from 'react';
import { Badge } from '@aes/ui';

/**
 * Props for the StatusBadge component.
 */
interface StatusBadgeProps {
  /**
   * The status of the task.
   */
  status: 'pending' | 'in-progress' | 'completed' | 'overdue';

  /**
   * Additional class names for styling.
   */
  className?: string;
}

/**
 * A component that displays a badge indicating the status of a task.
 * 
 * @param {StatusBadgeProps} props - The props for the component.
 * @returns A styled badge component.
 */
const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className }) => {
  let statusClass = '';

  switch (status) {
    case 'pending':
      statusClass = 'bg-yellow-100 text-yellow-800';
      break;
    case 'in-progress':
      statusClass = 'bg-blue-100 text-blue-800';
      break;
    case 'completed':
      statusClass = 'bg-green-100 text-green-800';
      break;
    case 'overdue':
      statusClass = 'bg-red-100 text-red-800';
      break;
  }

  return (
    <Badge className={`${statusClass} ${className}`}>
      {status.replace('-', ' ')}
    </Badge>
  );
};

export default StatusBadge;
