'use client';

import React, { useState } from 'react';
import { Todo } from '@/types/todo';
import { useTodos } from '@/contexts/TodoContext';

interface TodoItemProps {
  todo: Todo;
  onEdit: (todo: Todo) => void;
}

export default function TodoItem({ todo, onEdit }: TodoItemProps) {
  const { toggleTodo, deleteTodo } = useTodos();
  const [showFullDescription, setShowFullDescription] = useState(false);

  const handleToggle = () => {
    toggleTodo(todo.id);
  };

  const handleDelete = () => {
    if (window.confirm('Tem certeza que deseja excluir esta tarefa?')) {
      deleteTodo(todo.id);
    }
  };

  const handleEdit = () => {
    onEdit(todo);
  };

  const truncatedDescription = todo.description.length > 100 
    ? todo.description.substring(0, 100) + '...'
    : todo.description;

  return (
    <div className={`bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md border-l-4 transition-all duration-200 ${
      todo.completed 
        ? 'border-green-500 bg-gray-50 dark:bg-gray-700' 
        : 'border-blue-500 hover:shadow-lg'
    }`}>
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleToggle}
          className="mt-1 h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 dark:border-gray-600 rounded cursor-pointer bg-white dark:bg-gray-700"
        />
        
        <div className="flex-1 min-w-0">
          <h3 className={`text-lg font-medium transition-all duration-200 ${
            todo.completed 
              ? 'text-gray-500 dark:text-gray-400 line-through' 
              : 'text-gray-900 dark:text-white'
          }`}>
            {todo.title}
          </h3>
          
          {todo.description && (
            <div className={`mt-2 transition-all duration-200 ${
              todo.completed ? 'text-gray-400 dark:text-gray-500' : 'text-gray-600 dark:text-gray-300'
            }`}>
              <p className="text-sm">
                {showFullDescription ? todo.description : truncatedDescription}
              </p>
              {todo.description.length > 100 && (
                <button
                  onClick={() => setShowFullDescription(!showFullDescription)}
                  className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm mt-1 focus:outline-none"
                >
                  {showFullDescription ? 'Ver menos' : 'Ver mais'}
                </button>
              )}
            </div>
          )}
          
          <div className="mt-3 flex items-center justify-between">
            <div className="text-xs text-gray-400 dark:text-gray-500">
              Criado em: {todo.createdAt.toLocaleDateString('pt-BR')}
              {todo.updatedAt.getTime() !== todo.createdAt.getTime() && (
                <span className="ml-2">
                  • Atualizado em: {todo.updatedAt.toLocaleDateString('pt-BR')}
                </span>
              )}
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={handleEdit}
                className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm font-medium focus:outline-none focus:underline transition-colors"
              >
                Editar
              </button>
              <button
                onClick={handleDelete}
                className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 text-sm font-medium focus:outline-none focus:underline transition-colors"
              >
                Excluir
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

