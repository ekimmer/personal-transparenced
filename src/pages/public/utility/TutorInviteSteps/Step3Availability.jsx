/**
 * Tutor Invite Step 3: Set weekly availability — timezone, start/end times, weekly grid
 */
import { useState, useMemo, useRef, useEffect } from 'react'
import rightArrowIcon from '../../../../assets/layouticons/RightArrow.svg'

const DAY_LABELS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

const TIMEZONES = [
  { value: 'America/New_York', label: 'Eastern Standard Time (UTC-5)' },
  { value: 'America/Chicago', label: 'Central Standard Time (UTC-6)' },
  { value: 'America/Denver', label: 'Mountain Standard Time (UTC-7)' },
  { value: 'America/Los_Angeles', label: 'Pacific Standard Time (UTC-8)' },
]

function buildTimeOptions() {
  const options = []
  for (let h = 0; h < 24; h++) {
    for (let m = 0; m < 60; m += 30) {
      const am = h < 12
      const hour12 = h === 0 ? 12 : h > 12 ? h - 12 : h
      const label = `${hour12}:${m === 0 ? '00' : m} ${am ? 'AM' : 'PM'}`
      const value = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
      options.push({ value, label })
    }
  }
  return options
}

const TIME_OPTIONS = buildTimeOptions()

const DROPDOWN_CLASS =
  'w-full px-3 py-2 rounded-md border-2 border-main-grey-100 text-main-grey-400 text-sm bg-main-white focus:outline-none focus:ring-2 focus:ring-tutor-400/30'

function slotKey(dayIndex, timeValue) {
  return `${dayIndex}-${timeValue}`
}

export default function Step3Availability({ data, stepNumber, isLastStep, onNext, onBack }) {
  const [timezone, setTimezone] = useState(data?.timezone ?? 'America/Chicago')
  const [startTime, setStartTime] = useState(data?.availabilityStart ?? '09:00')
  const [endTime, setEndTime] = useState(data?.availabilityEnd ?? '17:00')
  const [selectedSlots, setSelectedSlots] = useState(() => {
    const prev = data?.weeklySlots ?? []
    return new Set(Array.isArray(prev) ? prev : [])
  })
  const dragRef = useRef({ active: false, select: null })

  useEffect(() => {
    const onMouseUp = () => {
      dragRef.current.active = false
    }
    document.addEventListener('mouseup', onMouseUp)
    return () => document.removeEventListener('mouseup', onMouseUp)
  }, [])

  const timeSlots = useMemo(() => {
    const startIdx = TIME_OPTIONS.findIndex((o) => o.value === startTime)
    const endIdx = TIME_OPTIONS.findIndex((o) => o.value === endTime)
    if (startIdx < 0 || endIdx <= startIdx) return []
    return TIME_OPTIONS.slice(startIdx, endIdx)
  }, [startTime, endTime])

  const toggleSlot = (dayIndex, timeValue) => {
    const key = slotKey(dayIndex, timeValue)
    setSelectedSlots((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  const handleSlotMouseDown = (dayIndex, timeValue) => {
    const key = slotKey(dayIndex, timeValue)
    const currentlySelected = selectedSlots.has(key)
    dragRef.current = { active: true, select: !currentlySelected }
    setSelectedSlots((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  const handleSlotMouseEnter = (dayIndex, timeValue) => {
    if (!dragRef.current.active || dragRef.current.select === null) return
    const key = slotKey(dayIndex, timeValue)
    const wantSelected = dragRef.current.select
    setSelectedSlots((prev) => {
      const next = new Set(prev)
      const has = next.has(key)
      if (wantSelected && !has) next.add(key)
      else if (!wantSelected && has) next.delete(key)
      return next
    })
  }

  const canProceed = selectedSlots.size > 0

  const handleNext = () => {
    if (!canProceed) return
    onNext({
      timezone,
      availabilityStart: startTime,
      availabilityEnd: endTime,
      weeklySlots: Array.from(selectedSlots),
    })
  }

  return (
    <div className="min-h-[200px] bg-main-white rounded-xl py-4 px-6 font-inter">
      <p className="text-main-grey-400 font-medium text-center text-lg mt-3">
        Set your weekly availability to help students book sessions with you.
      </p>
      <p className="text-main-grey-400 text-center text-sm mt-1">
        You can update this at any time in your profile.
      </p>

      <div className="flex items-center justify-between gap-4 mt-6">
        <div className="min-w-sm max-w-sm shrink-0">
          <select
            id="tutorInvite-timezone"
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
            className={`${DROPDOWN_CLASS} w-full`}
          >
            {TIMEZONES.map((tz) => (
              <option key={tz.value} value={tz.value}>
                {tz.label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-main-grey-400 font-medium text-sm whitespace-nowrap">Start</span>
            <select
              id="tutorInvite-startTime"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className={`${DROPDOWN_CLASS} w-auto min-w-[100px]`}
            >
              {TIME_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-main-grey-400 font-medium text-sm whitespace-nowrap">End</span>
            <select
              id="tutorInvite-endTime"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className={`${DROPDOWN_CLASS} w-auto min-w-[100px]`}
            >
              {TIME_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Weekly grid: time slots × days */}
      <div className="mt-6 overflow-x-auto">
        <div className="inline-block min-w-full">
          <div className="grid" style={{ gridTemplateColumns: 'minmax(4rem, auto) repeat(7, minmax(2.5rem, 1fr))' }}>
            {/* Header row: no border or bg */}
            <div className="p-1.5 text-center text-xs font-medium text-main-grey-400 shrink-0" />
            {DAY_LABELS.map((label) => (
              <div key={label} className="p-1.5 text-center text-xs font-medium text-main-grey-400">
                {label}
              </div>
            ))}
            {/* Body: one row per time slot; only the selectable cells have borders */}
            {timeSlots.map((slot, rowIndex) => (
              <div key={slot.value} className="contents">
                <div className="p-1.5 text-xs text-main-grey-400 shrink-0 flex items-center">
                  {slot.label}
                </div>
                {[0, 1, 2, 3, 4, 5, 6].map((dayIndex) => {
                  const key = slotKey(dayIndex, slot.value)
                  const selected = selectedSlots.has(key)
                  const isLastRow = rowIndex === timeSlots.length - 1
                  const isLastCol = dayIndex === 6
                  return (
                    <button
                      key={key}
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault()
                        handleSlotMouseDown(dayIndex, slot.value)
                      }}
                      onMouseEnter={() => handleSlotMouseEnter(dayIndex, slot.value)}
                      className={`min-h-[2rem] border-t border-l border-main-grey-200 transition-colors cursor-pointer select-none ${isLastCol ? 'border-r' : ''
                        } ${isLastRow ? 'border-b' : ''} ${selected ? 'bg-tutor-100' : 'bg-main-white'
                        } hover:opacity-90`}
                      aria-pressed={selected}
                    />
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex gap-3 mt-8 mb-3 justify-between">
        <button
          type="button"
          onClick={onBack}
          className="bg-main-white text-main-blue-400 border-2 border-main-blue-400 px-3 py-1 rounded-2xl flex items-center gap-3 cursor-pointer"
        >
          Back
        </button>
        <button
          type="button"
          onClick={handleNext}
          disabled={!canProceed}
          className="bg-tutor-400 text-white px-4 py-1 rounded-xl flex items-center gap-3 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
          <img src={rightArrowIcon} alt="" className="w-2 h-3" style={{ filter: 'brightness(0) invert(1)' }} />
        </button>
      </div>
    </div>
  )
}
