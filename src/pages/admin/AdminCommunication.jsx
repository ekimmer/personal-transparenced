import React, { useEffect, useMemo, useState } from 'react'
import { AdminDropdown, AdminSearchInput, AdminTabs, AnnouncementCard } from '../../components/admin'
import { adminStyles, getIconPath } from '../../styles/adminStyles'
import { useURLState } from '../../hooks/useURLState'
import { formatMessageTime, formatGroupSeparator } from '../../utils/formatDate'

// ============================================
// TEMP DATA - TO BE REPLACED WITH REAL API
// ============================================
// TODO: Replace with API call: GET /api/admin/messages
// Each entry represents a conversation summary + full message history

// Helper to create dates relative to now for realistic time periods
const now = new Date()
const todayMorning = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 9, 30) // Today 9:30 AM
const todayAfternoon = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 15, 45) // Today 3:45 PM
const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1, 16, 5) // Yesterday 4:05 PM
const twoDaysAgo = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 2, 14, 20) // 2 days ago 2:20 PM
const lastWeek = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 5, 10, 15) // 5 days ago 10:15 AM

const temp_message_history = [
  {
    id: 'msg-1',
    name: 'John Doe',
    role: 'tutor',
    lastMessage: 'Just confirming our next session is still set for Thursday at 4pm.',
    messages: [
      {
        id: 'm1-1',
        isFromUser: false,
        text: 'Hi John! Thanks again for the last session. I finally understood quadratic formula.',
        timestamp: twoDaysAgo
      },
      {
        id: 'm1-2',
        isFromUser: true,
        text: "That's great to hear! Keep practicing #4–#8 on the worksheet before our next meeting.",
        timestamp: twoDaysAgo
      },
      {
        id: 'm1-3',
        isFromUser: false,
        text: 'Will do. Is our next session still Thursday at 4pm?',
        timestamp: todayMorning
      },
      {
        id: 'm1-4',
        isFromUser: false,
        text: 'Just confirming our next session is still set for Thursday at 4pm.',
        timestamp: todayMorning
      },
      {
        id: 'm1-5',
        isFromUser: true,
        text: 'Sounds good! Let me know if you need any adjustments to the schedule.',
        timestamp: todayAfternoon
      }
    ]
  },
  {
    id: 'msg-2',
    name: 'Jane Smith',
    role: 'student',
    lastMessage: 'Thanks! I finished the worksheet — can you check #7?',
    messages: [
      {
        id: 'm2-1',
        isFromUser: false,
        text: 'Hi Jane, I posted a new practice set for fractions in your portal.',
        timestamp: yesterday
      },
      {
        id: 'm2-2',
        isFromUser: false,
        text: 'Thanks! I finished the worksheet — can you check #7?',
        timestamp: yesterday
      },
      {
        id: 'm2-3',
        isFromUser: true,
        text: 'I\'ll have your tutor review it and get back to you by tomorrow.',
        timestamp: todayMorning
      }
    ]
  },
  {
    id: 'msg-3',
    name: 'Michael Chen',
    role: 'tutor',
    lastMessage: 'I uploaded the progress report and added notes on the last two sessions.',
    messages: [
      {
        id: 'm3-1',
        isFromUser: false,
        text: "Hi Michael, we've noticed scores improving. Thank you for the detailed feedback.",
        timestamp: lastWeek
      },
      {
        id: 'm3-2',
        isFromUser: false,
        text: "Happy to help! I'll keep focusing on word problems this month.",
        timestamp: todayMorning
      },
      {
        id: 'm3-3',
        isFromUser: false,
        text: 'I uploaded the progress report and added notes on the last two sessions.',
        timestamp: todayMorning
      },
      {
        id: 'm3-4',
        isFromUser: true,
        text: 'Thank you for the update! The progress looks excellent.',
        timestamp: todayAfternoon
      }
    ]
  },
  {
    id: 'msg-4',
    name: 'Student A',
    role: 'student',
    lastMessage: 'Can we move our session to Saturday morning this week?',
    messages: [
      {
        id: 'm4-1',
        isFromUser: false,
        text: 'I have a game on Thursday evening.',
        timestamp: yesterday
      },
      {
        id: 'm4-2',
        isFromUser: false,
        text: 'Can we move our session to Saturday morning this week?',
        timestamp: yesterday
      },
      {
        id: 'm4-3',
        isFromUser: true,
        text: "Saturday at 10am works for me. I'll update the calendar.",
        timestamp: todayMorning
      },
      {
        id: 'm4-4',
        isFromUser: true,
        text: 'Perfect! The schedule has been updated. See you Saturday!',
        timestamp: todayAfternoon
      }
    ]
  }
]
// ============================================

