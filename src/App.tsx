import { useState, useEffect } from 'react';
import type { Todo, FilterType } from './types';
import { loadTodos, saveTodos } from './utils/storage';
import TodoInput from './components/TodoInput';
import FilterButtons from './components/FilterButtons';
import TodoList from './components/TodoList';
import Stats from './components/Stats';
import { Papers } from './components/Papers';
import './App.css';

type ViewMode = 'todo' | 'papers';

function App() {
  const [todos, setTodos] = useState<Todo[]>(loadTodos());
  const [currentFilter, setCurrentFilter] = useState<FilterType>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('papers');

  // 请求通知权限
  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  // 检查并发送通知
  useEffect(() => {
    const checkReminders = () => {
      const now = new Date().getTime();

      todos.forEach(todo => {
        if (!todo.completed && todo.reminderTime) {
          const reminderTimeMs = new Date(todo.reminderTime).getTime();
          const timeDiff = reminderTimeMs - now;

          // 如果提醒时间在未来1分钟内，显示通知
          if (timeDiff > 0 && timeDiff <= 60000) {
            if ('Notification' in window && Notification.permission === 'granted') {
              new Notification('⏰ 待办事项提醒', {
                body: todo.text,
                icon: '/vite.svg',
                tag: `todo-${todo.id}`
              });
            }
          }
        }
      });
    };

    // 每30秒检查一次
    const interval = setInterval(checkReminders, 30000);
    checkReminders(); // 立即执行一次

    return () => clearInterval(interval);
  }, [todos]);

  const addTodo = (text: string, reminderTime?: string, people?: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false,
      createdAt: new Date().toISOString(),
      reminderTime,
      people
    };
    const updatedTodos = [...todos, newTodo];
    setTodos(updatedTodos);
    saveTodos(updatedTodos);
  };

  const toggleTodo = (id: number) => {
    const updatedTodos = todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updatedTodos);
    saveTodos(updatedTodos);
  };

  const deleteTodo = (id: number) => {
    const updatedTodos = todos.filter(todo => todo.id !== id);
    setTodos(updatedTodos);
    saveTodos(updatedTodos);
  };

  const editTodo = (id: number, newText: string, newReminderTime?: string, newPeople?: string) => {
    const updatedTodos = todos.map(todo =>
      todo.id === id ? { ...todo, text: newText, reminderTime: newReminderTime, people: newPeople } : todo
    );
    setTodos(updatedTodos);
    saveTodos(updatedTodos);
  };

  const filteredTodos = todos.filter(todo => {
    if (currentFilter === 'active') return !todo.completed;
    if (currentFilter === 'completed') return todo.completed;
    return true;
  });

  return (
    <div className="container">
      <div className="view-switcher">
        <button
          className={`view-button ${viewMode === 'papers' ? 'active' : ''}`}
          onClick={() => setViewMode('papers')}
        >
          📚 论文
        </button>
        <button
          className={`view-button ${viewMode === 'todo' ? 'active' : ''}`}
          onClick={() => setViewMode('todo')}
        >
          📝 待办
        </button>
      </div>

      {viewMode === 'papers' ? (
        <Papers />
      ) : (
        <>
          <h1>📝 我的待办事项</h1>

          <div className="main-layout">
            <div className="left-panel">
              <TodoInput onAdd={addTodo} />
            </div>

            <div className="right-panel">
              <FilterButtons
                currentFilter={currentFilter}
                onFilterChange={setCurrentFilter}
              />

              <TodoList
                todos={filteredTodos}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />

              <Stats todos={todos} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
