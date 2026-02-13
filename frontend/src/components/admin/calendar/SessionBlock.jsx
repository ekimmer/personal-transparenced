import React from 'react'
import CameraIcon from '../../../assets/buttonicons/Camera.svg'

function formatShortName(fullName) {
  const parts = String(fullName || '').trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'Unknown'
  if (parts.length === 1) return parts[0]
  const first = parts[0]
  const last = parts[parts.length - 1]
  return `${last} ${first.charAt(0)}.`
}

function getSessionBg(sessionType) {
  const normalized = String(sessionType || '').toLowerCase()
  if (normalized.includes('parent') && normalized.includes('tutor')) return 'bg-parent-400'
  if (normalized.includes('student') && normalized.includes('parent')) return 'bg-student-400'
  if (normalized.includes('tutor') && normalized.includes('tutor')) return 'bg-tutor-400'
  return 'bg-main-blue-400'
}

export default function SessionBlock({ session, index, leftPct, widthPct }) {
  return (
    <div
      className={`absolute top-2 h-[60px] rounded-md px-3 py-2 shadow-sm ${getSessionBg(session.type)}`}
      style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
    >
      <div className="grid h-full grid-cols-[1.2fr_1fr_auto] items-center gap-3">
        <div className="text-main-white leading-tight">
          <p className="text-xs font-semibold">Session {index + 1}</p>
          <p className="text-xs">{session.courseName}</p>
        </div>

        <div className="text-main-white leading-tight">
          <p className="text-[10px] font-semibold tracking-wide">STUDENT</p>
          <p className="text-xs">{formatShortName(session.studentName)}</p>
        </div>

        <button
          type="button"
          className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1"
        >
          <img src={CameraIcon} alt="Join" className="h-3.5 w-3.5" />
          <span className="text-xs font-medium text-admin-400">Join</span>
        </button>
      </div>
    </div>
  )
}
