import React from 'react';
import { Ticket } from './KanbanBoard';

interface TicketCardProps {
  ticket: Ticket;
}

const categoryColors = {
  'Core': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
  'UI/UX': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  'Backend': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  'Integration': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  'Documentation': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
  'DevOps': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
};

const priorityColors = {
  'P0': 'border-red-500',
  'P1': 'border-orange-500',
  'P2': 'border-yellow-500',
  'P3': 'border-gray-300 dark:border-gray-600'
};

const priorityLabels = {
  'P0': 'Critical',
  'P1': 'High',
  'P2': 'Medium',
  'P3': 'Low'
};

export function TicketCard({ ticket }: TicketCardProps) {
  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm border-l-4 ${priorityColors[ticket.priority]} hover:shadow-md transition-shadow cursor-pointer`}>
      {/* Header with ID and Category */}
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500 dark:text-gray-400 font-mono">
            #{ticket.id}
          </span>
          <span className={`text-xs px-2 py-1 rounded-full font-medium ${categoryColors[ticket.category]}`}>
            {ticket.category}
          </span>
        </div>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          {priorityLabels[ticket.priority]}
        </span>
      </div>

      {/* Title */}
      <h4 className="font-medium text-gray-900 dark:text-white mb-2 line-clamp-2">
        {ticket.title}
      </h4>

      {/* Description */}
      <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 line-clamp-2">
        {ticket.description}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between text-xs">
        {ticket.timeEstimate && (
          <span className="text-gray-500 dark:text-gray-400">
            ⏱ {ticket.timeEstimate}
          </span>
        )}
        {ticket.assignee && (
          <span className="text-gray-500 dark:text-gray-400">
            👤 {ticket.assignee}
          </span>
        )}
      </div>
    </div>
  );
}