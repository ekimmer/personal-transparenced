/**
 * Invite accept: Parent (4-step flow)
 *
 * URL: /invite/accept/parent/:token  (optional ?email= to prefill invitee email)
 * Invite details (orgName, inviterName, email) are loaded from backend by token; see services/inviteService.js (fake) until real API.
 */
import { useState, useEffect } from 'react'
import { useParams, useSearchParams, useNavigate } from 'react-router-dom'
import { getInviteByToken, consumeInvite } from '../../../services/inviteService'
import {
  Step1Welcome,
  Step2YourInfo,
  Step3CreatePassword,
  Step4Complete,
} from './ParentInviteSteps'

const STEPS = [
  { id: 1, title: 'Welcome', component: Step1Welcome },
  { id: 2, title: 'Your Information', component: Step2YourInfo },
  { id: 3, title: 'Create Password', component: Step3CreatePassword },
  { id: 4, title: 'Complete', component: Step4Complete },
]

export default function InviteAcceptParent() {
  const { token } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const emailFromQuery = searchParams.get('email') ?? ''

  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    fullName: '',
    email: emailFromQuery,
    password: '',
    confirmPassword: '',
    orgName: '',
    inviterName: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [inviteLoading, setInviteLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    setInviteLoading(true)
    getInviteByToken(token, 'parent')
      .then((invite) => {
        if (cancelled) return
        setFormData((prev) => ({
          ...prev,
          orgName: invite.orgName ?? prev.orgName,
          inviterName: invite.inviterName ?? prev.inviterName,
          email: emailFromQuery || invite.email || prev.email,
          fullName: invite.fullName ?? prev.fullName,
        }))
      })
      .finally(() => {
        if (!cancelled) setInviteLoading(false)
      })
    return () => { cancelled = true }
  }, [token, emailFromQuery])

  const handleStepNext = (stepData) => {
    setFormData((prev) => ({ ...prev, ...stepData }))
    setStep((s) => s + 1)
  }

  const handleStepBack = () => {
    setStep((s) => s - 1)
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    setError('')
    try {
      await consumeInvite({
        inviteId: token,
        role: 'parent',
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
      })
      navigate('/login')
    } catch (err) {
      if (err?.status === 401) {
        localStorage.setItem('pending_invite_accept_v1', JSON.stringify({ inviteId: token, role: 'parent' }))
        navigate('/signup')
        return
      }
      setError(err.message || 'Could not accept invite')
    } finally {
      setIsSubmitting(false)
    }
  }

  const currentStepConfig = STEPS[step - 1]
  const CurrentStepComponent = currentStepConfig.component
  const isLastStep = step === 4

  return (
    <div className="font-inter min-h-screen select-none bg-[#F5FBFF]">
      <style>{` html { scroll-behavior: smooth; } `}</style>
      <div className="min-h-[65vh] flex flex-col items-center pt-12 pb-6 px-6">
        <div className="w-full max-w-lg">
          {/* Upper part: step badge, title, progress bar — parent-400 */}
          <div className="flex flex-col items-center space-y-6 mb-8 flex-shrink-0">
            <div className="w-fit border-2 border-parent-400 rounded-2xl px-4 py-1 text-center">
              <span className="text-md font-medium text-parent-400">
                Step {step} of 4
              </span>
            </div>
            <h1 className="text-xl font-semibold text-parent-400 text-center">
              {currentStepConfig.title}
            </h1>
            <div className="w-full h-5 rounded-full border-1 border-parent-400 overflow-hidden bg-main-white">
              <div
                className={`h-full rounded-l-full ${isLastStep ? 'rounded-r-full' : ''} bg-parent-400 transition-all duration-300`}
                style={{ width: `${(step / 4) * 100}%` }}
              />
            </div>
          </div>

          {error ? (
            <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          ) : null}
          {inviteLoading ? (
            <div className="min-h-[200px] bg-main-white rounded-xl py-8 px-6 font-inter text-main-grey-400 text-center">
              Loading invite…
            </div>
          ) : (
            <CurrentStepComponent
              key={step}
              data={formData}
              stepNumber={step}
              isLastStep={isLastStep}
              onNext={handleStepNext}
              onBack={handleStepBack}
              onSubmit={handleSubmit}
              isSubmitting={isSubmitting}
              emailPreFilled={!!(emailFromQuery || formData.email)}
            />
          )}
        </div>
      </div>
    </div>
  )
}
