/**
 * Parent Invite Step 1: Welcome
 */
import rightArrowIcon from '../../../../assets/layouticons/RightArrow.svg'

export default function Step1Welcome({ data, stepNumber, isLastStep, onNext, onBack }) {
  return (
    <div className="min-h-[200px] bg-main-white rounded-xl py-4 px-6 font-inter">
      <p className="text-main-grey-400 font-medium text-center text-lg mt-3">
        You&apos;ve been invited to join as a parent. Let&apos;s get you set up.
      </p>
      <div className="flex gap-3 mt-8 mb-3 justify-end">
        <button
          type="button"
          onClick={onNext}
          className="bg-main-blue-400 text-white px-4 py-1 rounded-xl flex items-center justify-center gap-3 cursor-pointer"
        >
          Next
          <img src={rightArrowIcon} alt="" className="w-2 h-3" style={{ filter: 'brightness(0) invert(1)' }} />
        </button>
      </div>
    </div>
  )
}
