import React, { useState, useEffect, useRef } from 'react'
import useUpload from './hooks/useUpload'
import useTranscript from './hooks/useTranscript'
import useSummary from './hooks/useSummary'
import useKeypoints from './hooks/useKeypoints'

export default function LowerPanel({ view, fileText, onFileLoad, onChangeView }) {
  const [isPopped, setIsPopped] = useState(false)
  const [isModal, setIsModal] = useState(false)
  const [uploadedText, setUploadedText] = useState(fileText)
  const [hasScroll, setHasScroll] = useState(false)
  const [isUploaded, setIsUploaded] = useState(false) 
  const [filename, setFileName] = useState(null)
  // hold the file contents and name until the user confirms the upload
  const [pendingText, setPendingText] = useState(null)
  const [pendingFilename, setPendingFilename] = useState(null)
  const [pendingFile, setPendingFile] = useState(null)
  const [jobId, setJobId] = useState(null)
  const [transcriptText, setTranscriptText] = useState(null)
  const [summaryText, setSummaryText] = useState(null)
  const [keypointsText, setKeypointsText] = useState(null)
  const { result: transcriptResult, status: transcriptStatus } = useTranscript(jobId)
  const { result: summaryResult, status: summaryStatus } = useSummary(jobId)
  const { result: keypointsResult, status: keypointsStatus } = useKeypoints(jobId)
  const fileInputRef = useRef(null)
  const contentRef = useRef(null)
  useEffect(() => setUploadedText(fileText), [fileText])

  // detect if content is scrollable
  useEffect(() => {
    const el = contentRef.current
    if (!el) return
    const check = () => setHasScroll(el.scrollHeight > el.clientHeight)
    check()
    // also update on resize
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [fileText, view, uploadedText])

  useEffect(() => {
    // when view switches to upload, pop the panel
    if (view === 'upload') {
      setIsPopped(true)
      // focus file input shortly after animation
      setTimeout(() => fileInputRef.current && fileInputRef.current.focus(), 320)
    } else {
      setIsPopped(false)
    }
  }, [view])

  function handleFile(e) {
    const f = e.target.files && e.target.files[0]
    if (!f) return
    // keep the raw File in pendingFile; upload will send binary
    setIsUploaded(true)
    setFileName(f.name)
    setPendingFile(f)
    setPendingFilename(f.name)
    setPendingText(null)
  }

  // content for non-upload views. Upload view is handled by the centered overlay
  const content = (() => {
    if (view === 'transcript') return transcriptText || uploadedText || demoText('Transcript')
    if (view === 'summary') return summaryText || (uploadedText ? summarize(uploadedText) : demoText('Summary'))
    if (view === 'keypoints') return keypointsText || (uploadedText ? keypoints(uploadedText) : demoText('Key-points'))
    // when upload is active we intentionally return empty string so the content area is cleared
    return ''
  })()

  // upload confirm/cancel handlers (keeps JSX simpler)
  const { upload, progress: uploadProgress, status: uploadStatus } = useUpload()

  function confirmUpload() {
    if (!pendingFile) {
      setIsUploaded(false)
      setPendingFilename(null)
      return
    }
    // switch the main view to transcript immediately so user sees the loading state
    if (onChangeView) onChangeView('transcript')

    upload(pendingFile).then(res => {
      const jid = res.jobId || res.job || res.id || (res.data && res.data.jobId)
      if (jid) setJobId(jid)
      // clear pending UI
      setPendingFile(null)
      setPendingFilename(null)
      setIsUploaded(false)
    }).catch(err => {
      console.error('upload failed', err)
      setIsUploaded(false)
      setPendingFile(null)
      setPendingFilename(null)
    })
  }

  // when polling hooks return results, map them into the local display states
  useEffect(() => {
    if (!transcriptResult) return
    // try common fields
    const t = transcriptResult.transcript || transcriptResult.text || transcriptResult.data || transcriptResult.result || null
    if (t) setTranscriptText(typeof t === 'string' ? t : JSON.stringify(t, null, 2))
  }, [transcriptResult])

  useEffect(() => {
    if (!summaryResult) return
    const s = summaryResult.summary || summaryResult.text || summaryResult.data || summaryResult.result || null
    if (s) setSummaryText(typeof s === 'string' ? s : JSON.stringify(s, null, 2))
  }, [summaryResult])

  useEffect(() => {
    if (!keypointsResult) return
    const k = keypointsResult.keyPoints || keypointsResult.keypoints || keypointsResult.items || keypointsResult.data || null
    if (k) {
      // normalize array or string
      if (Array.isArray(k)) setKeypointsText(k.join('\n'))
      else setKeypointsText(typeof k === 'string' ? k : JSON.stringify(k, null, 2))
    }
  }, [keypointsResult])

  function cancelUpload() {
    setPendingText(null)
    setPendingFilename(null)
    setIsUploaded(false)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const uploadOverlayContent = !isUploaded ? (
    <div className="upload-card">
      <input ref={fileInputRef} type="file" accept="audio/*,text/*" onChange={handleFile} />
      <div className="hint">Choose a file to upload (audio or text).</div>
    </div>
  ) : (
    <div className="upload-card" style={{minWidth:360, textAlign:'center'}}>
      <h2 style={{margin:0, fontSize:18}}>{pendingFilename || filename}</h2>
      <div style={{height:10}} />
      {uploadStatus === 'uploading' && (
        <div style={{marginTop:8}}>
          <div className="progress-wrapper"><div className="progress-fill" style={{width: `${uploadProgress}%`}} /></div>
          <div className="progress-label">Uploading... {uploadProgress}%</div>
        </div>
      )}
      <div style={{display:'flex', gap:12, justifyContent:'center', marginTop:8}}>
        <button className="btn accent" onClick={confirmUpload}>Upload</button>
        <button className="btn" onClick={cancelUpload}>Cancel</button>
      </div>
    </div>
  )

  return (
    <>
      <div className={`lower-wrapper ${isPopped ? 'popped' : ''} ${isModal ? 'modal' : ''}`}>
        <div className="lower-panel" onClick={() => { if (uploadedText) setIsModal(true) }}>
          <div className="inner">
            {/* Centered upload overlay that covers the panel when active. It stops propagation so clicking inside won't open modal */}
            <div className={`upload-overlay ${view === 'upload' ? 'active' : ''}`} onClick={(e) => e.stopPropagation()}>
              {uploadOverlayContent}
            </div>

            <div ref={contentRef} className={`content ${hasScroll ? 'has-scroll' : ''} ${view === 'upload' ? 'hidden' : ''}`} role="region">
              {view === 'transcript' && transcriptStatus === 'polling' ? (
                <div style={{position:'relative'}}>
                  <div className="processing-backdrop" />
                  <div className="processing-overlay">
                    <div className="processing-panel">
                      <div className="spinner" />
                      <div className="processing-hint">Processing audio & generating transcript... please wait</div>
                    </div>
                  </div>
                </div>
              ) : (
                <pre className="text">{content}</pre>
              )}
            </div>
          </div>
        </div>
      </div>

      {isModal && (
        <div className="modal-overlay" onClick={() => setIsModal(false)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setIsModal(false)}>✕</button>
            <div className="modal-content">
              <pre className="text">{content}</pre>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function demoText(kind) {
  return `${kind} placeholder.\n\nThis is sample content to show word-wrap and vertical scrolling inside the fixed-size lower container. Replace with your backend response or upload a text file.`
}

function summarize(text) {
  // very tiny placeholder summarizer: take first 3 lines
  const lines = text.split('\n').filter(Boolean)
  return lines.slice(0, 6).join('\n') || 'Summary: (no content)'
}

function keypoints(text) {
  // tiny placeholder: pick sentences and list a few
  const sentences = text.split(/[\.\!\?]+/).map(s => s.trim()).filter(Boolean)
  return sentences.slice(0, 8).map((s, i) => `${i+1}. ${s}`).join('\n') || 'No key-points.'
}
