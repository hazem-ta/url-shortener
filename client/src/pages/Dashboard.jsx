import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

export default function Dashboard() {
  const [url, setUrl] = useState('')
  const [urls, setUrls] = useState([])
  const [error, setError] = useState('')
  const [copiedId, setCopiedId] = useState(null)
  const { user, logout } = useAuth()

  const getToken = () => localStorage.getItem('token')

  const fetchUrls = async () => {
    const res = await fetch('/api/urls', {
      headers: { 'x-auth-token': getToken() }
    })
    const data = await res.json()
    setUrls(data)
  }

  useEffect(() => {
    fetchUrls()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const res = await fetch('/api/urls', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': getToken()
        },
        body: JSON.stringify({ originalUrl: url })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setUrl('')
      fetchUrls()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleDelete = async (id) => {
    try {
      await fetch(`/api/urls/${id}`, {
        method: 'DELETE',
        headers: { 'x-auth-token': getToken() }
      })
      fetchUrls()
    } catch (err) {
      setError(err.message)
    }
  }

  const copyToClipboard = (shortCode, id) => {
    const fullUrl = `${import.meta.env.VITE_API_URL}/${shortCode}`
    navigator.clipboard.writeText(fullUrl)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div className="dashboard">
      <header>
        <h1>URL Shortener</h1>
        <div className="user-info">
          <span>Welcome, {user.username}</span>
          <button onClick={logout} className="logout-btn">Logout</button>
        </div>
      </header>

      <main>
        <div className="shorten-form">
          <h2>Create Short URL</h2>
          {error && <div className="error">{error}</div>}
          <form onSubmit={handleSubmit}>
            <input
              type="url"
              placeholder="Enter your URL (e.g., https://example.com)"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
            />
            <button type="submit">Shorten</button>
          </form>
        </div>

        <div className="urls-list">
          <h2>Your URLs</h2>
          {urls.length === 0 ? (
            <p className="empty">No URLs yet. Create your first one above!</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Original</th>
                  <th>Short</th>
                  <th>Clicks</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {urls.map((u) => (
                  <tr key={u._id}>
                    <td className="original-url">{u.originalUrl}</td>
                    <td>
                      <a href={`${import.meta.env.VITE_API_URL}/${u.shortCode}`} target="_blank" rel="noopener noreferrer">
                        {`${import.meta.env.VITE_API_URL}/${u.shortCode}`}
                      </a>
                    </td>
                    <td>{u.clicks}</td>
                    <td className="actions">
                      <button onClick={() => copyToClipboard(u.shortCode, u._id)} className="copy-btn">
                        {copiedId === u._id ? 'Copied!' : 'Copy'}
                      </button>
                      <button onClick={() => handleDelete(u._id)} className="delete-btn">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  )
}
