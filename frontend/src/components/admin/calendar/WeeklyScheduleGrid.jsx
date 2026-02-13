import React, { useEffect, useMemo, useRef } from 'react'
import SessionBlock from './SessionBlock'

const COLUMN_WIDTH_PX = 520
const DAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

function to24HourLabel(hour) {
  const h = String(hour).padStart(2, '0')
  return `${h}:00`
}

function parseMinutes(value) {
  const [h, m] = String(value || '00:00').split(':').map(Number)
  return (Number.isFinite(h) ? h : 0) * 60 + (Number.isFinite(m) ? m : 0)
}

export default function WeeklyScheduleGrid({ sessions = [] }) {
  const scrollRef = useRef(null)

  const hours = useMemo(() => {
    const result = []
    for (let hour = 0; hour <= 24; hour += 1) {
      result.push({
        key: `h-${hour}`,
        label: to24HourLabel(hour),
      })
    }
    return result
  }, [])

  useEffect(() => {
    if (!scrollRef.current) return
    const now = new Date()
    // Round down current time to hour (e.g., 14:42 -> 14:00).
    now.setMinutes(0, 0, 0)
    const currentHour = now.getHours()
    // Start at current hour but still allow scrolling back to 00:00.
    scrollRef.current.scrollLeft = currentHour * COLUMN_WIDTH_PX
  }, [])

  const timelineMinutes = 24 * 60
  const timelineColumnCount = hours.length
  const minTimelineWidthPx = 90 + (hours.length * COLUMN_WIDTH_PX)

  return (
    <div ref={scrollRef} className="overflow-x-auto overflow-y-visible">
      <div style={{ minWidth: `${minTimelineWidthPx}px` }}>
        <div className="grid" style={{ gridTemplateColumns: `90px repeat(${hours.length}, minmax(${COLUMN_WIDTH_PX}px, 1fr))` }}>
          <div className="sticky left-0 z-30 h-10 border-b border-main-grey-300 bg-white" />
          {hours.map((hour) => (
            <div key={hour.key} className="h-10 border-b border-main-grey-300 text-main-grey-300 text-sm flex items-center font-medium justify-center">
              {hour.label}
            </div>
          ))}

          {DAYS.map((day) => (
            <React.Fragment key={day}>
              <div className="sticky left-0 z-20 h-20 border-b border-main-grey-300 bg-white text-main-grey-300 text-sm font-medium flex items-center px-2">
                {day}
              </div>
              <div className="relative h-20 border-b border-main-grey-300" style={{ gridColumn: `2 / span ${timelineColumnCount}` }}>
                {(sessions || [])
                  .filter((s) => String(s.day || '').toUpperCase() === day)
                  .map((session, index) => {
                    const start = parseMinutes(session.startTime)
                    const end = parseMinutes(session.endTime)
                    const safeStart = Math.max(0, Math.min(start, timelineMinutes))
                    const safeEnd = Math.max(safeStart, Math.min(end, timelineMinutes))
                    const leftPct = (safeStart / timelineMinutes) * 100
                    const widthPct = ((safeEnd - safeStart) / timelineMinutes) * 100
                    return (
                      <SessionBlock
                        key={`${day}-${session.startTime}-${session.endTime}-${index}`}
                        session={session}
                        index={index}
                        leftPct={leftPct}
                        widthPct={widthPct}
                      />
                    )
                  })}
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  )
}
