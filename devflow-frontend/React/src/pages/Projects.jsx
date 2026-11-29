
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getAllProjects } from '../services/projectService'

function Projects() {
  const navigate = useNavigate()

  const [search, setSearch] = useState('')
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

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <section className="projects-page">

      <div className="projects-header">
        <div>
          <h1>Projects</h1>
          <p>Manage and track all your projects in one place.</p>
        </div>

        <button className="create-project-btn">
          + Create Project
        </button>
      </div>

      <div className="projects-toolbar">
        <input
          type="text"
          placeholder="Search projects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <span>{filteredProjects.length} Projects</span>
      </div>

      {loading && <p>Loading projects...</p>}

      {error && <p className="auth-error">{error}</p>}

      {!loading && !error && (
        <div className="projects-grid">

          {filteredProjects.map((project) => (
            <div
              className="project-card"
              key={project.id}
              onClick={() => navigate(`/projects/${project.id}`)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  navigate(`/projects/${project.id}`)
                }
              }}
            >

              <div className="project-card-top">
                <div className="project-icon">P</div>
              </div>

              <h3>{project.name}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <button
                className="project-files-btn"
                onClick={(e) => {
                e.stopPropagation()
                navigate(`/projects/${project.id}/files`)
                }}
              >
                <span>📁</span> Project Files
              </button>

            </div>
          ))}

        </div>
      )}

      {!loading && !error && filteredProjects.length === 0 && (
        <p className="no-projects">No projects found.</p>
      )}

    </section>
  )
}

export default Projects
