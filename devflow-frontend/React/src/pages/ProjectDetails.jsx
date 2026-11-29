
import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getAllProjects } from '../services/projectService'
import { getAllIssues } from '../services/issueService'

function ProjectDetails() {
  const { projectId } = useParams()
  const navigate = useNavigate()

  const [project, setProject] = useState(null)
  const [issues, setIssues] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadProjectDetails() {
      try {
        const [projectsData, issuesData] = await Promise.all([
          getAllProjects(),
          getAllIssues()
        ])

        const selectedProject = projectsData.find(
          (item) => item.id === Number(projectId)
        )

        if (!selectedProject) {
          setError('Project not found.')
          return
        }

        setProject(selectedProject)

        const projectIssues = issuesData.filter(
          (issue) => issue.project?.id === Number(projectId)
        )

        setIssues(projectIssues)

      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadProjectDetails()
  }, [projectId])

  if (loading) {
    return <p>Loading project details...</p>
  }

  if (error) {
    return (
      <section className="projects-page">
        <p className="auth-error">{error}</p>
        <button onClick={() => navigate('/projects')}>
          Back to Projects
        </button>
      </section>
    )
  }

  return (
    <section className="projects-page">

      <button
        className="edit-issue-btn"
        onClick={() => navigate('/projects')}
      >
        ← Back to Projects
      </button>

      <div className="projects-header">
        <div>
          <h1>{project.name}</h1>
          <p>{project.description || 'No description available.'}</p>
        </div>
      </div>

      <div className="project-details-stats">
        <div className="project-detail-card">
          <h3>{issues.length}</h3>
          <p>Total Issues</p>
        </div>

        <div className="project-detail-card">
          <h3>
            {issues.filter((issue) => issue.status === 'OPEN').length}
          </h3>
          <p>Open Issues</p>
        </div>

        <div className="project-detail-card">
          <h3>
            {issues.filter((issue) => issue.status === 'IN_PROGRESS').length}
          </h3>
          <p>In Progress</p>
        </div>

        <div className="project-detail-card">
          <h3>
            {issues.filter(
              (issue) =>
                issue.status === 'RESOLVED' ||
                issue.status === 'CLOSED'
            ).length}
          </h3>
          <p>Completed Issues</p>
        </div>
      </div>

      <div className="project-issues-section">
        <h2>Project Issues</h2>

        {issues.length === 0 ? (
          <p>No issues found for this project.</p>
        ) : (
          <div className="project-issues-list">
            {issues.map((issue) => (
              <div className="project-issue-card" key={issue.id}>
                <div>
                  <h3>#{issue.id} - {issue.title}</h3>
                  <p>{issue.description}</p>
                </div>

                <div className="project-issue-meta">
                  <span>{issue.status}</span>
                  <span>{issue.priority}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </section>
  )
}

export default ProjectDetails
