'use client';

import React from 'react';
import { useTodos } from '@/contexts/TodoContext';
import { Todo } from '@/types/todo';
import TodoItem from './TodoItem';

interface TodoListProps {
  onEditTodo: (todo: Todo) => void;
}

export default function TodoList({ onEditTodo }: TodoListProps) {
  const { filteredTodos, filter } = useTodos();

  if (filteredTodos.length === 0) {
    const emptyMessages = {
      all: 'Nenhuma tarefa encontrada. Que tal adicionar uma nova?',
      completed: 'Nenhuma tarefa concluída ainda.',
      incomplete: 'Parabéns! Todas as tarefas foram concluídas! 🎉',
    };

    return (
      <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md text-center transition-colors duration-200">
        <div className="text-gray-400 dark:text-gray-500 text-6xl mb-4">📝</div>
        <p className="text-gray-600 dark:text-gray-300 text-lg">{emptyMessages[filter]}</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
          {filter === 'all' && 'Todas as Tarefas'}
          {filter === 'completed' && 'Tarefas Concluídas'}
          {filter === 'incomplete' && 'Tarefas Pendentes'}
        </h2>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {filteredTodos.length} {filteredTodos.length === 1 ? 'tarefa' : 'tarefas'}
        </span>
      </div>
      
      {filteredTodos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onEdit={onEditTodo}
        />
      ))}
    </div>
  );
}

