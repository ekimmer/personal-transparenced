/**
 * GetStarted Step 2: Organization Setup
 */
import { useState } from 'react'
import { isStep2Valid } from './stepValidators'
import rightArrowIcon from '../../../../assets/layouticons/RightArrow.svg'
import visibilityIconUrl from '../../../../assets/layouticons/Visibility.svg'

export default function Step2OrganizationSetup({ data, stepNumber, isLastStep, onNext, onBack, onSubmit, isSubmitting }) {
  const [organization, setOrganization] = useState(data?.organizationName ?? '')
  const [password, setPassword] = useState(data?.password ?? '')
  const [confirmPassword, setConfirmPassword] = useState(data?.confirmPassword ?? '')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const isValid = isStep2Valid({ organizationName: organization, password, confirmPassword })

  const handleNext = () => {
    if (!isValid) return
    onNext({
      organizationName: organization.trim(),
      password,
      confirmPassword,
    })
  }

  return (
    <div className="min-h-[200px] bg-main-white rounded-xl p-4 font-inter">
      <p className="text-main-grey-400 font-medium text-center text-lg mt-3 px-4 md:px-10">Set up your tutoring organization and create a secure password.</p>
      <div className="flex flex-col gap-6 mt-8">
        <div className="flex flex-col gap-2 px-2">
          <label htmlFor="organization" className="text-main-grey-400 font-medium text-sm">Organization<span className="text-parent-400"> * </span></label>
          <input
            type="text"
            id="organization"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Enter your organization name"
            className="h-10 w-full p-2 rounded-md border border-2 border-main-grey-100"
          />
        </div>
        <div className="flex flex-col gap-2 px-2">
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="text-main-grey-400 font-medium text-sm">Password<span className="text-parent-400"> * </span></label>
            {password && password.length < 8 && (
              <span className="text-xs text-red-500">Minimum 8 characters</span>
            )}
          </div>
          <div className="relative h-10 w-full rounded-md border-2 border-main-grey-100 flex items-center">
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 8 characters"
              className="h-full w-full p-2 pr-10 rounded-md border-0 bg-transparent focus:outline-none focus:ring-0"
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded hover:opacity-80 flex items-center justify-center text-main-grey-300"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              <img src={visibilityIconUrl} alt="" className="w-5 h-5 cursor-pointer" />
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-2 px-2">
          <div className="flex items-center justify-between">
            <label htmlFor="confirmPassword" className="text-main-grey-400 font-medium text-sm">Confirm Password<span className="text-parent-400"> * </span></label>
            {password && confirmPassword && password !== confirmPassword && (
              <span className="text-xs text-red-500">Passwords must match</span>
            )}
          </div>
          <div className="relative h-10 w-full rounded-md border-2 border-main-grey-100 flex items-center">
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Minimum 8 characters"
              className="h-full w-full p-2 pr-10 rounded-md border-0 bg-transparent focus:outline-none focus:ring-0"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((s) => !s)}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded hover:opacity-80 flex items-center justify-center text-main-grey-300"
              aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
            >
              <img src={visibilityIconUrl} alt="" className="w-5 h-5 cursor-pointer" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col-reverse sm:flex-row gap-3 mt-8 mb-3 px-2 justify-between">
        <button
          type="button"
          onClick={onBack}
          className="w-full sm:w-auto bg-main-white text-main-blue-400 border-2 border-main-blue-400 px-3 py-1 rounded-2xl flex items-center justify-center gap-3 cursor-pointer"
        >
          Previous
        </button>
        <button
          type="button"
          onClick={handleNext}
          disabled={!isValid}
          className="w-full sm:w-auto bg-main-blue-400 text-white px-4 py-1 rounded-xl flex items-center justify-center gap-3 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
        >
          Next
          <img src={rightArrowIcon} alt="" className="w-2 h-3" style={{ filter: 'brightness(0) invert(1)' }} />
        </button>
      </div>
    </div>
  )
}
