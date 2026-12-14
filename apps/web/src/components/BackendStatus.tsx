import { useEffect, useState } from 'react'

export default function BackendStatus() {
  const [status, setStatus] = useState('Checking backend...')

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/health')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Backend request failed')
        }
        return response.json()
      })
      .then((data) => {
        setStatus(
          data.status === 'healthy'
            ? 'Backend connected'
            : 'Backend unavailable'
        )
      })
      .catch(() => {
        setStatus('Backend disconnected')
      })
  }, [])

  return <span>{status}</span>
}