// ============================================
// TEMP ANNOUNCEMENTS - TO BE REPLACED WITH REAL API
// ============================================
// TODO: Replace with API call: GET /api/admin/announcements
const temp_announcements = [
  {
    id: 'ann-1',
    title: 'Platform Maintenance Window',
    subtitle: 'Brief downtime expected',
    body: 'We will be performing maintenance tonight from 11:00 PM–11:30 PM. Sessions and messaging may be temporarily unavailable.',
    audiences: ['all'],
    sentAtLabel: 'Today · 2:15 PM'
  },
  {
    id: 'ann-2',
    title: 'Tutor Payouts Update',
    subtitle: 'New payout schedule',
    body: 'Tutor payouts are now processed weekly. You can view your payout history in Billing → Tutor Payouts.',
    audiences: ['tutors'],
    sentAtLabel: 'Yesterday · 4:05 PM'
  },
  {
    id: 'ann-3',
    title: 'Student Reminder',
    subtitle: 'Bring your worksheet',
    body: 'Please come prepared with your worksheet completed before your next session. This helps us stay focused during tutoring time.',
    audiences: ['students'],
    sentAtLabel: 'Mon · 9:30 AM'
  },
  {
    id: 'ann-4',
    title: 'Parent Update',
    subtitle: 'Progress reports',
    body: 'Progress reports will be sent out every two weeks. If you have questions, message us directly from Communication.',
    audiences: ['parents'],
    sentAtLabel: 'Last week · Thu · 1:10 PM'
  },
  {
    id: 'ann-5',
    title: 'New Feature: Session Notes',
    subtitle: 'Rolling out this week',
    body: 'Tutors can now add session notes that students and parents can review. This will help with continuity between sessions and tracking progress over time.',
    audiences: ['tutors', 'students', 'parents'],
    sentAtLabel: 'Last week · Tue · 11:05 AM'
  }
]
// ============================================

