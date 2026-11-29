
import { useState, useEffect } from 'react'

import Topbar from '../components/Topbar'
import StatsCards from '../components/StatsCards'
import RecentProjects from '../components/RecentProjects'
import IssueOverview from '../components/IssueOverview'
import KanbanPreview from '../components/KanbanPreview'
import RecentActivity from '../components/RecentActivity'
import SprintOverview from '../components/SprintOverview'

import { getDashboardOverview } from '../services/dashboardService'

function Dashboard() {
  const [overview, setOverview] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadDashboard() {
      try {
        const data = await getDashboardOverview()
        setOverview(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadDashboard()
  }, [])

  if (loading) {
    return <p>Loading dashboard...</p>
  }

  if (error) {
    return <p className="auth-error">{error}</p>
  }

  return (
    <>
      <Topbar />

      <StatsCards overview={overview} />

      <RecentProjects />
      <IssueOverview overview={overview} />
      <KanbanPreview />
      <RecentActivity />
      <SprintOverview />
    </>
  )
}

export default Dashboard
