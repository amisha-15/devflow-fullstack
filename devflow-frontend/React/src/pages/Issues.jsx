import { useState, useEffect } from 'react'
import {
  getAllIssues,
  createIssue,
  updateIssue,
  deleteIssue,
  unassignIssue
} from '../services/issueService'
import { getAllProjects } from '../services/projectService'
import { getAllUsers } from '../services/userService'
import IssueComments from '../components/IssueComments'
import {
  getAttachments,
  uploadAttachment,
  downloadAttachment,
  deleteAttachment
} from '../services/attachmentService'

function Issues() {
  const [users, setUsers] = useState([])
  const [selectedCommentIssue, setSelectedCommentIssue] = useState(null)
  const [selectedAttachmentIssue, setSelectedAttachmentIssue] = useState(null)
  const [attachments, setAttachments] = useState([])
  const [selectedFile, setSelectedFile] = useState(null)
  const [attachmentLoading, setAttachmentLoading] = useState(false)
  const [attachmentError, setAttachmentError] = useState('')
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')

  const [issues, setIssues] = useState([])
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [formError, setFormError] = useState('')
  const [success, setSuccess] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)
  const [editingIssue, setEditingIssue] = useState(null)
  const [editFormData, setEditFormData] = useState({
  title: '',
  description: '',
  priority: 'MEDIUM',
  status: 'OPEN',
  dueDate: '',
  projectId: ''
})

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'MEDIUM',
    projectId: ''
  })

  useEffect(() => {
  async function loadData() {
    try {
      const [issueData, projectData, userData] = await Promise.all([
        getAllIssues(),
        getAllProjects(),
        getAllUsers()
      ])

      setIssues(issueData)
      setProjects(projectData)
      setUsers(userData)

    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  loadData()
}, [])

  function handleChange(e) {
    const { name, value } = e.target

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }))
  }

  function handleEditClick(issue) {
   setEditingIssue(issue)

    setEditFormData({
      title: issue.title || '',
      description: issue.description || '',
      priority: issue.priority || 'MEDIUM',
      status: issue.status || 'OPEN',
      dueDate: issue.dueDate || '',
      projectId: issue.project?.id || ''
    })

   setFormError('')
   setSuccess('')
  }
  function handleEditChange(e) {
  const { name, value } = e.target

  setEditFormData((previous) => ({
    ...previous,
    [name]: value
  }))

}

async function handleAssignIssue(issue, userId) {
  try {
    setFormError('')
    setSuccess('')

    const assignmentData = {
      title: issue.title,
      description: issue.description,
      status: issue.status,
      priority: issue.priority,
      dueDate: issue.dueDate || null,
      project: issue.project
        ? { id: issue.project.id }
        : null,
      assignee: {
        id: Number(userId)
      }
    }

    await updateIssue(issue.id, assignmentData)

    const updatedIssues = await getAllIssues()
    setIssues(updatedIssues)

    setSuccess('Issue assigned successfully!')
  } catch (err) {
    setFormError(err.message)
  }
}

async function handleUnassignIssue(issue) {
  try {
    setFormError('')
    setSuccess('')

    await unassignIssue(issue.id)

    const updatedIssues = await getAllIssues()
    setIssues(updatedIssues)

    setSuccess('Developer unassigned successfully!')
  } catch (err) {
    setFormError(err.message)
  }
}

async function handleDeleteIssue(id) {
  const confirmed = window.confirm(
    'Are you sure you want to delete this issue?'
  )

  if (!confirmed) return

  try {
    setFormError('')
    setSuccess('')

    await deleteIssue(id)

    const updatedIssues = await getAllIssues()
    setIssues(updatedIssues)

    setSuccess('Issue deleted successfully!')
  } catch (err) {
    setFormError(err.message)
  }
}

