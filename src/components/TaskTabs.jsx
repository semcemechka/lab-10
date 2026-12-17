const tabs = ['Все', 'Сегодня', 'В процессе', 'Завершенные', 'Просроченные']

export default function TaskTabs({ activeTab, onTabChange, counts }) {
  return <div className="tabs">
    {tabs.map(tab => <button key={tab} onClick={() => onTabChange(tab)} className={`tab ${activeTab === tab ? 'selected' : ''}`}>
      {tab}<span className="tab-count">{counts[tab] ?? 0}</span>
    </button>)}
  </div>
}
