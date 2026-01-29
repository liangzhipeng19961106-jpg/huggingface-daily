import { useState } from 'react';

interface TodoInputProps {
  onAdd: (text: string, reminderTime?: string, people?: string) => void;
}

function TodoInput({ onAdd }: TodoInputProps) {
  const [inputValue, setInputValue] = useState('');
  const [reminderTime, setReminderTime] = useState('');
  const [people, setPeople] = useState('');

  const handleAdd = () => {
    const text = inputValue.trim();
    if (text === '') {
      alert('请输入待办事项！');
      return;
    }
    onAdd(text, reminderTime || undefined, people || undefined);
    setInputValue('');
    setReminderTime('');
    setPeople('');
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleAdd();
    }
  };

  return (
    <div className="input-container-wrapper">
      <div className="input-row">
        <label htmlFor="todoInput">关键问题</label>
        <input
          type="text"
          id="todoInput"
          placeholder="输入待办事项..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
        />
      </div>
      <div className="input-row">
        <label htmlFor="people">关键人员</label>
        <input
          type="text"
          id="people"
          placeholder="输入相关人员..."
          value={people}
          onChange={(e) => setPeople(e.target.value)}
          onKeyPress={handleKeyPress}
        />
      </div>
      <div className="reminder-container">
        <label htmlFor="reminderTime">提醒时间</label>
        <input
          type="datetime-local"
          id="reminderTime"
          className="reminder-input"
          value={reminderTime}
          onChange={(e) => setReminderTime(e.target.value)}
        />
      </div>
      <div className="add-button-container">
        <button id="addBtn" onClick={handleAdd}>
          添加
        </button>
      </div>
    </div>
  );
}

export default TodoInput;