async function handleUpdateIssue(e) {
  e.preventDefault()

  setFormError('')
  setSuccess('')

  try {
    setSaving(true)

    const updatedIssueData = {
      title: editFormData.title,
      description: editFormData.description,
      priority: editFormData.priority,
      status: editFormData.status,
      dueDate: editFormData.dueDate || null,
      project: {
        id: Number(editFormData.projectId)
      }
    }

    await updateIssue(editingIssue.id, updatedIssueData)

    const updatedIssues = await getAllIssues()
    setIssues(updatedIssues)

    setEditingIssue(null)
    setSuccess('Issue updated successfully!')
  } catch (err) {
    setFormError(err.message)
  } finally {
    setSaving(false)
  }
}

  async function handleCreateIssue(e) {
    e.preventDefault()
    setFormError('')
    setSuccess('')

    try {
      setSaving(true)

     const newIssue = {
        title: formData.title,
        description: formData.description,
        priority: formData.priority,
        project: {
        id: Number(formData.projectId)
        }
      }

      console.log('Issue data being sent:', newIssue)

      await createIssue(newIssue)

      const updatedIssues = await getAllIssues()
      setIssues(updatedIssues)

      setFormData({
        title: '',
        description: '',
        priority: 'MEDIUM',
        projectId: ''
      })

      setShowForm(false)
      setSuccess('Issue created successfully!')
    } catch (err) {
      setFormError(err.message)
      } finally {
      setSaving(false)
       }
  }

  const filteredIssues = issues.filter((issue) => {
    const matchesSearch =
      issue.title.toLowerCase().includes(search.toLowerCase())

    const matchesStatus =
      statusFilter === 'ALL' || issue.status === statusFilter

    return matchesSearch && matchesStatus
  })
    // Load attachments for a selected issue

    const loadAttachments = async (issueId) => {
    try {
    setAttachmentLoading(true)
    setAttachmentError('')

    const data = await getAttachments(issueId)

    console.log('Attachments API response:', data)

    if (Array.isArray(data)) {
      setAttachments(data)
    } else if (Array.isArray(data.content)) {
      setAttachments(data.content)
    } else {
      setAttachments([])
    }

  } catch (error) {
    setAttachmentError(error.message)
    setAttachments([])
  } finally {
    setAttachmentLoading(false)
  }
}


// Open attachments for an issue
const handleOpenAttachments = (issueId) => {
  setSelectedAttachmentIssue(issueId)
  setSelectedFile(null)
  setAttachments([])
  loadAttachments(issueId)
}

// Upload selected file
const handleUploadAttachment = async () => {
  if (!selectedFile) {
    setAttachmentError('Please select a file first')
    return
  }

  try {
    setAttachmentLoading(true)
    setAttachmentError('')

    await uploadAttachment(selectedAttachmentIssue, selectedFile)

    setSelectedFile(null)
    await loadAttachments(selectedAttachmentIssue)
  } catch (error) {
    setAttachmentError(error.message)
  } finally {
    setAttachmentLoading(false)
  }
}

// Download an attachment
const handleDownloadAttachment = async (attachmentId, fileName) => {
  try {
    const blob = await downloadAttachment(
      selectedAttachmentIssue,
      attachmentId
    )

    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = fileName
    document.body.appendChild(link)
    link.click()

    link.remove()
    window.URL.revokeObjectURL(url)
  } catch (error) {
    setAttachmentError(error.message)
  }
}

