import type { FilterType } from '../types';

interface FilterButtonsProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

function FilterButtons({ currentFilter, onFilterChange }: FilterButtonsProps) {
  const filters: { label: string; value: FilterType }[] = [
    { label: '全部', value: 'all' },
    { label: '未完成', value: 'active' },
    { label: '已完成', value: 'completed' }
  ];

  return (
    <div className="filter-buttons">
      {filters.map((filter) => (
        <button
          key={filter.value}
          className={`filter-btn ${currentFilter === filter.value ? 'active' : ''}`}
          onClick={() => onFilterChange(filter.value)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}

export default FilterButtons;
