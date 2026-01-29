import { useState } from 'react';
import type { Todo } from '../types';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, newText: string, newReminderTime?: string, newPeople?: string) => void;
}

function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [editReminderTime, setEditReminderTime] = useState(todo.reminderTime || '');
  const [editPeople, setEditPeople] = useState(todo.people || '');

  const handleSave = () => {
    const trimmedText = editText.trim();
    if (trimmedText === '') {
      alert('待办事项内容不能为空！');
      return;
    }
    onEdit(todo.id, trimmedText, editReminderTime || undefined, editPeople || undefined);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setEditReminderTime(todo.reminderTime || '');
    setEditPeople(todo.people || '');
    setIsEditing(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  const formatReminderTime = (reminderTime?: string) => {
    if (!reminderTime) return '';
    const date = new Date(reminderTime);
    const now = new Date();
    const diff = date.getTime() - now.getTime();

    if (diff < 0) {
      return '已过期';
    } else if (diff < 60000) {
      return '即将到期';
    } else {
      return date.toLocaleString('zh-CN', {
        month: 'numeric',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  };

  if (isEditing) {
    return (
      <li className="todo-item editing">
        <div className="edit-content">
          <input
            type="text"
            className="todo-edit-input"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyPress}
            autoFocus
          />
          <div className="edit-inline">
            <label htmlFor={`edit-people-${todo.id}`}>👤</label>
            <input
              type="text"
              id={`edit-people-${todo.id}`}
              className="people-input-small"
              placeholder="相关人员"
              value={editPeople}
              onChange={(e) => setEditPeople(e.target.value)}
            />
          </div>
          <div className="edit-reminder">
            <label htmlFor={`edit-reminder-${todo.id}`}>⏰</label>
            <input
              type="datetime-local"
              id={`edit-reminder-${todo.id}`}
              className="reminder-input-small"
              value={editReminderTime}
              onChange={(e) => setEditReminderTime(e.target.value)}
            />
          </div>
        </div>
        <div className="edit-buttons">
          <button className="save-btn" onClick={handleSave}>
            保存
          </button>
          <button className="cancel-btn" onClick={handleCancel}>
            取消
          </button>
        </div>
      </li>
    );
  }

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <div className="todo-content">
        <span className="todo-text">{todo.text}</span>
        <div className="todo-meta">
          {todo.people && (
            <span className="people-tag">
              👤 {todo.people}
            </span>
          )}
          {todo.reminderTime && (
            <span className="reminder-time">
              ⏰ {formatReminderTime(todo.reminderTime)}
            </span>
          )}
        </div>
      </div>
      <button className="edit-btn" onClick={() => setIsEditing(true)}>
        编辑
      </button>
      <button className="delete-btn" onClick={() => onDelete(todo.id)}>
        删除
      </button>
    </li>
  );
}

export default TodoItem;
