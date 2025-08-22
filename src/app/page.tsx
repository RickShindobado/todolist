'use client';

import React, { useState } from 'react';
import TodoForm from '@/components/TodoForm';
import TodoFilter from '@/components/TodoFilter';
import TodoList from '@/components/TodoList';
import ThemeToggle from '@/components/ThemeToggle';
import { Todo } from '@/types/todo';

export default function Home() {
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  const handleEditTodo = (todo: Todo) => {
    setEditingTodo(todo);
  };

  const handleCancelEdit = () => {
    setEditingTodo(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-200">
      <ThemeToggle />
      
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            📝 Todo List App
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            Organize suas tarefas de forma simples e eficiente
          </p>
        </header>

        {/* Todo Form */}
        <TodoForm 
          editingTodo={editingTodo} 
          onCancel={handleCancelEdit}
        />

        {/* Todo Filter */}
        <TodoFilter />

        {/* Todo List */}
        <TodoList onEditTodo={handleEditTodo} />

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-500 dark:text-gray-400 text-sm">
          <p>
            Desenvolvido com ❤️ usando Next.js, TypeScript e Tailwind CSS
          </p>
        </footer>
      </div>
    </div>
  );
}