// Delete an attachment
const handleDeleteAttachment = async (attachmentId) => {
  if (!window.confirm('Are you sure you want to delete this attachment?')) {
    return
  }

  try {
    setAttachmentLoading(true)
    setAttachmentError('')

    await deleteAttachment(selectedAttachmentIssue, attachmentId)

    await loadAttachments(selectedAttachmentIssue)
  } catch (error) {
    setAttachmentError(error.message)
  } finally {
    setAttachmentLoading(false)
  }
}
  return (

    <section className="issues-page">

      <div className="issues-header">
        <div>
          <h1>Issues</h1>
          <p>Track, assign and manage project issues.</p>
        </div>

        <button
          className="create-issue-btn"
          onClick={() => {
            setShowForm(!showForm)
            setFormError('')
            setSuccess('')
          }}
        >
          {showForm ? 'Cancel' : '+ Create Issue'}
        </button>
      </div>

      {success && <p className="settings-active">{success}</p>}
      
      {editingIssue && (
  <div className="settings-card">
    <h3>Edit Issue #{editingIssue.id}</h3>
    <p>Update the issue details below.</p>

    <form
      className="settings-form"
      onSubmit={handleUpdateIssue}
    >
      <label>Issue Title</label>
      <input
        type="text"
        name="title"
        value={editFormData.title}
        onChange={handleEditChange}
        required
      />

      <label>Description</label>
      <textarea
        name="description"
        value={editFormData.description}
        onChange={handleEditChange}
        required
      />

      <label>Priority</label>
      <select
        name="priority"
        value={editFormData.priority}
        onChange={handleEditChange}
      >
        <option value="LOW">Low</option>
        <option value="MEDIUM">Medium</option>
        <option value="HIGH">High</option>
        <option value="CRITICAL">Critical</option>
      </select>

      <label>Status</label>
      <select
        name="status"
        value={editFormData.status}
        onChange={handleEditChange}
      >
        <option value="OPEN">Open</option>
        <option value="IN_PROGRESS">In Progress</option>
        <option value="RESOLVED">Resolved</option>
        <option value="CLOSED">Closed</option>
      </select>

      <label>Due Date</label>
      <input
        type="date"
        name="dueDate"
        value={editFormData.dueDate}
        onChange={handleEditChange}
      />

      <label>Project</label>
      <select
        name="projectId"
        value={editFormData.projectId}
        onChange={handleEditChange}
        required
      >
        <option value="">Select a project</option>

        {projects.map((project) => (
          <option key={project.id} value={project.id}>
            {project.name}
          </option>
        ))}
      </select>

      {formError && (
        <p className="auth-error">{formError}</p>
      )}

      <button
        type="submit"
        className="settings-save-btn"
        disabled={saving}
      >
        {saving ? 'Updating...' : 'Save Changes'}
      </button>

      <button
        type="button"
        className="edit-issue-btn"
        onClick={() => setEditingIssue(null)}
      >
        Cancel
      </button>
    </form>
  </div>
)}
      {showForm && (
        <div className="settings-card">
          <h3>Create New Issue</h3>
          <p>Enter the issue details below.</p>

          <form className="settings-form" onSubmit={handleCreateIssue}>

            <label>Issue Title</label>
            <input
              type="text"
              name="title"
              placeholder="Enter issue title"
              value={formData.title}
              onChange={handleChange}
              required
            />

            <label>Description</label>
            <textarea
              name="description"
              placeholder="Describe the issue"
              value={formData.description}
              onChange={handleChange}
              required
            />

            <label>Priority</label>
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              required
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
              <option value="CRITICAL">Critical</option>
            </select>

            <label>Project</label>
            <select
              name="projectId"
              value={formData.projectId}
              onChange={handleChange}
              required
            >
              <option value="">Select a project</option>

              {projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>

            {formError && (
              <p className="auth-error">{formError}</p>
            )}

            <button
              type="submit"
              className="settings-save-btn"
              disabled={saving}
            >
              {saving ? 'Creating...' : 'Create Issue'}
            </button>

          </form>
        </div>
      )}

      <div className="issues-toolbar">
        <input
          type="text"
          placeholder="Search issues..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="ALL">All Status</option>
          <option value="OPEN">Open</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="RESOLVED">Resolved</option>
          <option value="CLOSED">Closed</option>
        </select>
      </div>

      <div className="issues-table-wrapper">

        {loading && <p>Loading issues...</p>}

        {error && <p className="auth-error">{error}</p>}

        {!loading && !error && (
          <>
            <table className="issues-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Issue</th>
                  <th>Project</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Assignee</th>
                  <th>Action</th>  
                </tr>
              </thead>

              <tbody>
                {filteredIssues.map((issue) => (
                  <tr key={issue.id}>
                    <td>#{issue.id}</td>
                    <td className="issue-title">
                      {issue.title}
                    </td>
                    <td>{issue.project?.name || 'Not assigned'}</td>

                    <td>
                      <span className={`priority ${(issue.priority || 'LOW').toLowerCase()}`}>
                        {issue.priority || 'Not set'}
                      </span>
                    </td>

                    <td>
                      <span className={`issue-status ${(issue.status || '').toLowerCase()}`}>
                        {issue.status?.replace('_', ' ') || 'Not set'}
                      </span>
                    </td>

                    <td>
                      <select
                        value={issue.assignee?.id || ''}
                        onChange={(e) => {
                        if (e.target.value === 'UNASSIGN') {
                          handleUnassignIssue(issue)
                        } else if (e.target.value) {
                          handleAssignIssue(issue, e.target.value)
                        }
                        }}
                      >
                       <option value="">Unassigned</option>

                       <option value="UNASSIGN">Unassign Developer</option>

                       {users
                        .filter((teamMember) => teamMember.role === 'DEVELOPER')
                        .map((teamMember) => (
                        <option key={teamMember.id} value={teamMember.id}>
                          {teamMember.name}
                        </option>
                        ))}
                     </select>
                    </td>
                  
                  
                    <td>
                      <button
                        className="edit-issue-btn"
                        onClick={() => handleEditClick(issue)}
                      >
                        Edit
                      </button>

                      <button
                        className="edit-issue-btn"
                        onClick={() =>
                          setSelectedCommentIssue(
                           selectedCommentIssue === issue.id ? null : issue.id
                          )
                        }
                      >
                        {selectedCommentIssue === issue.id ? 'Hide Comments' : 'Comments'}
                      </button>

                      <button
                         className="edit-issue-btn"
                        onClick={() => handleOpenAttachments(issue.id)}
                      >
                        Attachments
                      </button>

                      {(user.role === 'ADMIN' || user.role === 'MANAGER') && (
                        <button
                          className="delete-issue-btn"
                          onClick={() => handleDeleteIssue(issue.id)}
                        >
                          Delete
                        </button>
                      )}
                   </td>

                   
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredIssues.length === 0 && (
              <p className="no-issues">No issues found.</p>
)}
          </>
        )}

      </div>

      {selectedCommentIssue !== null && (
  <div className="comments-modal-overlay">
    <div className="comments-modal">
      <button
        type="button"
        className="comments-modal-close"
        onClick={() => setSelectedCommentIssue(null)}
      >
        ×
      </button>

      <IssueComments issueId={selectedCommentIssue} />
    </div>
  </div>
)}

{selectedAttachmentIssue !== null && (
  <div className="comments-modal-overlay">
    <div className="comments-modal">
      <button
        type="button"
        className="comments-modal-close"
        onClick={() => {
          setSelectedAttachmentIssue(null)
          setAttachments([])
          setSelectedFile(null)
          setAttachmentError('')
        }}
      >
        ×
      </button>

      <h2>Issue #{selectedAttachmentIssue} Attachments</h2>
      <p>Upload and manage files for this issue.</p>

      {attachmentError && (
        <p className="auth-error">{attachmentError}</p>
      )}

      <div className="attachment-upload">
        <input
          type="file"
          onChange={(e) => {
            setSelectedFile(e.target.files[0] || null)
            setAttachmentError('')
          }}
        />

        <button
          type="button"
          className="settings-save-btn"
          onClick={handleUploadAttachment}
          disabled={!selectedFile || attachmentLoading}
        >
          {attachmentLoading ? 'Please wait...' : 'Upload File'}
        </button>
      </div>

      <h3>Uploaded Files</h3>

      {attachmentLoading && <p>Loading...</p>}

      {!attachmentLoading && attachments.length === 0 && (
        <p>No attachments uploaded yet.</p>
      )}

      {attachments.map((file) => (
        <div className="attachment-item" key={file.id}>
          <div>
            <strong>{file.fileName}</strong>
            <p>
              {file.fileSize
                ? `${(file.fileSize / 1024).toFixed(2)} KB`
                : ''}
            </p>
          </div>

          <button
            type="button"
            className="edit-issue-btn"
            onClick={() =>
              handleDownloadAttachment(file.id, file.fileName)
            }
          >
            Download
          </button>

          <button
            type="button"
            className="delete-issue-btn"
            onClick={() => handleDeleteAttachment(file.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  </div>
)}


    </section>
  )
}

export default Issues
