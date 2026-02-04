/**
 * GetStarted Step 6: Confirmation
 */
import rightArrowIcon from '../../../../assets/layouticons/RightArrow.svg'

const boxClass = 'border border-main-blue-300 text-main-blue-400 rounded-lg px-4 py-3'
const cardClass = 'w-full rounded-md border border-main-grey-300 px-3 py-2 text-main-blue-400 text-sm'

export default function Step6Confirmation({ data, stepNumber, isLastStep, onBack, onSubmit, isSubmitting }) {
  const fullName = data?.fullName ?? ''
  const email = data?.email ?? ''
  const organizationName = data?.organizationName ?? ''
  const addedAdministrators = data?.addedAdministrators ?? []
  const addedTutors = data?.addedTutors ?? []

  const adminCount = addedAdministrators.length
  const tutorCount = addedTutors.length

  const handleRemoveAdmin = (index) => {
    onUpdateFormData?.({
      addedAdministrators: addedAdministrators.filter((_, i) => i !== index),
    })
  }

  const handleRemoveTutor = (index) => {
    onUpdateFormData?.({
      addedTutors: addedTutors.filter((_, i) => i !== index),
    })
  }

  return (
    <div className="min-h-[200px] bg-main-white rounded-xl py-4 px-6 font-inter">
      <h2 className="text-main-grey-400 font-medium text-lg mt-3 text-center px-4">
        Review your organization setup and choose to send invitations now or save as a draft.
      </h2>

      {/* Your Account */}
      <div className={`mt-6 flex flex-col gap-2 ${boxClass}`}>
        <h3 className="font-medium text-main-blue-400">Your Account</h3>
        <div className="flex flex-col gap-1 text-main-blue-400 text-sm">
          <p>{fullName}</p>
          <p>{email}</p>
          <p>Role: Master admin/owner</p>
        </div>
      </div>

      {/* Organization */}
      <div className={`mt-4 flex flex-col gap-2 ${boxClass}`}>
        <h3 className="font-medium text-main-blue-400">Organization</h3>
        <p className="text-main-blue-400 text-sm">Name: {organizationName}</p>
      </div>

      {/* Administrators */}
      <div className={`mt-4 flex flex-col gap-2 ${boxClass}`}>
        <h3 className="font-medium text-main-blue-400">Administrators</h3>
        {adminCount === 0 ? (
          <p className="text-main-blue-400 text-sm">No additional administrators added</p>
        ) : (
          <>
            <p className="text-main-blue-400 text-sm">
              {adminCount} administrator{adminCount !== 1 ? 's' : ''} ready to be invited
            </p>
            <div className="flex flex-col gap-2 mt-1">
              {addedAdministrators.map((adminEmail, index) => (
                <div key={`${adminEmail}-${index}`} className={cardClass}>
                  <span className="truncate block">{adminEmail}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Tutors */}
      <div className={`mt-4 flex flex-col gap-2 ${boxClass}`}>
        <h3 className="font-medium text-main-blue-400">Tutors</h3>
        {tutorCount === 0 ? (
          <p className="text-main-blue-400 text-sm">No additional tutors added</p>
        ) : (
          <>
            <p className="text-main-blue-400 text-sm">
              {tutorCount} tutor{tutorCount !== 1 ? 's' : ''} ready to be invited
            </p>
            <div className="flex flex-col gap-2 mt-1">
              {addedTutors.map((tutor, index) => (
                <div
                  key={`${tutor.email ?? ''}-${tutor.name ?? ''}-${index}`}
                  className={cardClass}
                >
                  <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                    {tutor.name && <span className="truncate block">{tutor.name}</span>}
                    {tutor.email && <span className="truncate block opacity-90">{tutor.email}</span>}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveTutor(index)}
                    className="flex-shrink-0 p-1 rounded hover:opacity-80 transition-opacity cursor-pointer"
                    aria-label={`Remove ${tutor.name || tutor.email}`}
                  >
                    <img src={cancelIconUrl} alt="" className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="flex gap-3 mt-8 mb-3 justify-between">
        <button
          type="button"
          onClick={onBack}
          className="bg-main-white text-main-blue-400 border-2 border-main-blue-400 px-3 py-1 rounded-2xl flex items-center justify-center gap-3 cursor-pointer"
        >
          Previous
        </button>
        <button
          type="button"
          onClick={onSubmit}
          disabled={isSubmitting}
          className="bg-main-blue-400 text-main-white px-4 py-1 rounded-xl flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            'Creating account...'
          ) : (
            <>
              Create account
              <img src={rightArrowIcon} alt="" className="w-2 h-3" style={{ filter: 'brightness(0) invert(1)' }} />
            </>
          )}
        </button>
      </div>
    </div>
  )
}
