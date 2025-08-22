'use client';

import React, { createContext, useContext, useReducer, useEffect, useMemo } from 'react';
import { Todo, TodoFilter, TodoContextType } from '@/types/todo';

const TodoContext = createContext<TodoContextType | undefined>(undefined);

type TodoAction =
  | { type: 'ADD_TODO'; payload: { title: string; description: string } }
  | { type: 'UPDATE_TODO'; payload: { id: string; updates: Partial<Omit<Todo, 'id' | 'createdAt'>> } }
  | { type: 'DELETE_TODO'; payload: { id: string } }
  | { type: 'TOGGLE_TODO'; payload: { id: string } }
  | { type: 'SET_FILTER'; payload: { filter: TodoFilter } }
  | { type: 'LOAD_TODOS'; payload: { todos: Todo[] } };

interface TodoState {
  todos: Todo[];
  filter: TodoFilter;
}

const initialState: TodoState = {
  todos: [],
  filter: 'all',
};

function todoReducer(state: TodoState, action: TodoAction): TodoState {
  switch (action.type) {
    case 'ADD_TODO': {
      const newTodo: Todo = {
        id: crypto.randomUUID(),
        title: action.payload.title,
        description: action.payload.description,
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      return {
        ...state,
        todos: [...state.todos, newTodo],
      };
    }
    case 'UPDATE_TODO': {
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload.id
            ? { ...todo, ...action.payload.updates, updatedAt: new Date() }
            : todo
        ),
      };
    }
    case 'DELETE_TODO': {
      return {
        ...state,
        todos: state.todos.filter(todo => todo.id !== action.payload.id),
      };
    }
    case 'TOGGLE_TODO': {
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload.id
            ? { ...todo, completed: !todo.completed, updatedAt: new Date() }
            : todo
        ),
      };
    }
    case 'SET_FILTER': {
      return {
        ...state,
        filter: action.payload.filter,
      };
    }
    case 'LOAD_TODOS': {
      return {
        ...state,
        todos: action.payload.todos,
      };
    }
    default:
      return state;
  }
}

export function TodoProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  // Load todos from localStorage on mount
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      try {
        const todos = JSON.parse(savedTodos).map((todo: Todo) => ({
          ...todo,
          createdAt: new Date(todo.createdAt),
          updatedAt: new Date(todo.updatedAt),
        }));
        dispatch({ type: 'LOAD_TODOS', payload: { todos } });
      } catch (error) {
        console.error('Error loading todos from localStorage:', error);
      }
    }
  }, []);

  // Save todos to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(state.todos));
  }, [state.todos]);

  const filteredTodos = useMemo(() => {
    switch (state.filter) {
      case 'completed':
        return state.todos.filter(todo => todo.completed);
      case 'incomplete':
        return state.todos.filter(todo => !todo.completed);
      default:
        return state.todos;
    }
  }, [state.todos, state.filter]);

  const contextValue: TodoContextType = {
    todos: state.todos,
    filter: state.filter,
    filteredTodos,
    addTodo: (title: string, description: string) => {
      dispatch({ type: 'ADD_TODO', payload: { title, description } });
    },
    updateTodo: (id: string, updates: Partial<Omit<Todo, 'id' | 'createdAt'>>) => {
      dispatch({ type: 'UPDATE_TODO', payload: { id, updates } });
    },
    deleteTodo: (id: string) => {
      dispatch({ type: 'DELETE_TODO', payload: { id } });
    },
    toggleTodo: (id: string) => {
      dispatch({ type: 'TOGGLE_TODO', payload: { id } });
    },
    setFilter: (filter: TodoFilter) => {
      dispatch({ type: 'SET_FILTER', payload: { filter } });
    },
  };

  return (
    <TodoContext.Provider value={contextValue}>
      {children}
    </TodoContext.Provider>
  );
}

export function useTodos() {
  const context = useContext(TodoContext);
  if (context === undefined) {
    throw new Error('useTodos must be used within a TodoProvider');
  }
  return context;
}

