import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../../contexts/AuthContext'
import Notification from '../../../components/Notification'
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
    emailNotifications: true,
    smsReminders: false,
    subjectsOrGoals: '',
    howDidYouHear: '',
    additionalNotes: '',
}

function isPasswordValid(pwd) {
    if (!pwd || pwd.length < 8) return false
    return /[A-Z]/.test(pwd) && /[a-z]/.test(pwd) && /[0-9]/.test(pwd) && /[^A-Za-z0-9]/.test(pwd)
}

export default function GetStarted() {
    const { signup } = useAuth()
    const [step, setStep] = useState(5)
    const [formData, setFormData] = useState(initialFormData)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [success, setSuccess] = useState(false)

    const [showNotification, setShowNotification] = useState(false)
    const [notificationType, setNotificationType] = useState('success')
    const [notificationTitle, setNotificationTitle] = useState('')
    const [notificationMessage, setNotificationMessage] = useState('')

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
            // 1. Create auth account (useAuth)
            await signup({
                fullName: formData.fullName,
                email: formData.email,
                password: formData.password,
            })

            // 2. TODO: Connect profile/preferences to DB via your hooks, e.g.:
            // - useUserSettings().saveChanges({ phone, timezone, organizationName, ... })
            // - or a custom useGetStartedOnboarding() that writes to Supabase/API
            // Example shape to save (after user is created and you have userId):
            // await saveOnboardingProfile(userId, {
            //   role: formData.role,
            //   phone: formData.phone,
            //   timezone: formData.timezone,
            //   organizationName: formData.organizationName,
            //   emailNotifications: formData.emailNotifications,
            //   smsReminders: formData.smsReminders,
            //   subjectsOrGoals: formData.subjectsOrGoals,
            //   howDidYouHear: formData.howDidYouHear,
            //   additionalNotes: formData.additionalNotes,
            // })

            setSuccess(true)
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