const AdminCommunication = () => {
  // ======================================================
  // URL + localStorage state for the Communication tab selection
  // - URL is the source of truth when present (shareable)
  // - localStorage is a fallback default when URL is absent
  // ======================================================
  const STORAGE_KEY = 'admin.communication.tab'
  const [tabParam, setTabParam] = useURLState('tab', null)

  const tabFromStorage = useMemo(() => {
    try {
      return localStorage.getItem(STORAGE_KEY)
    } catch {
      return null
    }
  }, [])

  const selectedTab = useMemo(() => {
    const normalize = (v) => (typeof v === 'string' ? v.trim().toUpperCase() : '')
    const urlTab = normalize(tabParam)
    if (['MESSAGES', 'ANNOUNCEMENTS'].includes(urlTab)) return urlTab

    const storedTab = normalize(tabFromStorage)
    if (['MESSAGES', 'ANNOUNCEMENTS'].includes(storedTab)) return storedTab

    return 'MESSAGES'
  }, [tabParam, tabFromStorage])

  const setSelectedTab = (nextTab) => {
    const normalized = typeof nextTab === 'string' ? nextTab.trim().toUpperCase() : 'MESSAGES'
    const safe = ['MESSAGES', 'ANNOUNCEMENTS'].includes(normalized) ? normalized : 'MESSAGES'
    setTabParam(safe)
    try {
      localStorage.setItem(STORAGE_KEY, safe)
    } catch {
      // ignore storage failures (private mode, blocked, etc.)
    }
  }

  // If URL doesn't specify a tab, promote the localStorage/default into the URL
  useEffect(() => {
    const normalized = typeof tabParam === 'string' ? tabParam.trim().toUpperCase() : ''
    if (['MESSAGES', 'ANNOUNCEMENTS'].includes(normalized)) return
    setTabParam(selectedTab)
  }, [tabParam, selectedTab, setTabParam])

  // Filters (local UI state for now)
  const [audienceFilter, setAudienceFilter] = useState('all')
  const [isAudienceDropdownOpen, setIsAudienceDropdownOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  // ======================================================
  // Conversation selection + drafts/messages persistence
  // ======================================================
  const CONVO_STORAGE_KEY = 'admin.communication.conversationId'
  const DRAFTS_STORAGE_KEY = 'admin.communication.draftsByConversation'
  const MESSAGES_STORAGE_KEY = 'admin.communication.messagesByConversation'

  const [conversationParam, setConversationParam] = useURLState('conversation', null)
  const [selectedConversationId, setSelectedConversationId] = useState(null)

  // Per-conversation draft (so switching between people restores typed text)
  const [draftsByConversation, setDraftsByConversation] = useState(() => {
    try {
      const raw = localStorage.getItem(DRAFTS_STORAGE_KEY)
      return raw ? JSON.parse(raw) : {}
    } catch {
      return {}
    }
  })

  // Per-conversation messages (so sending is persisted)
  const [messagesByConversation, setMessagesByConversation] = useState(() => {
    try {
      const raw = localStorage.getItem(MESSAGES_STORAGE_KEY)
      return raw ? JSON.parse(raw) : {}
    } catch {
      return {}
    }
  })

  // Hydrate selected conversation from URL/localStorage on mount
  useEffect(() => {
    const fromUrl =
      typeof conversationParam === 'string' && conversationParam.trim() ? conversationParam.trim() : null
    if (fromUrl) {
      setSelectedConversationId(fromUrl)
      try {
        localStorage.setItem(CONVO_STORAGE_KEY, fromUrl)
      } catch { }
      return
    }

    try {
      const fromStorage = localStorage.getItem(CONVO_STORAGE_KEY)
      if (fromStorage) setSelectedConversationId(fromStorage)
    } catch { }
  }, [conversationParam])

  // Keep URL + localStorage in sync when selecting a conversation
  const selectConversation = (id) => {
    const next = typeof id === 'string' ? id.trim() : ''
    const safe = next || null
    setSelectedConversationId(safe)
    setConversationParam(safe)
    try {
      if (safe) localStorage.setItem(CONVO_STORAGE_KEY, safe)
      else localStorage.removeItem(CONVO_STORAGE_KEY)
    } catch { }
  }

  // Persist drafts + messages maps
  useEffect(() => {
    try {
      localStorage.setItem(DRAFTS_STORAGE_KEY, JSON.stringify(draftsByConversation || {}))
    } catch { }
  }, [draftsByConversation])

  useEffect(() => {
    try {
      localStorage.setItem(MESSAGES_STORAGE_KEY, JSON.stringify(messagesByConversation || {}))
    } catch { }
  }, [messagesByConversation])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isAudienceDropdownOpen && !event.target.closest('.audience-dropdown-container')) {
        setIsAudienceDropdownOpen(false)
      }
    }

    if (isAudienceDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isAudienceDropdownOpen])

  return (
    <div className={`${adminStyles.pageContainer} h-[88vh] overflow-hidden`}>
      {/* pb-[10px] here so it’s inside the fixed-height viewport (no page scroll) */}
      <div className={`${adminStyles.contentContainer} overflow-hidden pb-[10px]`}>

        <div className="mb-6 flex items-center justify-between">
          <AdminTabs
            tabs={['MESSAGES', 'ANNOUNCEMENTS']}
            selectedTab={selectedTab}
            onTabChange={setSelectedTab}
          />

          {selectedTab === 'ANNOUNCEMENTS' && (
            <button
              className="flex items-center gap-2 px-4 py-2 bg-admin-400 text-main-white rounded-2xl hover:opacity-90 transition-opacity cursor-pointer"
              onClick={() => {
                // TODO: open announcement composer modal / navigate to announcement route
              }}
            >
              <span className="text-sm font-medium text-main-white">Send New Announcement</span>
            </button>
          )}
        </div>

        {selectedTab === 'MESSAGES' ? (
          (() => {
            const q = (searchQuery || '').trim().toLowerCase()
            const filtered = temp_message_history
              .filter((item) => {
                if (audienceFilter === 'all') return true
                return item.role === audienceFilter
              })
              .filter((item) => {
                if (!q) return true
                return (
                  (item.name || '').toLowerCase().includes(q) ||
                  (item.lastMessage || '').toLowerCase().includes(q)
                )
              })

            const selectedConversation =
              temp_message_history.find((item) => item.id === selectedConversationId) || null

            const conversationMessages = (() => {
              if (!selectedConversation) return []
              const base = Array.isArray(selectedConversation.messages) ? selectedConversation.messages : []
              const persisted = Array.isArray(messagesByConversation?.[selectedConversation.id])
                ? messagesByConversation[selectedConversation.id]
                : []
              return [...base, ...persisted].sort((a, b) => {
                const at = a?.timestamp ? new Date(a.timestamp).getTime() : 0
                const bt = b?.timestamp ? new Date(b.timestamp).getTime() : 0
                return at - bt
              })
            })()

            const selectedRole = selectedConversation?.role || ''
            const selectedRoleBg =
              selectedRole === 'tutor'
                ? 'bg-tutor-400'
                : selectedRole === 'student'
                  ? 'bg-student-400'
                  : 'bg-main-grey-200'

            const renderRow = (item) => (
              <button
                key={item.id}
                className="w-full flex items-start gap-4 text-left bg-main-white hover:bg-main-grey-100 transition-colors px-2 pt-7 pb-4 cursor-pointer"
                onClick={() => {
                  // TODO: Navigate to message thread / open conversation
                  selectConversation(item.id)
                }}
              >
                {/* Person Icon (match People + HealthCards) */}
                <div className="flex items-center justify-center flex-shrink-0">
                  {getIconPath('Profile.svg') && (
                    <img
                      src={getIconPath('Profile.svg')}
                      alt="Profile"
                      className="w-10 h-10"
                    />
                  )}
                </div>

                {/* Name + last message */}
                <div className="min-w-0">
                  <div className="text-main-grey-400 font-semibold">
                    {item.name}
                  </div>
                  <div className="text-main-grey-300 text-sm mt-1 truncate">
                    {item.lastMessage}
                  </div>
                </div>
              </button>
            )

            const list = (
              // Outer is the scroll viewport (fills available height)
              <div className="flex-1 overflow-y-auto">
                {/* Inner wraps content so the bottom border sits right under the last item */}
                <div className="border-t-2 border-b-2 border-main-grey-200 divide-y-2 divide-main-grey-200">
                  {filtered.map(renderRow)}
                </div>
              </div>
            )

            const renderMessagesHeader = (showFilter) => (
              <div className="mb-6 flex items-center justify-between">
                {/* New Message */}
                <button
                  className="flex items-center gap-2 px-4 py-2 bg-admin-400 text-main-white rounded-2xl hover:opacity-90 transition-opacity cursor-pointer"
                  onClick={() => {
                    // TODO: open composer modal / navigate to compose route
                  }}
                >
                  {getIconPath('Communication.svg') && (
                    <img
                      src={getIconPath('Communication.svg')}
                      alt="Communication"
                      className="w-4 h-4"
                      style={{ filter: 'brightness(0) invert(1)' }}
                    />
                  )}
                  <span className="text-sm font-medium text-main-white">New Message</span>
                </button>

                {/* Right side controls */}
                <div className="flex items-center gap-3">
                  {showFilter && (
                    <AdminDropdown
                      value={audienceFilter}
                      options={[
                        { value: 'all', label: 'All' },
                        { value: 'tutor', label: 'Tutor' },
                        { value: 'student', label: 'Student' }
                      ]}
                      onChange={setAudienceFilter}
                      containerClass="audience-dropdown-container"
                      isOpen={isAudienceDropdownOpen}
                      onToggle={() => setIsAudienceDropdownOpen(!isAudienceDropdownOpen)}
                      minWidth="170px"
                    />
                  )}
                  <AdminSearchInput
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
            )

            // If a conversation is selected, switch to split view (header + list constrained to ~40%)
            if (selectedConversationId) {
              return (
                <div className="flex gap-6 flex-1 overflow-hidden">
                  {/* Left: header + list (40%) */}
                  <div className="w-[36%] min-w-[320px] flex flex-col overflow-hidden">
                    {renderMessagesHeader(false)}
                    {list}
                  </div>

                  {/* Divider */}
                  <div className="w-[2px] bg-main-grey-200 self-stretch my-2" />

                  {/* Right: conversation (60%) */}
                  <div className="flex-1 flex flex-col overflow-hidden">
                    {/* Conversation Header: Person icon, name, role + Back button */}
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex items-center justify-center flex-shrink-0">
                          {getIconPath('Profile.svg') && (
                            <img
                              src={getIconPath('Profile.svg')}
                              alt="Profile"
                              className="w-10 h-10"
                            />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="text-main-grey-400 font-semibold truncate mb-1">
                            {selectedConversation?.name || 'Selected person'}
                          </div>
                          {selectedRole && (
                            <div
                              className={`inline-flex items-center px-3 py-2 rounded-2xl text-xs font-medium text-main-white capitalize ${selectedRoleBg}`}
                            >
                              {selectedRole}
                            </div>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        className="flex items-center justify-center w-10 h-10 rounded-xl bg-main-white hover:bg-main-grey-100 transition-colors cursor-pointer flex-shrink-0"
                        onClick={() => selectConversation(null)}
                        aria-label="Back to all conversations"
                        title="Back"
                      >
                        {getIconPath('LeftArrow.svg') && (
                          <img
                            src={getIconPath('LeftArrow.svg')}
                            alt="Back"
                            className="w-5 h-5"
                          />
                        )}
                      </button>
                    </div>

                    {/* Conversation messages area */}
                    <div className="flex-1 bg-main-white p-4 mb-4 overflow-y-auto space-y-3">
                      {conversationMessages.length > 0 ? (() => {
                        // Group messages by time gaps (more than 3 hours apart starts a new group)
                        const GROUP_GAP_HOURS = 3
                        const groupedMessages = []
                        let currentGroup = null

                        conversationMessages.forEach((msg, index) => {
                          const msgTime = msg.timestamp instanceof Date ? msg.timestamp : new Date(msg.timestamp)

                          // Check if we need to start a new group
                          if (!currentGroup || index === 0) {
                            // Start a new group
                            currentGroup = {
                              timestamp: msgTime,
                              messages: []
                            }
                            groupedMessages.push(currentGroup)
                          } else {
                            // Check time gap from previous message
                            const prevMsg = conversationMessages[index - 1]
                            const prevTime = prevMsg.timestamp instanceof Date ? prevMsg.timestamp : new Date(prevMsg.timestamp)
                            const hoursDiff = Math.abs(msgTime - prevTime) / (1000 * 60 * 60)

                            if (hoursDiff > GROUP_GAP_HOURS) {
                              // Start a new group
                              currentGroup = {
                                timestamp: msgTime,
                                messages: []
                              }
                              groupedMessages.push(currentGroup)
                            }
                          }

                          currentGroup.messages.push(msg)
                        })

                        return groupedMessages.map((group, groupIndex) => (
                          <React.Fragment key={`group-${groupIndex}`}>
                            {/* Time gap separator */}
                            {groupIndex > 0 && (
                              <div className="flex items-center justify-center my-4">
                                <div className="flex-1 h-[1px] bg-main-grey-200"></div>
                                <span className="px-3 text-xs text-main-grey-300 font-medium">
                                  {formatGroupSeparator(group.timestamp)}
                                </span>
                                <div className="flex-1 h-[1px] bg-main-grey-200"></div>
                              </div>
                            )}

                            {/* Messages in this group */}
                            {group.messages.map((msg) => {
                              const isFromUser = msg.isFromUser === true
                              const role = selectedConversation?.role || 'tutor'

                              // Get border color based on role (explicit classes for Tailwind)
                              let borderColor = 'border-admin-200'
                              if (!isFromUser) {
                                if (role === 'tutor') borderColor = 'border-tutor-200'
                                else if (role === 'student') borderColor = 'border-student-200'
                                else if (role === 'parent') borderColor = 'border-parent-200'
                                else borderColor = 'border-main-grey-200'
                              }

                              // Rounded-xl but remove bottom corner on the side of alignment
                              const borderRadius = isFromUser
                                ? 'rounded-xl rounded-br-none' // Right side: remove bottom-right
                                : 'rounded-xl rounded-bl-none' // Left side: remove bottom-left

                              // Capitalize role for display
                              const roleLabel = role.charAt(0).toUpperCase() + role.slice(1)

                              return (
                                <div
                                  key={msg.id}
                                  className={`group flex ${isFromUser ? 'justify-end' : 'justify-start'}`}
                                >
                                  <div className={`flex flex-col ${isFromUser ? 'items-end' : 'items-start'}`}>
                                    <div className={`max-w-[75%] px-4 py-2 border-2 ${borderColor} ${borderRadius} bg-main-white`}>
                                      <div className="text-sm text-main-grey-400">{msg.text}</div>
                                    </div>
                                    {/* Hover tooltip showing role and time */}
                                    <div className={`opacity-0 group-hover:opacity-100 transition-opacity mt-1 text-xs text-main-grey-300 ${isFromUser ? 'text-right' : 'text-left'}`}>
                                      {isFromUser ? 'You' : roleLabel} · {formatMessageTime(msg.timestamp)}
                                    </div>
                                  </div>
                                </div>
                              )
                            })}
                          </React.Fragment>
                        ))
                      })() : (
                        <div className="text-main-grey-300">
                          No messages yet in this conversation.
                        </div>
                      )}
                    </div>

                    {/* Message input bar */}
                    <div className="flex items-center gap-3">
                      <input
                        type="text"
                        placeholder="Send a message..."
                        value={selectedConversationId ? (draftsByConversation?.[selectedConversationId] || '') : ''}
                        onChange={(e) => {
                          if (!selectedConversationId) return
                          const next = e.target.value
                          setDraftsByConversation((prev) => ({ ...(prev || {}), [selectedConversationId]: next }))
                        }}
                        className="flex-1 px-3 py-2 border-2 border-main-grey-100 rounded-md text-sm text-main-grey-300 bg-main-white focus:outline-none focus:border-main-blue-300"
                      />
                      <button
                        className="px-4 py-2 rounded-md bg-main-blue-400 text-main-white text-sm font-medium hover:opacity-90 transition-opacity"
                        onClick={() => {
                          if (!selectedConversationId) return
                          const draft = (draftsByConversation?.[selectedConversationId] || '').trim()
                          if (!draft) return

                          const newMsg = {
                            id: `local-${Date.now()}`,
                            isFromUser: true,
                            text: draft,
                            timestamp: new Date()
                          }

                          setMessagesByConversation((prev) => {
                            const next = { ...(prev || {}) }
                            const existing = Array.isArray(next[selectedConversationId]) ? next[selectedConversationId] : []
                            next[selectedConversationId] = [...existing, newMsg]
                            return next
                          })

                          setDraftsByConversation((prev) => ({ ...(prev || {}), [selectedConversationId]: '' }))
                        }}
                      >
                        Send
                      </button>
                    </div>
                  </div>
                </div>
              )
            }

            // Default: full width header + list
            return (
              <div className="flex flex-col flex-1 overflow-hidden">
                {renderMessagesHeader(true)}
                {list}
              </div>
            )
          })()
        ) : (
          <div className="flex-1 overflow-y-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {temp_announcements.map((announcement) => (
                <AnnouncementCard key={announcement.id} announcement={announcement} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminCommunication