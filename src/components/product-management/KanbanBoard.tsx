import React from 'react';
import { TicketCard } from './TicketCard';

export interface Ticket {
  id: string;
  title: string;
  description: string;
  category: 'Core' | 'UI/UX' | 'Backend' | 'Integration' | 'Documentation' | 'DevOps';
  priority: 'P0' | 'P1' | 'P2' | 'P3';
  status: 'backlog' | 'in-progress' | 'done';
  timeEstimate?: string;
  assignee?: string;
  createdAt: string;
  updatedAt?: string;
}

interface KanbanBoardProps {
  tickets: Ticket[];
  onTicketMove: (tickets: Ticket[]) => void;
}

const columns = [
  { id: 'backlog', title: 'Backlog', color: 'bg-gray-100 dark:bg-gray-800' },
  { id: 'in-progress', title: 'In Progress', color: 'bg-blue-50 dark:bg-blue-950' },
  { id: 'done', title: 'Done', color: 'bg-green-50 dark:bg-green-950' }
];

export function KanbanBoard({ tickets, onTicketMove }: KanbanBoardProps) {
  const getColumnTickets = (status: string) => {
    return tickets.filter(ticket => ticket.status === status);
  };

  const getColumnStats = (status: string) => {
    const columnTickets = getColumnTickets(status);
    const p0Count = columnTickets.filter(t => t.priority === 'P0').length;
    const p1Count = columnTickets.filter(t => t.priority === 'P1').length;
    return { total: columnTickets.length, p0: p0Count, p1: p1Count };
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {columns.map(column => {
        const stats = getColumnStats(column.id);
        return (
          <div
            key={column.id}
            className={`${column.color} rounded-lg p-4 min-h-[600px]`}
          >
            {/* Column Header */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {column.title}
                </h3>
                <span className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded-full text-xs font-medium">
                  {stats.total}
                </span>
              </div>
              {(stats.p0 > 0 || stats.p1 > 0) && (
                <div className="flex gap-2 text-xs">
                  {stats.p0 > 0 && (
                    <span className="text-red-600 dark:text-red-400 font-medium">
                      {stats.p0} Critical
                    </span>
                  )}
                  {stats.p1 > 0 && (
                    <span className="text-orange-600 dark:text-orange-400 font-medium">
                      {stats.p1} High
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Tickets */}
            <div className="space-y-3">
              {getColumnTickets(column.id).map(ticket => (
                <TicketCard key={ticket.id} ticket={ticket} />
              ))}
            </div>

            {/* Empty State */}
            {getColumnTickets(column.id).length === 0 && (
              <div className="text-center py-8">
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  No tickets in {column.title.toLowerCase()}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}