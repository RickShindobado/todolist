'use client';

import React from 'react';
import { useTodos } from '@/contexts/TodoContext';
import { TodoFilter as FilterType } from '@/types/todo';

export default function TodoFilter() {
  const { filter, setFilter, todos } = useTodos();

  const filters: { key: FilterType; label: string; count: number }[] = [
    {
      key: 'all',
      label: 'Todas',
      count: todos.length,
    },
    {
      key: 'incomplete',
      label: 'Pendentes',
      count: todos.filter(todo => !todo.completed).length,
    },
    {
      key: 'completed',
      label: 'Concluídas',
      count: todos.filter(todo => todo.completed).length,
    },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md mb-6 transition-colors duration-200">
      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">Filtrar Tarefas</h3>
      
      <div className="flex flex-wrap gap-2">
        {filters.map(({ key, label, count }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
              filter === key
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {label} ({count})
          </button>
        ))}
      </div>
    </div>
  );
}

