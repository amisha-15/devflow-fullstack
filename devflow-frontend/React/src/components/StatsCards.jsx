
function StatsCards({ overview }) {
  const status = overview?.statusSummary || {}

  const stats = [
    {
      title: 'Total Issues',
      value: status.totalIssues ?? 0,
      change: 'All issues',
      icon: '◈'
    },
    {
      title: 'In Progress',
      value: status.inProgressIssues ?? 0,
      change: 'Currently active',
      icon: '◷'
    },
    {
      title: 'Open Issues',
      value: status.openIssues ?? 0,
      change: 'Awaiting work',
      icon: '◫'
    },
    {
      title: 'Completed',
      value: (status.resolvedIssues ?? 0) + (status.closedIssues ?? 0),
      change: 'Resolved and closed',
      icon: '✓'
    }
  ]

  return (
    <div className="stats-grid">
      {stats.map((stat) => (
        <div className="stat-card" key={stat.title}>
          <div className="stat-top">
            <p>{stat.title}</p>
            <span>{stat.icon}</span>
          </div>

          <h2>{stat.value}</h2>
          <p className="stat-change">{stat.change}</p>
        </div>
      ))}
    </div>
  )
}

export default StatsCards
