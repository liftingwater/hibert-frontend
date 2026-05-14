import React, { useRef } from 'react'
import './DocumentUpload.css'

function DocumentUpload({ onUpload, loading }) {
  const fileInputRef = useRef(null)

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0]
    if (file) {
      await onUpload(file)
      // Reset the input
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  return (
    <div className="document-upload">
      <button 
        onClick={handleClick}
        disabled={loading}
        className="upload-button"
      >
        {loading ? 'Uploading...' : '+ Upload Document'}
      </button>
      <input
        ref={fileInputRef}
        type="file"
        onChange={handleFileChange}
        accept=".pdf,.txt,.md,.docx"
        hidden
      />
      <p className="upload-hint">
        Supported formats: PDF, TXT, MD, DOCX
      </p>
    </div>
  )
}

export default DocumentUpload
