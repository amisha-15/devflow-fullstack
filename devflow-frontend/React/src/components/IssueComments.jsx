
import { useEffect, useState } from 'react'
import {
  getIssueComments,
  addIssueComment
} from '../services/commentService'

function IssueComments({ issueId }) {
  const [comments, setComments] = useState([])
  const [page, setPage] = useState(0)
  const [hasMore, setHasMore] = useState(false)
  const [loadingMore, setLoadingMore] = useState(false)
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

 async function loadComments() {
  try {
    setError('')
    setLoading(true)

    const data = await getIssueComments(issueId, 0, 10)

    setComments(data.content)
    setPage(0)
    setHasMore(data.number + 1 < data.totalPages)

  } catch (err) {
    setError(err.message)
  } finally {
    setLoading(false)
  }
 }

 async function loadMoreComments() {
  try {
    setLoadingMore(true)
    setError('')

    const nextPage = page + 1
    const data = await getIssueComments(issueId, nextPage, 10)

    setComments((previousComments) => [
      ...previousComments,
      ...data.content
    ])

    setPage(nextPage)
    setHasMore(nextPage + 1 < data.totalPages)

  } catch (err) {
    setError(err.message)
  } finally {
    setLoadingMore(false)
  }
}

  useEffect(() => {
    loadComments()
  }, [issueId])

  async function handleAddComment(e) {
    e.preventDefault()

    if (!content.trim()) {
      setError('Please enter a comment.')
      return
    }

    try {
      setSaving(true)
      setError('')

      await addIssueComment(issueId, content.trim())

      setContent('')
      await loadComments()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="issue-comments">
      <h3>Comments</h3>

      <form onSubmit={handleAddComment}>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write a comment..."
          rows="3"
        />

        <button type="submit" disabled={saving}>
          {saving ? 'Posting...' : 'Add Comment'}
        </button>
      </form>

      {error && <p className="comment-error">{error}</p>}

      {loading ? (
        <p>Loading comments...</p>
      ) : comments.length === 0 ? (
        <p>No comments yet.</p>
      ) : (
        <div className="comment-list">
          {comments.map((comment) => (
            <div className="comment-item" key={comment.id}>
              <strong>{comment.userName}</strong>
              <p>{comment.content}</p>
              <small>
                {new Date(comment.createdAt).toLocaleString()}
              </small>
            </div>
          ))}
        </div>
      )}

      {!loading && hasMore && (
  <button
    type="button"
    onClick={loadMoreComments}
    disabled={loadingMore}
    className="load-more-comments"
  >
    {loadingMore ? 'Loading...' : 'Load More Comments'}
  </button>
)}
    </div>
  )
}

export default IssueComments
