
import { useState, useEffect } from 'react'
import { getAllProjects } from '../services/projectService'

function RecentProjects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadProjects() {
      try {
        const data = await getAllProjects()
        setProjects(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadProjects()
  }, [])

  return (
    <section className="recent-projects">

      <div className="section-header">
        <div>
          <h2>Recent Projects</h2>
          <p>Track your projects</p>
        </div>

        <button className="view-all-btn">View All</button>
      </div>

      <div className="projects-list">

        {loading && <p>Loading projects...</p>}

        {error && <p className="auth-error">{error}</p>}

        {!loading && !error && projects.length === 0 && (
          <p>No projects found.</p>
        )}

        {!loading && !error && projects.map((project) => (
          <div className="project-card" key={project.id}>

            <div className="project-info">
              <h3>{project.name}</h3>
              <p>{project.description}</p>
            </div>

          </div>
        ))}

      </div>

    </section>
  )
}

export default RecentProjects
