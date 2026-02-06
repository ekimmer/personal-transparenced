/**
 * Tutor Invite Step 1: Welcome
 * data.orgName, data.inviterName come from invite API (validated by token); data.email is invitee email.
 */
import rightArrowIcon from '../../../../assets/layouticons/RightArrow.svg'
import lightBulbIconUrl from '../../../../assets/layouticons/LightBulb.svg'

export default function Step1Welcome({ data, stepNumber, isLastStep, onNext, onBack }) {
  const orgName = data?.orgName ?? '—'
  const inviterName = data?.inviterName ?? '—'
  const email = data?.email ?? '—'

  return (
    <div className="min-h-[200px] bg-main-white rounded-xl py-4 px-6 font-inter">
      <h2 className="text-main-grey-400 font-semibold text-xl text-center mt-3">
        Welcome to the Team!
      </h2>
      <p className="text-main-grey-400 text-center text-md mt-2">
        You&apos;ve been invited as a tutor. Let&apos;s get your account set up.
      </p>

      <div className="mt-8 rounded-lg border border-main-grey-200 px-4 py-3">
        <h3 className="text-main-grey-400 font-medium text-sm mb-2">Organization</h3>
        <div className="flex flex-col gap-1">
          <p className="text-main-grey-400 text-sm">Name: {orgName}</p>
          <p className="text-main-grey-400 text-sm">Invited By: {inviterName}</p>
          <p className="text-main-grey-400 text-sm">Your Email: {email}</p>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-4 rounded-lg border border-main-grey-200 p-3">
        <img src={lightBulbIconUrl} alt="" className="w-6 h-6 flex-shrink-0" />
        <p className="text-main-grey-400 text-sm flex-1 min-w-0">
          We&apos;ll walk you through setting up your profile, choosing your subjects and grade levels, and configuring your availability.
        </p>
      </div>

      <div className="flex gap-3 mt-8 mb-3 justify-end">
        <button
          type="button"
          onClick={onNext}
          className="bg-tutor-400 text-white px-4 py-1 rounded-xl flex items-center justify-center gap-3 cursor-pointer"
        >
          Next
          <img src={rightArrowIcon} alt="" className="w-2 h-3" style={{ filter: 'brightness(0) invert(1)' }} />
        </button>
      </div>
    </div>
  )
}
