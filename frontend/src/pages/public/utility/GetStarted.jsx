import { useEffect, useState } from 'react'
import { useUser } from '../../../contexts/UserContext'
import Notification from '../../../components/Notification'
import apiClient from '../../../services/apiClient'
import {
    Step1PersonalInfo,
    Step2OrganizationSetup,
    Step3TermsPolicies,
    Step4AddAdministrators,
    Step5AddTutors,
    Step6Confirmation,
} from './GetStartedSteps'
const STEPS = [
    { id: 1, title: 'Personal Information', component: Step1PersonalInfo },
    { id: 2, title: 'Organization Setup', component: Step2OrganizationSetup },
    { id: 3, title: 'Terms & Policies', component: Step3TermsPolicies },
    { id: 4, title: 'Add Administrators', component: Step4AddAdministrators },
    { id: 5, title: 'Add Tutors', component: Step5AddTutors },
    { id: 6, title: 'Confirmation', component: Step6Confirmation },
]

const initialFormData = {
    role: '',
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    timezone: '',
    organizationName: '',
    termsAgreed: false,
    addedAdministrators: [],
    addedTutors: [],
    emailNotifications: true,
    smsReminders: false,
    subjectsOrGoals: '',
    howDidYouHear: '',
    additionalNotes: '',
}

const PENDING_ONBOARDING_KEY = 'pending_onboarding_form_v1'
const buildSafeOnboardingDraft = (formData = {}) => ({
    role: formData.role || '',
    fullName: formData.fullName || '',
    email: formData.email || '',
    phone: formData.phone || '',
    timezone: formData.timezone || '',
    organizationName: formData.organizationName || '',
    termsAgreed: Boolean(formData.termsAgreed),
    addedAdministrators: Array.isArray(formData.addedAdministrators) ? formData.addedAdministrators : [],
    addedTutors: Array.isArray(formData.addedTutors) ? formData.addedTutors : [],
    emailNotifications: formData.emailNotifications !== false,
    smsReminders: Boolean(formData.smsReminders),
    subjectsOrGoals: formData.subjectsOrGoals || '',
    howDidYouHear: formData.howDidYouHear || '',
    additionalNotes: formData.additionalNotes || '',
})

