import { useState, useCallback } from 'react'
import endpoints from './endpoints'

// useUpload: uploads a File via multipart/form-data to the configured endpoint.
// Returns: { upload, progress, status, error, jobId }
export default function useUpload() {
  const [progress, setProgress] = useState(0)
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState(null)
  const [jobId, setJobId] = useState(null)

  const upload = useCallback((file, fields = {}) => {
    setProgress(0)
    setStatus('uploading')
    setError(null)
    setJobId(null)

    const form = new FormData()
    form.append('file', file)
    Object.keys(fields || {}).forEach(k => form.append(k, fields[k]))

    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest()
      xhr.open('POST', endpoints.upload, true)
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) setProgress(Math.round((e.loaded / e.total) * 100))
      }
      xhr.onload = () => {
        try {
          const res = JSON.parse(xhr.responseText || '{}')
          setStatus(xhr.status >= 200 && xhr.status < 300 ? 'done' : 'error')
          if (res.jobId) setJobId(res.jobId)
          resolve(res)
        } catch (err) {
          setStatus('error')
          setError(err)
          reject(err)
        }
      }
      xhr.onerror = (err) => { setStatus('error'); setError(err); reject(err) }
      xhr.send(form)
    })
  }, [])

  return { upload, progress, status, error, jobId }
}
