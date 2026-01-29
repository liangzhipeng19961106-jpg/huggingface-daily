import type { Todo } from '../types';

interface StatsProps {
  todos: Todo[];
}

function Stats({ todos }: StatsProps) {
  const total = todos.length;
  const completed = todos.filter(t => t.completed).length;
  const active = total - completed;

  const statsText = total === 0
    ? '暂无待办事项'
    : `共 ${total} 项，已完成 ${completed} 项，待完成 ${active} 项`;

  return (
    <div className="stats">
      <span id="statsText">{statsText}</span>
    </div>
  );
}

export default Stats;
