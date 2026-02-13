import React from 'react'
import { getIconPath } from '../../../styles/adminStyles'
import CameraIcon from '../../../assets/buttonicons/Camera.svg'

function formatShortName(fullName) {
  const parts = String(fullName || '').trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'Unknown'
  if (parts.length === 1) return parts[0]
  const first = parts[0]
  const last = parts[parts.length - 1]
  return `${last} ${first.charAt(0)}.`
}

export default function UpcomingSessionCard({ index, courseName, studentName, tutorName }) {
  return (
    <div className="w-72 rounded-lg border-2 border-admin-100 bg-white overflow-hidden">
      <div className="px-4 py-3">
        <p className="text-base font-semibold text-admin-400">Session {index + 1}</p>
        <p className="text-base text-admin-400">{courseName}</p>
      </div>

      <div className="bg-main-blue-400 px-4 py-4 flex justify-center">
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full border-2 border-admin-400 bg-main-white px-4 py-2"
        >
          <img src={CameraIcon} alt="Join" className="w-4 h-4" />
          <span className="text-base font-medium text-admin-400">Join</span>
        </button>
      </div>

      <div className="bg-student-400 px-4 py-3 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold tracking-wide text-main-white">STUDENT</p>
          <p className="text-base text-main-white">{formatShortName(studentName)}</p>
        </div>
        {getIconPath('RightArrow.svg') ? (
          <img src={getIconPath('RightArrow.svg')} alt="Go" className="w-3.5 h-3.5 brightness-0 invert" />
        ) : null}
      </div>

      <div className="bg-tutor-400 px-4 py-3 flex items-center justify-between border-t border-main-white/20">
        <div>
          <p className="text-sm font-semibold tracking-wide text-main-white">TUTOR</p>
          <p className="text-base text-main-white">{formatShortName(tutorName)}</p>
        </div>
        {getIconPath('RightArrow.svg') ? (
          <img src={getIconPath('RightArrow.svg')} alt="Go" className="w-3.5 h-3.5 brightness-0 invert" />
        ) : null}
      </div>
    </div>
  )
}
