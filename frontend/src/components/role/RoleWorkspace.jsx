import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const ROLE_THEME = {
  parent: {
    titleClass: 'text-parent-300',
    badgeClass: 'border-parent-300 text-parent-300',
    quickActionClass: 'bg-[#EFEAFC] text-parent-300',
    sectionBorderClass: 'border-parent-100',
  },
  tutor: {
    titleClass: 'text-tutor-300',
    badgeClass: 'border-tutor-300 text-tutor-300',
    quickActionClass: 'bg-[#E9F5FF] text-tutor-300',
    sectionBorderClass: 'border-tutor-100',
  },
  student: {
    titleClass: 'text-student-300',
    badgeClass: 'border-student-300 text-student-300',
    quickActionClass: 'bg-[#FFF2E8] text-student-300',
    sectionBorderClass: 'border-student-100',
  },
}

function Checklist({ title, items, borderClass }) {
  const [checked, setChecked] = useState({})
  return (
    <div className={`border-2 rounded-lg p-4 ${borderClass}`}>
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-main-grey-400">{title}</h3>
      <div className="space-y-2">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setChecked((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
            className="flex items-center gap-2 text-sm text-main-grey-400"
          >
            <span className={`inline-block h-4 w-4 rounded border ${checked[item.id] ? 'bg-main-grey-400 border-main-grey-400' : 'border-main-grey-300'}`} />
            {item.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function RoleWorkspace({
  role,
  title,
  subtitle = '',
  statBadges = [],
  quickActions = [],
  checklistLeft = [],
  checklistRight = [],
  leftTitle = '',
  rightTitle = '',
  leftContent = null,
  rightContent = null,
}) {
  const navigate = useNavigate()
  const theme = useMemo(() => ROLE_THEME[role] || ROLE_THEME.student, [role])

  return (
    <div className="h-[80vh] bg-white select-none flex flex-col">
      <div className="w-full px-10 pt-8 pb-4 flex-1 flex flex-col">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className={`text-xl font-semibold ${theme.titleClass}`}>{title}</h1>
            {subtitle ? <p className="mt-1 text-sm text-main-grey-300">{subtitle}</p> : null}
          </div>
          <div className="flex items-center gap-4">
            {statBadges.map((badge) => (
              <div key={badge.label} className="flex items-center gap-2">
                <span className="text-main-grey-400 text-sm">{badge.label}</span>
                <div className={`w-8 h-8 rounded-full bg-white border-2 flex items-center justify-center ${theme.badgeClass}`}>
                  <span className="text-sm font-semibold">{badge.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {quickActions.length > 0 ? (
          <div className="mb-6">
            <div className="grid grid-cols-5 gap-8">
              {quickActions.map((action) => (
                <button
                  key={action.label}
                  type="button"
                  onClick={() => action.route && navigate(action.route)}
                  className={`flex flex-col items-center justify-center p-3 rounded-lg hover:shadow-md transition-all cursor-pointer text-xs font-medium ${theme.quickActionClass}`}
                >
                  {action.label}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {(checklistLeft.length > 0 || checklistRight.length > 0) ? (
          <div className="mb-5 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Checklist title="Daily Checklist" items={checklistLeft} borderClass={theme.sectionBorderClass} />
            <Checklist title="Weekly Checklist" items={checklistRight} borderClass={theme.sectionBorderClass} />
          </div>
        ) : null}

        <div className={`border-t-2 my-5 ${theme.sectionBorderClass}`} />

        <div className="flex gap-10">
          <div className="flex-[0_0_60%]">
            {leftTitle ? <h2 className={`text-lg font-semibold mb-4 ${theme.titleClass}`}>{leftTitle}</h2> : null}
            {leftContent}
          </div>
          <div className="flex-[0_0_35%]">
            {rightTitle ? <h2 className={`text-lg font-semibold mb-4 ${theme.titleClass}`}>{rightTitle}</h2> : null}
            {rightContent}
          </div>
        </div>
      </div>
    </div>
  )
}
