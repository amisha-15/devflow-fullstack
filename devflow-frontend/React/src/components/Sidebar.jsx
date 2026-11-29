
import { NavLink, useNavigate } from 'react-router-dom'

function Sidebar() {
  const navigate = useNavigate()

  // Get logged-in user details
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  // Logout function
  function handleLogout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')

    navigate('/login')
  }

  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <div className="logo-icon">D</div>
        <span>DevFlow</span>
      </div>

      <nav className="sidebar-nav">

        <p>WORKSPACE</p>

        <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <span>▦</span> Dashboard
        </NavLink>

        <NavLink to="/projects" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <span>◫</span> Projects
        </NavLink>

        <NavLink to="/issues" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <span>◈</span> Issues
        </NavLink>

        <NavLink to="/kanban" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <span>▤</span> Kanban Board
        </NavLink>

        <NavLink to="/sprints" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <span>◷</span> Sprints
        </NavLink>

        <p>GENERAL</p>

        <NavLink to="/settings" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <span>⚙</span> Settings
        </NavLink>

      </nav>

      <div className="sidebar-profile">
        <div className="profile-avatar">
          {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
        </div>

        <div className="profile-info">
          <h4>{user.name || 'User'}</h4>
          <p>{user.role || 'USER'}</p>
        </div>
      </div>

      <button className="sidebar-logout" onClick={handleLogout}>
        <span>↪</span> Logout
      </button>

    </aside>
  )
}

export default Sidebar
