/**
 * Parent Invite Step 3: Create Password
 */
import { useState } from 'react'
import rightArrowIcon from '../../../../assets/layouticons/RightArrow.svg'

export default function Step3CreatePassword({ data, stepNumber, isLastStep, onNext, onBack }) {
  const [password, setPassword] = useState(data?.password ?? '')
  const [confirmPassword, setConfirmPassword] = useState(data?.confirmPassword ?? '')
  const isValid = password.length >= 8 && password === confirmPassword

  const handleNext = () => {
    if (!isValid) return
    onNext({ password, confirmPassword })
  }

  return (
    <div className="min-h-[200px] bg-main-white rounded-xl py-4 px-6 font-inter">
      <p className="text-main-grey-400 font-medium text-center text-lg mt-3">Create a secure password.</p>
      <div className="flex flex-col gap-4 mt-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="parentInvite-password" className="text-main-grey-400 font-medium text-sm">
            Password<span className="text-parent-400"> *</span>
          </label>
          <input type="password" id="parentInvite-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Minimum 8 characters" className="h-10 w-full p-2 rounded-md border border-2 border-main-grey-100" />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="parentInvite-confirmPassword" className="text-main-grey-400 font-medium text-sm">
            Confirm Password<span className="text-parent-400"> *</span>
          </label>
          <input type="password" id="parentInvite-confirmPassword" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirm your password" className="h-10 w-full p-2 rounded-md border border-2 border-main-grey-100" />
          {password && confirmPassword && password !== confirmPassword && (
            <p className="text-xs text-main-grey-400">Passwords must match</p>
          )}
        </div>
      </div>
      <div className="flex gap-3 mt-8 mb-3 justify-between">
        <button type="button" onClick={onBack} className="bg-main-white text-main-blue-400 border-2 border-main-blue-400 px-3 py-1 rounded-2xl flex items-center justify-center gap-3 cursor-pointer">Back</button>
        <button type="button" onClick={handleNext} disabled={!isValid} className="bg-main-blue-400 text-white px-4 py-1 rounded-xl flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
          Next
          <img src={rightArrowIcon} alt="" className="w-2 h-3" style={{ filter: 'brightness(0) invert(1)' }} />
        </button>
      </div>
    </div>
  )
}