export default function GetStarted() {
    const { user, signup } = useUser()
    const [step, setStep] = useState(1)
    const [formData, setFormData] = useState(initialFormData)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [success, setSuccess] = useState(false)

    const [showNotification, setShowNotification] = useState(false)
    const [notificationType, setNotificationType] = useState('success')
    const [notificationTitle, setNotificationTitle] = useState('')
    const [notificationMessage, setNotificationMessage] = useState('')

    useEffect(() => {
        if (!user) return
        const raw = localStorage.getItem(PENDING_ONBOARDING_KEY)
        if (!raw) return
        try {
            const parsed = JSON.parse(raw)
            setFormData((prev) => ({ ...prev, ...parsed }))
            notify('success', 'Welcome back', 'We restored your onboarding details. Continue where you left off.')
            localStorage.removeItem(PENDING_ONBOARDING_KEY)
        } catch {
            localStorage.removeItem(PENDING_ONBOARDING_KEY)
        }
    }, [user])

    const handleCloseNotification = () => setShowNotification(false)

    const notify = (type, title, message) => {
        setNotificationType(type)
        setNotificationTitle(title)
        setNotificationMessage(message)
        setShowNotification(true)
    }

    const handleStepNext = (stepData) => {
        setFormData((prev) => ({ ...prev, ...stepData }))
        setStep((s) => s + 1)
    }

    const handleStepBack = () => {
        setStep((s) => s - 1)
    }

    const handleUpdateFormData = (partial) => {
        setFormData((prev) => ({ ...prev, ...partial }))
    }

    const handleSubmit = async () => {
        setIsSubmitting(true)
        try {
            let actingUser = user || null
            if (!actingUser) {
                localStorage.setItem(PENDING_ONBOARDING_KEY, JSON.stringify(buildSafeOnboardingDraft(formData)))
                const signUpResp = await signup({
                    fullName: formData.fullName,
                    email: formData.email,
                    password: formData.password,
                })
                if (signUpResp?.requiresEmailConfirmation) {
                    notify('info', 'Confirm your email', 'Account created. Use the email link to verify, then sign in to finish setup and send invites.')
                    return
                }
                actingUser = signUpResp?.user || null
                if (!actingUser) {
                    throw new Error('Account created but not signed in. Please sign in once to finish onboarding.')
                }
                localStorage.removeItem(PENDING_ONBOARDING_KEY)
            }

            const profilePayload = {
                email: formData.email || actingUser?.email || '',
                display_name: formData.fullName || actingUser?.user_metadata?.display_name || '',
                phone: formData.phone || '',
                organization_name: formData.organizationName || '',
                time_zone: formData.timezone || '',
                profile_complete: true,
            }
            const profileResponse = await apiClient.request('/api/user', {
                method: 'PUT',
                body: JSON.stringify(profilePayload),
            })
            if (profileResponse.error) {
                throw new Error(profileResponse.error.message || 'Could not save profile')
            }

            const onboardingResponse = await apiClient.request('/api/onboarding/admin', {
                method: 'POST',
                body: JSON.stringify({ organizationName: formData.organizationName }),
            })
            let orgId = onboardingResponse.data?.orgId
            if (onboardingResponse.error) {
                if (onboardingResponse.error.status === 409) {
                    const currentUserResp = await apiClient.request('/api/user', { method: 'GET' })
                    orgId = currentUserResp.data?.org_id
                    if (!orgId) {
                        throw new Error('User is already in an organization, but org could not be resolved')
                    }
                    notify('info', 'Organization already exists', 'Using your existing organization and continuing with invites.')
                } else {
                    throw new Error(onboardingResponse.error.message || 'Could not create organization')
                }
            }

            if (orgId) {
                const adminEmails = (formData.addedAdministrators || [])
                    .map((email) => (email || '').trim().toLowerCase())
                    .filter(Boolean)
                const tutorEmails = (formData.addedTutors || [])
                    .map((entry) => (entry?.email || '').trim().toLowerCase())
                    .filter(Boolean)

                const inviteRequests = [
                    ...adminEmails.map((email) => ({ email, role: 'admin' })),
                    ...tutorEmails.map((email) => ({ email, role: 'tutor' })),
                ]

                for (const invite of inviteRequests) {
                    const inviteResp = await apiClient.request('/api/invites', {
                        method: 'POST',
                        body: JSON.stringify({
                            orgId,
                            email: invite.email,
                            role: invite.role,
                            expiresInHours: 72,
                        }),
                    })
                    if (inviteResp.error) {
                        notify('error', 'Invite creation issue', `Could not create invite for ${invite.email}. You can add them later.`)
                    }
                }
            }

            setSuccess(true)
            notify('success', 'Onboarding complete', 'Your organization has been set up successfully.')
        } catch (err) {
            notify('error', 'Something went wrong', err.message || 'Could not create your account. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    const currentStepConfig = STEPS[step - 1]
    const CurrentStepComponent = currentStepConfig.component
    const isLastStep = step === 6

    return (
        <div className="font-inter min-h-screen select-none bg-[#F5FBFF]">
            <style>{` html { scroll-behavior: smooth; } `}</style>
            <div className="min-h-[65vh] flex flex-col items-center pt-12 pb-6 px-6">
                <div className="w-full max-w-lg">
                    {/* Upper part: step badge, title, progress bar — fixed distance from top */}
                    <div className="flex flex-col items-center space-y-6 mb-8 flex-shrink-0">
                        <div className="w-fit border-2 border-main-blue-400 rounded-2xl px-4 py-1 text-center">
                            <span className="text-md font-medium text-main-blue-400">
                                Step {step} of 6
                            </span>
                        </div>
                        <h1 className="text-xl font-semibold text-main-blue-400 text-center">
                            {currentStepConfig.title}
                        </h1>
                        <div className="w-full h-5 rounded-full border-1 border-main-blue-100 overflow-hidden bg-main-white">
                            <div
                                className={`h-full rounded-l-full ${isLastStep ? 'rounded-r-full' : ''} bg-main-blue-300 transition-all duration-300`}
                                style={{ width: `${(step / 6) * 100}%` }}
                            />
                        </div>
                    </div>

                    <CurrentStepComponent
                        key={step}
                        data={formData}
                        stepNumber={step}
                        isLastStep={isLastStep}
                        onNext={handleStepNext}
                        onBack={handleStepBack}
                        onSubmit={handleSubmit}
                        isSubmitting={isSubmitting}
                        onUpdateFormData={handleUpdateFormData}
                        success={success}
                    />
                </div>
            </div>

            <Notification
                show={showNotification}
                type={notificationType}
                title={notificationTitle}
                message={notificationMessage}
                position="top-left"
                duration={5000}
                onClose={handleCloseNotification}
            />
        </div>
    )
}
