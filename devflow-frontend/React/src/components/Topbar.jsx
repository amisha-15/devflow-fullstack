
import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { getAllIssues } from '../services/issueService'
import { getAllProjects } from '../services/projectService'

function Topbar() {
  const navigate = useNavigate()
  const location = useLocation()

const pageInfo = {
  '/': {
    title: 'Dashboard',
    subtitle: "Welcome back! Here's what's happening with your projects."
  },
  '/projects': {
    title: 'Projects',
    subtitle: 'Manage and track all your projects.'
  },
  '/issues': {
    title: 'Issues',
    subtitle: 'Track, manage and resolve project issues.'
  },
  '/kanban': {
    title: 'Kanban Board',
    subtitle: 'Visualize and manage your workflow.'
  },
  '/sprints': {
    title: 'Sprints',
    subtitle: 'Plan and track your development sprints.'
  },
  '/settings': {
    title: 'Settings',
    subtitle: 'Manage your account and preferences.'
  }
}

const currentPage = location.pathname.startsWith('/projects/')
  ? {
      title: 'Project Details',
      subtitle: 'View project information and track its issues.'
    }
  : pageInfo[location.pathname] || {
      title: 'DevFlow',
      subtitle: 'Manage your development workflow.'
    }
  const [search, setSearch] = useState('')
  const [issues, setIssues] = useState([])
  const [projects, setProjects] = useState([])
  const [showResults, setShowResults] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfile, setShowProfile] = useState(false)

  const user = JSON.parse(localStorage.getItem('user') || '{}')

  useEffect(() => {
    async function loadSearchData() {
      try {
        setLoading(true)

        const [issuesData, projectsData] = await Promise.all([
          getAllIssues(),
          getAllProjects()
        ])

        setIssues(issuesData)
        setProjects(projectsData)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadSearchData()
  }, [])

  const filteredIssues = issues.filter((issue) =>
    issue.title?.toLowerCase().includes(search.toLowerCase())
  )

  const filteredProjects = projects.filter((project) =>
    project.name?.toLowerCase().includes(search.toLowerCase())
  )

  function openProject(projectId) {
    navigate(`/projects/${projectId}`)
    setSearch('')
    setShowResults(false)
  }

  function openIssue() {
    navigate('/issues')
    setSearch('')
    setShowResults(false)
  }

  function handleLogout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <header className="topbar">

      <div className="topbar-title">
        <h2>{currentPage.title}</h2>
        <p>{currentPage.subtitle}</p>
      </div>

      <div className="topbar-actions">

        {/* Global Search */}
        <div className="global-search">
          <input
            type="text"
            placeholder="Search anything..."
            className="search-input"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setShowResults(true)
              setError('')
            }}
            onFocus={() => setShowResults(true)}
          />

          {showResults && search.trim() !== '' && (
            <div className="search-results">

              {loading && <p>Loading...</p>}

              {error && <p>{error}</p>}

              {!loading && !error && (
                <>
                  {filteredProjects.map((project) => (
                    <button
                      key={`project-${project.id}`}
                      onClick={() => openProject(project.id)}
                    >
                      <strong>Project</strong>
                      <span>{project.name}</span>
                    </button>
                  ))}

                  {filteredIssues.map((issue) => (
                    <button
                      key={`issue-${issue.id}`}
                      onClick={openIssue}
                    >
                      <strong>Issue #{issue.id}</strong>
                      <span>{issue.title}</span>
                    </button>
                  ))}

                  {filteredProjects.length === 0 &&
                    filteredIssues.length === 0 && (
                      <p>No results found.</p>
                    )}
                </>
              )}

            </div>
          )}
        </div>

        {/* Notification Button */}
        <div className="topbar-dropdown">
          <button
            className="notification-btn"
            onClick={() => {
              setShowNotifications(!showNotifications)
              setShowProfile(false)
            }}
            aria-label="Notifications"
          >
            ♧
          </button>

          {showNotifications && (
            <div className="topbar-dropdown-menu notification-menu">
              <h4>Notifications</h4>
              <p>No notifications available yet.</p>
            </div>
          )}
        </div>

        {/* Profile Button */}
        <div className="topbar-dropdown">
          <button
            className="topbar-avatar"
            onClick={() => {
              setShowProfile(!showProfile)
              setShowNotifications(false)
            }}
            aria-label="Open profile menu"
          >
            {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </button>

          {showProfile && (
            <div className="topbar-dropdown-menu profile-menu">
              <div className="profile-menu-info">
                <h4>{user.name || 'User'}</h4>
                <p>{user.email || 'No email available'}</p>
                <span>{user.role || 'USER'}</span>
              </div>

              <button
                className="profile-logout-btn"
                onClick={handleLogout}
              >
                ↪ Logout
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  )
}

export default Topbar
