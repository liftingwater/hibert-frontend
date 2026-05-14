import React, { useEffect } from 'react'
import './DocumentList.css'

function DocumentList({ documents, onDelete, onRefresh, loading }) {
  useEffect(() => {
    onRefresh()
  }, [])

  return (
    <div className="document-list">
      <div className="list-header">
        <h3>Uploaded Documents</h3>
        <button 
          onClick={onRefresh}
          disabled={loading}
          className="refresh-button"
        >
          ↻
        </button>
      </div>

      {documents.length === 0 ? (
        <p className="empty-message">No documents uploaded yet</p>
      ) : (
        <ul className="documents">
          {documents.map((doc) => (
            <li key={doc.filename} className="document-item">
              <div className="doc-info">
                <span className="doc-name">{doc.filename}</span>
                <span className="doc-status">{doc.status}</span>
              </div>
              <button
                onClick={() => onDelete(doc.filename)}
                disabled={loading}
                className="delete-button"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default DocumentList
