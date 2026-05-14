import React, { useState } from 'react'
import './QueryInterface.css'

function QueryInterface({ onQuery, loading }) {
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!question.trim()) return

    // Add user message to chat
    const userMessage = { type: 'user', content: question }
    setMessages(prev => [...prev, userMessage])

    setIsLoading(true)
    try {
      const result = await onQuery(question)
      
      // Add assistant message to chat
      const assistantMessage = {
        type: 'assistant',
        content: result.answer,
        sources: result.sources,
        confidence: result.confidence
      }
      setMessages(prev => [...prev, assistantMessage])
    } catch (err) {
      const errorMessage = {
        type: 'error',
        content: 'Failed to process query'
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
      setQuestion('')
    }
  }

  const clearMessages = () => {
    setMessages([])
  }

  return (
    <div className="query-interface">
      <div className="chat-container">
        {messages.length === 0 ? (
          <div className="empty-state">
            <p>Ask a question about your documents</p>
            <p className="hint">Upload documents and then ask questions to get started</p>
          </div>
        ) : (
          <div className="messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`message message-${msg.type}`}>
                <div className="message-content">
                  {msg.content}
                  {msg.sources && msg.sources.length > 0 && (
                    <div className="sources">
                      <strong>Sources:</strong>
                      <ul>
                        {msg.sources.map((source, i) => (
                          <li key={i}>{source}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {msg.confidence !== undefined && (
                    <div className="confidence">
                      Confidence: {(msg.confidence * 100).toFixed(0)}%
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {messages.length > 0 && (
        <button onClick={clearMessages} className="clear-button">
          Clear Chat
        </button>
      )}

      <form onSubmit={handleSubmit} className="query-form">
        <div className="input-group">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask a question about your documents..."
            disabled={isLoading || loading}
            className="query-input"
          />
          <button
            type="submit"
            disabled={isLoading || loading || !question.trim()}
            className="submit-button"
          >
            {isLoading ? 'Processing...' : 'Send'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default QueryInterface
