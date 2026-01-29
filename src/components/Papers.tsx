import { useState, useEffect } from 'react';
import './Papers.css';

// 类型定义
type Paper = {
  title: string;
  url: string;
  paper_id: string;
  arxiv_url: string;
  abstract: string;
  summary: string;
  processed_at: string;
}

type DailyPapers = {
  date: string;
  papers: Paper[];
  total_count: number;
  updated_at: string;
}

type PapersProps = {
  // 可以扩展 props
};

export function Papers({}: PapersProps) {
  const [papersData, setPapersData] = useState<{ [date: string]: DailyPapers }>({});
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [expandedPapers, setExpandedPapers] = useState<Set<string>>(new Set());

  useEffect(() => {
    loadPapers();
  }, []);

  const loadPapers = async () => {
    try {
      setLoading(true);
      const response = await fetch('/papers.json');

      if (!response.ok) {
        throw new Error('无法加载论文数据');
      }

      const data = await response.json();
      setPapersData(data);

      // 选择最新的日期
      const dates = Object.keys(data).sort().reverse();
      if (dates.length > 0) {
        setSelectedDate(dates[0]);
      }

      setLoading(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : '加载失败');
      setLoading(false);
    }
  };

  const togglePaperExpansion = (paperId: string) => {
    setExpandedPapers((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(paperId)) {
        newSet.delete(paperId);
      } else {
        newSet.add(paperId);
      }
      return newSet;
    });
  };

  const dates = Object.keys(papersData).sort().reverse();
  const currentDayData = selectedDate ? papersData[selectedDate] : null;
  const currentPapers = currentDayData?.papers || [];
  const dailyOverview = currentDayData?.daily_overview || '';
  const categories = currentDayData?.categories || {};

  if (loading) {
    return (
      <div className="papers-container">
        <div className="loading">加载中...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="papers-container">
        <div className="error">
          <h3>错误</h3>
          <p>{error}</p>
          <button onClick={loadPapers}>重新加载</button>
        </div>
      </div>
    );
  }

  if (dates.length === 0) {
    return (
      <div className="papers-container">
        <div className="empty-state">
          <h3>暂无论文数据</h3>
          <p>请先运行 fetch_papers.py 脚本获取论文数据</p>
        </div>
      </div>
    );
  }

  return (
    <div className="papers-container">
      <header className="papers-header">
        <div className="header-left">
          <h1>🤗 拥抱脸日报</h1>
          <p className="subtitle">每日精选人工智能论文摘要</p>
        </div>

        <div className="date-selector">
          <label htmlFor="date-select">选择日期:</label>
          <select
            id="date-select"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="date-dropdown"
          >
            {dates.map((date) => (
              <option key={date} value={date}>
                {date} ({papersData[date].total_count}篇)
              </option>
            ))}
          </select>
        </div>
      </header>

      {dailyOverview && (
        <div className="daily-overview">
          <h3>📊 今日概览</h3>
          <p>{dailyOverview}</p>
          {Object.keys(categories).length > 0 && (
            <div className="categories-tags">
              {Object.entries(categories).map(([category, count]) => (
                <span key={category} className="category-tag">
                  {category} <span className="count">{count}篇</span>
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="papers-list">
        {currentPapers.map((paper, index) => {
          const isExpanded = expandedPapers.has(paper.paper_id);

          return (
            <div key={paper.paper_id} className="paper-card">
              <div className="paper-header">
                <span className="paper-number">{index + 1}</span>
                <div className="paper-title-row">
                  <h3 className="paper-title">
                    <a href={paper.url} target="_blank" rel="noopener noreferrer">
                      {paper.title}
                    </a>
                  </h3>
                  {paper.category && (
                    <span className="paper-category-badge">
                      {paper.category}
                    </span>
                  )}
                </div>
              </div>

              <div className="paper-links">
                <a href={paper.arxiv_url} target="_blank" rel="noopener noreferrer" className="paper-link">
                  📄 arXiv
                </a>
                <a href={paper.url} target="_blank" rel="noopener noreferrer" className="paper-link">
                  🤗 Hugging Face
                </a>
              </div>

              <div className="paper-summary">
                <h4>中文摘要</h4>
                <p>{paper.summary}</p>
              </div>

              <button
                className="expand-button"
                onClick={() => togglePaperExpansion(paper.paper_id)}
              >
                {isExpanded ? '收起详情 ▲' : '查看详情 ▼'}
              </button>

              {isExpanded && (
                <div className="paper-details">
                  <h4>原文摘要 (Abstract)</h4>
                  <p className="abstract-text">{paper.abstract || '暂无摘要'}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
