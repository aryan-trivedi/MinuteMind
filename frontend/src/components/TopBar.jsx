import React from 'react'

export default function TopBar({ onSelect }) {
  return (
    <div className="topbar">
      <div className="logo">Transcript Studio</div>
      <div className="buttons">
        <button className="btn" onClick={() => onSelect('transcript')}>transcript</button>
        <button className="btn" onClick={() => onSelect('summary')}>summary</button>
        <button className="btn" onClick={() => onSelect('keypoints')}>key-points</button>
        <button className="btn accent" onClick={() => onSelect('upload')}>file-upload</button>
      </div>
    </div>
  )
}
