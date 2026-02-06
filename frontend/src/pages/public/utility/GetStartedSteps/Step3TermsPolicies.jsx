/**
 * GetStarted Step 3: Terms & Policies
 */
import { useState } from 'react'
import rightArrowIcon from '../../../../assets/layouticons/RightArrow.svg'
import checkboxUncheckedUrl from '../../../../assets/layouticons/Checkbox-unchecked.svg'
import checkboxCheckedUrl from '../../../../assets/layouticons/Checkbox-checked.svg'

const TERMS_SCROLLBAR_STYLE = `
  .terms-box::-webkit-scrollbar { width: 8px; }
  .terms-box::-webkit-scrollbar-track { background: transparent; }
  .terms-box::-webkit-scrollbar-thumb { background: var(--color-main-blue-200, #ABBBCF); border-radius: 4px; }
  .terms-box { scrollbar-color: var(--color-main-blue-200, #ABBBCF) transparent; }
`

const PLACEHOLDER_TERMS = `
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

Section 1 - Terms of Service: By using this service you agree to the following conditions. We reserve the right to modify these terms at any time. Your continued use constitutes acceptance.

Section 2 - Privacy Policy: We collect and process information as described in our full privacy policy. Data is stored securely and used only for the purposes stated. You may request access or deletion of your data at any time.

Section 3 - Acceptable Use: You agree not to misuse the platform. Prohibited activities include but are not limited to: harassment, spam, illegal content, or circumventing security measures.
`

export default function Step3TermsPolicies({ data, stepNumber, isLastStep, onNext, onBack, onSubmit, isSubmitting }) {
  const [agreed, setAgreed] = useState(!!data?.termsAgreed)

  const isValid = agreed

  const handleNext = () => {
    if (!isValid) return
    onNext({ termsAgreed: true })
  }

  return (
    <div className="min-h-[200px] bg-main-white rounded-xl py-4 px-6 font-inter">
      <style>{TERMS_SCROLLBAR_STYLE}</style>
      <p className="text-main-grey-400 font-medium text-center text-lg mt-3 px-4">Please review and accept our terms and policies to continue.</p>

      {/* Scrollable terms box */}
      <div
        className="terms-box mt-6 rounded-lg border-2 border-main-grey-100 overflow-y-auto px-4 py-3 text-main-grey-400 text-sm"
        style={{ height: '220px' }}
      >
        <h3 className="text-main-grey-400 font-semibold text-base mb-3 top-0 bg-main-white pb-1">Terms of Services & Privacy Policy</h3>
        <div className="whitespace-pre-line">{PLACEHOLDER_TERMS.trim()}</div>
      </div>

      {/* Checkbox line */}
      <button
        type="button"
        onClick={() => setAgreed((a) => !a)}
        className="flex items-center gap-3 mt-4 w-full text-left cursor-pointer group"
        aria-checked={agreed}
        role="checkbox"
      >
        <img
          src={agreed ? checkboxCheckedUrl : checkboxUncheckedUrl}
          alt=""
          className="w-5 h-5 flex-shrink-0"
        />
        <span className="text-main-grey-400 text-sm">I have read and agree to the Terms of Services & Privacy Policy.<span className="text-parent-400"> * </span></span>
      </button>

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
