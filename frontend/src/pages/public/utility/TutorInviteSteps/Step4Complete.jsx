/**
 * Tutor Invite Step 4: Review and finalize tutor profile
 */
import { Link } from 'react-router-dom'
import rightArrowIcon from '../../../../assets/layouticons/RightArrow.svg'
import lightBulbIconUrl from '../../../../assets/layouticons/LightBulb.svg'

const DAY_LABELS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

const TIMEZONE_LABELS = {
  'America/New_York': 'Eastern Standard Time (UTC-5)',
  'America/Chicago': 'Central Standard Time (UTC-6)',
  'America/Denver': 'Mountain Standard Time (UTC-7)',
  'America/Los_Angeles': 'Pacific Standard Time (UTC-8)',
}

function formatTimeValue(value) {
  if (!value || typeof value !== 'string') return value
  const [hStr, mStr] = value.split(':')
  const h = parseInt(hStr, 10)
  const m = parseInt(mStr || '0', 10)
  const am = h < 12
  const hour12 = h === 0 ? 12 : h > 12 ? h - 12 : h
  return `${hour12}:${m === 0 ? '00' : String(m).padStart(2, '0')} ${am ? 'AM' : 'PM'}`
}

function groupWeeklySlotsByDay(weeklySlots) {
  const byDay = {}
  if (!Array.isArray(weeklySlots)) return byDay
  weeklySlots.forEach((key) => {
    const [dayStr, timeValue] = key.split('-')
    const dayIndex = parseInt(dayStr, 10)
    if (!byDay[dayIndex]) byDay[dayIndex] = []
    byDay[dayIndex].push(timeValue)
  })
  Object.keys(byDay).forEach((d) => {
    byDay[d].sort()
  })
  return byDay
}

const boxClass = 'rounded-lg border border-main-grey-200 px-4 py-3'

export default function Step4Complete({ data, stepNumber, isLastStep, onBack, onSubmit, isSubmitting, success }) {
  const fullName = data?.fullName ?? '—'
  const email = data?.email ?? '—'
  const orgName = data?.orgName ?? '—'
  const subjects = data?.subjects ?? []
  const gradeLevels = data?.tutoringExperience ?? []
  const timezone = data?.timezone ?? ''
  const weeklySlots = data?.weeklySlots ?? []
  const availabilityByDay = groupWeeklySlotsByDay(weeklySlots)
  const timezoneLabel = TIMEZONE_LABELS[timezone] ?? timezone

  if (success) {
    return (
      <div className="min-h-[200px] bg-main-white rounded-xl py-4 px-6 font-inter">
        <h2 className="text-main-grey-400 font-medium text-lg mt-3 text-center">
          Tutor profile complete!
        </h2>
        <p className="text-main-grey-400 text-sm mt-4 text-center">
          You have completed your tutor profile.
        </p>
        <p className="text-main-grey-400 text-sm mt-4 text-center">
          Head to your dashboard to get started with teaching!
        </p>
        <div className="flex justify-center mt-8">
          <Link
            to="/tutor/dashboard"
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-xl bg-tutor-400 text-white font-medium text-sm hover:opacity-90 transition-opacity cursor-pointer"
          >
            Go To Dashboard
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-[200px] bg-main-white rounded-xl py-4 px-6 font-inter">
      <h2 className="text-main-grey-400 font-medium text-lg mt-3 text-center">
        Review and finalize your tutor profile setup.
      </h2>

      {/* Your account */}
      <div className={`mt-6 flex flex-col gap-2 ${boxClass}`}>
        <h3 className="font-medium text-main-grey-400">Your account</h3>
        <div className="flex flex-col gap-1 text-main-grey-400 text-sm">
          <p>{fullName}</p>
          <p>{email}</p>
          <p>Role: Tutor</p>
        </div>
      </div>

      {/* Organization */}
      <div className={`mt-4 flex flex-col gap-2 ${boxClass}`}>
        <h3 className="font-medium text-main-grey-400">Organization</h3>
        <p className="text-main-grey-400 text-sm">Name: {orgName}</p>
      </div>

      {/* Tutor Profile */}
      <div className={`mt-4 flex flex-col gap-2 ${boxClass}`}>
        <h3 className="font-medium text-main-grey-400">Tutor Profile</h3>
        <div className="flex flex-col gap-3">
          <div>
            <p className="text-main-grey-400 text-sm font-medium mb-1">Subjects</p>
            <div className="grid grid-cols-2 gap-2">
              {subjects.length === 0 ? (
                <p className="text-main-grey-400 text-sm col-span-2">None selected</p>
              ) : (
                subjects.map((s) => (
                  <span key={s} className="text-main-grey-400 text-sm">
                    {s}
                  </span>
                ))
              )}
            </div>
          </div>
          <div>
            <p className="text-main-grey-400 text-sm font-medium mb-1">Grade Levels</p>
            <div className="grid grid-cols-2 gap-2">
              {gradeLevels.length === 0 ? (
                <p className="text-main-grey-400 text-sm col-span-2">None selected</p>
              ) : (
                gradeLevels.map((g) => (
                  <span key={g} className="text-main-grey-400 text-sm">
                    {g}
                  </span>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Time Zone & Availability */}
      <div className={`mt-4 flex flex-col gap-2 ${boxClass}`}>
        <h3 className="font-medium text-main-grey-400">Time Zone & Availability</h3>
        <p className="text-main-grey-400 text-sm">{timezoneLabel}</p>
        {[0, 1, 2, 3, 4, 5, 6].map((dayIndex) => {
          const times = availabilityByDay[dayIndex]
          if (!times || times.length === 0) return null
          const dayName = DAY_LABELS[dayIndex]
          const timeLabels = times.map(formatTimeValue).join(', ')
          return (
            <p key={dayIndex} className="text-main-grey-400 text-sm">
              {dayName}: {timeLabels}
            </p>
          )
        })}
        {Object.keys(availabilityByDay).length === 0 && (
          <p className="text-main-grey-400 text-sm">No availability set</p>
        )}
      </div>

      {/* Not finalized yet? */}
      <div className="mt-4 flex items-center gap-4 rounded-lg border border-main-grey-200 px-5 py-3">
        <img src={lightBulbIconUrl} alt="" className="w-6 h-6 flex-shrink-0" />
        <p className="text-main-grey-400 text-sm flex-1 min-w-0 text-center">
          Not finalized yet?
          <br />
          You can always update tutoring details on
          <br />
          your account page through your dashboard!
        </p>
      </div>

      <div className="flex gap-3 mt-8 mb-3 justify-between">
        <button
          type="button"
          onClick={onBack}
          className="bg-main-white text-main-blue-400 border-2 border-main-blue-400 px-3 py-1 rounded-2xl flex items-center gap-3 cursor-pointer"
        >
          Previous
        </button>
        <button
          type="button"
          onClick={onSubmit}
          disabled={isSubmitting}
          className="bg-tutor-400 text-white px-4 py-1 rounded-xl flex items-center gap-3 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Completing...' : 'Confirm'}
          <img src={rightArrowIcon} alt="" className="w-2 h-3" style={{ filter: 'brightness(0) invert(1)' }} />
        </button>
      </div>
    </div>
  )
}
