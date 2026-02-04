/**
 * GetStarted Step 1: Personal Information
 * Manages its own state; on Next submits data up to parent.
 */
import { useState } from 'react'
import { isStep1Valid } from './stepValidators'
import rightArrowIcon from '../../../../assets/layouticons/RightArrow.svg'

export default function Step1PersonalInfo({ data, onNext }) {
  const [fullName, setFullName] = useState(data?.fullName ?? '')
  const [email, setEmail] = useState(data?.email ?? '')

  const isValid = isStep1Valid({ fullName, email })

  const handleNext = () => {
    if (!isValid) return
    onNext({ fullName: fullName.trim(), email: email.trim() })
  }

  return (
    <div className="min-h-[200px] bg-main-white rounded-xl p-4 font-inter">
      <p className="text-main-grey-400 font-medium text-center text-lg mt-3">Let's start by setting up your account.</p>
      <div className="flex flex-col gap-6 mt-8">
        <div className="flex flex-col gap-2 px-2">
          <label htmlFor="fullName" className="text-main-grey-400 font-medium text-sm">Full Name<span className="text-parent-400"> * </span></label>
          <input
            type="text"
            id="fullName"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Enter your full name"
            className="h-10 w-full p-2 rounded-md border border-2 border-main-grey-100"
          />
        </div>
        <div className="flex flex-col gap-2 px-2">
          <label htmlFor="email" className="text-main-grey-400 font-medium text-sm">Email Address<span className="text-parent-400"> * </span></label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="h-10 w-full p-2 rounded-md border border-2 border-main-grey-100"
          />
        </div>
      </div>

      <div className="flex gap-3 mt-8 mb-3 px-2 justify-end">
        <button
          type="button"
          onClick={handleNext}
          disabled={!isValid}
          className="bg-main-blue-400 text-white px-4 py-1 rounded-xl flex items-center justify-center gap-3 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
        >
          Next
          <img src={rightArrowIcon} alt="" className="w-2 h-3" style={{ filter: 'brightness(0) invert(1)' }} />
        </button>
      </div>
    </div>
  )
}
