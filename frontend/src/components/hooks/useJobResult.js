import { useState, useEffect } from 'react'

// Polls a given URL (string or a function that accepts jobId) until it returns a finished result.
// options: { intervalMs }
export default function useJobResult(getUrl, jobId, options = {}) {
  const { intervalMs = 1500 } = options
  const [result, setResult] = useState(null)
  const [status, setStatus] = useState(jobId ? 'polling' : 'idle')
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!jobId) return
    let cancelled = false
    setStatus('polling')

    async function poll() {
      try {
        const url = typeof getUrl === 'function' ? getUrl(jobId) : `${getUrl}?jobId=${encodeURIComponent(jobId)}`
        const res = await fetch(url)
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data = await res.json()
        if (cancelled) return
        // assume backend returns an object with { status, finished, result }
        if (data.finished || data.status === 'done' || data.transcript || data.summary || data.keyPoints) {
          setResult(data)
          setStatus('done')
        } else {
          // still processing: schedule next poll
          setTimeout(poll, intervalMs)
        }
      } catch (err) {
        if (cancelled) return
        setError(err)
        setStatus('error')
      }
    }

    poll()
    return () => { cancelled = true }
  }, [getUrl, jobId, intervalMs])

  return { result, status, error }
}
