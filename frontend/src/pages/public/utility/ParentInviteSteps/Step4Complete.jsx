/**
 * Parent Invite Step 4: Complete
 */
import rightArrowIcon from '../../../../assets/layouticons/RightArrow.svg'

export default function Step4Complete({ data, stepNumber, isLastStep, onBack, onSubmit, isSubmitting }) {
  return (
    <div className="min-h-[200px] bg-main-white rounded-xl py-4 px-6 font-inter">
      <p className="text-main-grey-400 font-medium text-center text-lg mt-3">Review your information and complete setup.</p>
      <div className="mt-6 rounded-lg border border-main-grey-300 px-4 py-3 text-main-grey-400 text-sm space-y-1">
        <p><span className="font-medium">Name:</span> {data?.fullName ?? '—'}</p>
        <p><span className="font-medium">Email:</span> {data?.email ?? '—'}</p>
      </div>
      <div className="flex gap-3 mt-8 mb-3 justify-between">
        <button type="button" onClick={onBack} className="bg-main-white text-main-blue-400 border-2 border-main-blue-400 px-3 py-1 rounded-2xl flex items-center justify-center gap-3 cursor-pointer">Back</button>
        <button type="button" onClick={onSubmit} disabled={isSubmitting} className="bg-main-blue-400 text-main-white px-4 py-1 rounded-xl flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
          {isSubmitting ? 'Completing...' : 'Complete setup'}
          <img src={rightArrowIcon} alt="" className="w-2 h-3" style={{ filter: 'brightness(0) invert(1)' }} />
        </button>
      </div>
    </div>
  )
}
