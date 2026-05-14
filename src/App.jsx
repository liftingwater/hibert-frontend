import React, { useState, useEffect } from 'react'
import './App.css'
import DocumentUpload from './components/DocumentUpload'
import QueryInterface from './components/QueryInterface'
import DocumentList from './components/DocumentList'

function App() {
  const [documents, setDocuments] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [apiStatus, setApiStatus] = useState('unknown')

  const API_BASE_URL = 'http://localhost:8000'

  // Check API health on mount
  useEffect(() => {
    checkApiHealth()
  }, [])

  const checkApiHealth = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/health`)
      if (response.ok) {
        setApiStatus('connected')
      } else {
        setApiStatus('error')
      }
    } catch (err) {
      setApiStatus('disconnected')
      console.error('API health check failed:', err)
    }
  }

  const fetchDocuments = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${API_BASE_URL}/documents`)
      if (!response.ok) throw new Error('Failed to fetch documents')
      const data = await response.json()
      setDocuments(data.documents || [])
      setError(null)
    } catch (err) {
      setError('Failed to load documents')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDocumentUpload = async (file) => {
    try {
      setLoading(true)
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch(`${API_BASE_URL}/upload`, {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) throw new Error('Upload failed')

      setError(null)
      // Refresh document list
      await fetchDocuments()
    } catch (err) {
      setError('Failed to upload document')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteDocument = async (filename) => {
    try {
      setLoading(true)
      const response = await fetch(`${API_BASE_URL}/documents/${filename}`, {
        method: 'DELETE',
      })

      if (!response.ok) throw new Error('Delete failed')

      setError(null)
      // Refresh document list
      await fetchDocuments()
    } catch (err) {
      setError('Failed to delete document')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleQuery = async (question) => {
    try {
      setLoading(true)
      const response = await fetch(`${API_BASE_URL}/query`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          question: question,
          num_results: 3,
        }),
      })

      if (!response.ok) throw new Error('Query failed')

      const result = await response.json()
      setError(null)
      return result
    } catch (err) {
      setError('Failed to process query')
      console.error(err)
      throw err
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>Hibert</h1>
          <p>Document Q&A with RAG + AI Agents</p>
          <div className={`api-status ${apiStatus}`}>
            API Status: <span>{apiStatus}</span>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          {error && (
            <div className="error-banner">
              <span>{error}</span>
              <button onClick={() => setError(null)}>×</button>
            </div>
          )}

          <div className="layout">
            <aside className="sidebar">
              <section className="section">
                <h2>Documents</h2>
                <DocumentUpload
                  onUpload={handleDocumentUpload}
                  loading={loading}
                />
                <DocumentList
                  documents={documents}
                  onDelete={handleDeleteDocument}
                  onRefresh={fetchDocuments}
                  loading={loading}
                />
              </section>
            </aside>

            <main className="main-content">
              <section className="section">
                <h2>Query</h2>
                <QueryInterface
                  onQuery={handleQuery}
                  loading={loading}
                />
              </section>
            </main>
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <p>Hibert v0.1.0 | RAG + Agent System</p>
      </footer>
    </div>
  )
}

export default App
