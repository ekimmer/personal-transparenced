/**
 * GetStarted Step 4: Add Administrators
 */
import { useState } from 'react'
import rightArrowIcon from '../../../../assets/layouticons/RightArrow.svg'
import lightBulbIconUrl from '../../../../assets/layouticons/LightBulb.svg'
import plusCircledIconUrl from '../../../../assets/buttonicons/PlusCircled.svg'
import cancelIconUrl from '../../../../assets/buttonicons/Cancel.svg'
import { isValidEmail } from './stepValidators'

export default function Step4AddAdministrators({ data, stepNumber, isLastStep, onNext, onBack, onSubmit, isSubmitting }) {
  const [addedAdmins, setAddedAdmins] = useState(data?.addedAdministrators ?? [])
  const [addEmail, setAddEmail] = useState('')

  const handleAdd = () => {
    const trimmed = addEmail?.trim()
    if (trimmed === '') return
    setAddedAdmins((prev) => [...prev, trimmed])
    setAddEmail('')
  }

  const handleRemove = (index) => {
    setAddedAdmins((prev) => prev.filter((_, i) => i !== index))
  }

  const handleNext = () => onNext({ addedAdministrators: addedAdmins })

  return (
    <div className="min-h-[200px] bg-main-white rounded-xl py-4 px-6 font-inter">
      <h2 className="text-main-grey-400 font-medium text-lg mt-3 text-center px-4">
        Add administrators to help manage your tutoring organization.
      </h2>
      <p className="text-main-grey-400 text-md mt-2 text-center px-4">
        You may skip this step and add them later.
      </p>

      {/* Info box: LightBulb + text */}
      <div className="mt-6 flex items-center gap-4 rounded-lg border border-main-grey-200 p-2">
        <img
          src={lightBulbIconUrl}
          alt=""
          className="w-6 h-6 flex-shrink-0 ml-2"
        />
        <p className="text-main-grey-400 text-sm flex-1 min-w-0 text-center">
          You are the master admin/owner. You'll be able to manage all Administrators and transfer ownership later if needed.
        </p>
      </div>

      {/* Add Administrator row */}
      <div className="mt-8 flex flex-col gap-2">
        <label htmlFor="addAdministrator" className="text-main-grey-400 font-medium text-md">
          Add Administrator
        </label>
        <div className="flex flex-col sm:flex-row gap-3 w-full items-center">
          <input
            type="email"
            id="addAdministrator"
            value={addEmail}
            onChange={(e) => setAddEmail(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAdd())}
            placeholder="admin@example.com"
            className="w-full sm:w-4/5 h-10 px-3 rounded-md border-1 border-main-grey-100 text-main-grey-300 text-sm focus:outline-none focus:border-admin-400"
          />
          <button
            type="button"
            onClick={handleAdd}
            disabled={!isValidEmail(addEmail)}
            className={`w-full sm:w-1/5 h-10 rounded-xl border-2 border-admin-400 text-admin-400 flex items-center justify-center gap-2 text-sm font-medium transition-opacity ${!isValidEmail(addEmail) ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-90 cursor-pointer'}`}
          >
            <img src={plusCircledIconUrl} alt="" className="w-4 h-4" />
            Add
          </button>
        </div>
      </div>

      {/* Added Admins list */}
      {addedAdmins.length > 0 && (
        <div className="mt-6 flex flex-col gap-2">
          <h3 className="text-main-grey-400 font-medium text-sm">Added Admins</h3>
          <div className="flex flex-col gap-2">
            {addedAdmins.map((email, index) => (
              <div
                key={`${email}-${index}`}
                className="w-full flex items-center justify-between gap-3 rounded-md border border-main-grey-300 px-3 py-2"
              >
                <span className="text-main-blue-400 text-sm truncate min-w-0 flex-1">{email}</span>
                <button
                  type="button"
                  onClick={() => handleRemove(index)}
                  className="flex-shrink-0 p-1 rounded hover:opacity-80 transition-opacity cursor-pointer"
                  aria-label={`Remove ${email}`}
                >
                  <img src={cancelIconUrl} alt="" className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-col-reverse sm:flex-row gap-3 mt-8 mb-3 justify-between">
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
          className="w-full sm:w-auto bg-main-blue-400 text-white px-4 py-1 rounded-xl flex items-center justify-center gap-3 cursor-pointer"
        >
          Next
          <img src={rightArrowIcon} alt="" className="w-2 h-3" style={{ filter: 'brightness(0) invert(1)' }} />
        </button>
      </div>
    </div>
  )
}
