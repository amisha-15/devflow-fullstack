
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

import {
  getProjectFiles,
  uploadProjectFile,
  downloadProjectFile,
  deleteProjectFile
} from '../services/projectFileService'

function ProjectFiles() {
  const { projectId } = useParams()
  const navigate = useNavigate()

  const [files, setFiles] = useState([])
  const [selectedFile, setSelectedFile] = useState(null)

  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [deletingFileId, setDeletingFileId] = useState(null)

  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  // Load project files
  async function loadFiles() {
    try {
      setError('')

      const data = await getProjectFiles(projectId)
      setFiles(data)

    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadFiles()
  }, [projectId])

  // Upload project file
  async function handleUpload() {
    if (!selectedFile) {
      setError('Please select a file first.')
      return
    }

    try {
      setUploading(true)
      setError('')
      setMessage('')

      await uploadProjectFile(projectId, selectedFile)

      setMessage('File uploaded successfully!')
      setSelectedFile(null)

      await loadFiles()

    } catch (err) {
      setError(err.message)
    } finally {
      setUploading(false)
    }
  }

  // Download project file
  async function handleDownload(file) {
    try {
      setError('')

      const blob = await downloadProjectFile(projectId, file.id)

      const url = window.URL.createObjectURL(blob)

      const link = document.createElement('a')
      link.href = url
      link.download = file.fileName

      document.body.appendChild(link)
      link.click()

      link.remove()
      window.URL.revokeObjectURL(url)

    } catch (err) {
      setError(err.message)
    }
  }

  // Delete project file
  async function handleDelete(file) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${file.fileName}"?`
    )

    if (!confirmed) {
      return
    }

    try {
      setDeletingFileId(file.id)
      setError('')
      setMessage('')

      await deleteProjectFile(projectId, file.id)

      setMessage('File deleted successfully!')

      await loadFiles()

    } catch (err) {
      setError(err.message)
    } finally {
      setDeletingFileId(null)
    }
  }

  return (
    <section className="project-files-page">

      <div className="project-files-header">
        <div>
          <h1>Project Files</h1>
          <p>Upload and manage files for this project.</p>
        </div>

        <button onClick={() => navigate('/projects')}>
          Back to Projects
        </button>
      </div>

      {/* Upload section */}
      <div className="project-file-upload">

        <h2>Upload New File</h2>

        <input
          type="file"
          onChange={(e) => {
            setSelectedFile(e.target.files[0] || null)
            setError('')
            setMessage('')
          }}
        />

        <button
          onClick={handleUpload}
          disabled={!selectedFile || uploading}
        >
          {uploading ? 'Uploading...' : 'Upload File'}
        </button>

      </div>

      {error && <p className="auth-error">{error}</p>}

      {message && <p>{message}</p>}

      {/* Project files list */}
      <div className="project-files-list">

        <h2>Uploaded Files ({files.length})</h2>

        {loading && <p>Loading files...</p>}

        {!loading && files.length === 0 && (
          <p>No files uploaded yet.</p>
        )}

        {!loading && files.map((file) => (

          <div className="project-file-card" key={file.id}>

            <div>
              <h3>{file.fileName}</h3>

              <p>
                Size: {(file.fileSize / 1024).toFixed(2)} KB
              </p>

              <p>
                Uploaded: {new Date(file.uploadedAt).toLocaleString()}
              </p>
            </div>

            <div className="project-file-actions">

              <button
                onClick={() => handleDownload(file)}
              >
                Download
              </button>

              <button
                onClick={() => handleDelete(file)}
                disabled={deletingFileId === file.id}
              >
                {deletingFileId === file.id
                  ? 'Deleting...'
                  : 'Delete'}
              </button>

            </div>

          </div>

        ))}

      </div>

    </section>
  )
}

export default ProjectFiles
