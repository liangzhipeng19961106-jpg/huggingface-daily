export type Todo = {
  id: number;
  text: string;
  completed: boolean;
  createdAt: string;
  reminderTime?: string; // 可选的提醒时间
  people?: string; // 可选的关键人员
}

export type FilterType = 'all' | 'active' | 'completed';

// 添加一个运行时值以确保模块被正确加载
export const TODO_FILTERS = {
  ALL: 'all' as const,
  ACTIVE: 'active' as const,
  COMPLETED: 'completed' as const
};

// 论文相关类型
export type Paper = {
  title: string;
  url: string;
  paper_id: string;
  arxiv_url: string;
  abstract: string;
  summary: string;
  processed_at: string;
}

export type DailyPapers = {
  date: string;
  papers: Paper[];
  total_count: number;
  updated_at: string;
}

export type PapersData = {
  [date: string]: DailyPapers;
}
