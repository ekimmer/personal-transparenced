/**
 * Parent Invite Step 2: Your Information
 */
import { useState } from 'react'
import rightArrowIcon from '../../../../assets/layouticons/RightArrow.svg'

export default function Step2YourInfo({ data, stepNumber, isLastStep, onNext, onBack, emailPreFilled }) {
  const [fullName, setFullName] = useState(data?.fullName ?? '')
  const [email, setEmail] = useState(data?.email ?? '')
  const emailReadOnly = !!emailPreFilled

  const isValid = fullName.trim().length > 0 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())

  const handleNext = () => {
    if (!isValid) return
    onNext({ fullName: fullName.trim(), email: email.trim() })
  }

  return (
    <div className="min-h-[200px] bg-main-white rounded-xl py-4 px-6 font-inter">
      <p className="text-main-grey-400 font-medium text-center text-lg mt-3">Enter your details.</p>
      <div className="flex flex-col gap-4 mt-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="parentInvite-fullName" className="text-main-grey-400 font-medium text-sm">
            Full Name<span className="text-parent-400"> *</span>
          </label>
          <input
            type="text"
            id="parentInvite-fullName"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Enter your full name"
            className="h-10 w-full p-2 rounded-md border border-2 border-main-grey-100"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="parentInvite-email" className="text-main-grey-400 font-medium text-sm">
            Email<span className="text-parent-400"> *</span>
          </label>
          <input
            type="email"
            id="parentInvite-email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="parent@example.com"
            readOnly={emailReadOnly}
            className={`h-10 w-full p-2 rounded-md border border-2 border-main-grey-100 ${emailReadOnly ? 'bg-main-grey-100/30' : ''}`}
          />
          {emailReadOnly && (
            <p className="text-main-grey-400 text-xs">This email was used for your invitation.</p>
          )}
        </div>
      </div>
      <div className="flex gap-3 mt-8 mb-3 justify-between">
        <button
          type="button"
          onClick={onBack}
          className="bg-main-white text-main-blue-400 border-2 border-main-blue-400 px-3 py-1 rounded-2xl flex items-center justify-center gap-3 cursor-pointer"
        >
          Back
        </button>
        <button
          type="button"
          onClick={handleNext}
          disabled={!isValid}
          className="bg-main-blue-400 text-white px-4 py-1 rounded-xl flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
          <img src={rightArrowIcon} alt="" className="w-2 h-3" style={{ filter: 'brightness(0) invert(1)' }} />
        </button>
      </div>
    </div>
  )
}
