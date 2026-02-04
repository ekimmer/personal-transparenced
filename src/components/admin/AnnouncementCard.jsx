import React from 'react'

export function AnnouncementCard({ announcement }) {
  if (!announcement) return null

  const audiencesRaw = announcement.audiences ?? announcement.audience ?? 'all'
  const audiences = (Array.isArray(audiencesRaw) ? audiencesRaw : [audiencesRaw])
    .map((a) => (typeof a === 'string' ? a.trim().toLowerCase() : ''))
    .filter(Boolean)

  const getAudienceBg = (aud) => {
    if (aud === 'tutor' || aud === 'tutors') return 'bg-tutor-400'
    if (aud === 'student' || aud === 'students') return 'bg-student-400'
    if (aud === 'parent' || aud === 'parents') return 'bg-parent-400'
    return 'bg-admin-400' // "all" (or unknown)
  }

  const getAudienceLabel = (aud) => {
    if (aud === 'tutor' || aud === 'tutors') return 'tutors'
    if (aud === 'student' || aud === 'students') return 'students'
    if (aud === 'parent' || aud === 'parents') return 'parents'
    return 'all'
  }

  return (
    <div className="border-2 border-admin-100 rounded-lg bg-main-white p-5">
      {/* Title */}
      <div className="text-admin-400 font-semibold truncate">
        {announcement.title}
      </div>

      {/* Content (slightly smaller, no wrap, ellipsis) */}
      <div
        className="text-admin-400 text-sm mt-2 overflow-hidden"
        style={{
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical'
        }}
        title={announcement.body}
      >
        {announcement.body}
      </div>

      {/* Audiences at bottom */}
      <div className="mt-5 flex flex-wrap gap-2">
        {audiences.map((aud) => (
          <div
            key={aud}
            className={`inline-flex items-center px-3 py-1 rounded-2xl text-xs font-medium text-main-white capitalize ${getAudienceBg(aud)}`}
          >
            {getAudienceLabel(aud)}
          </div>
        ))}
      </div>
    </div>
  )
}

