/**
 * Tutor Invite Step 2: Tell us about yourself — name, email, password, subjects, experience, bio
 */
import { useState } from 'react'
import rightArrowIcon from '../../../../assets/layouticons/RightArrow.svg'

const SUBJECTS = ['Mathematics', 'English', 'Science', 'History', 'Spanish', 'French', 'Physics', 'Chemistry']
const EXPERIENCE_OPTIONS = ['Elementary (K-5)', 'Middle School (6-8)', 'High School (9-12)', 'College']

export default function Step2YourInfo({ data, stepNumber, isLastStep, onNext, onBack, emailPreFilled }) {
  const [fullName, setFullName] = useState(data?.fullName ?? '')
  const [email, setEmail] = useState(data?.email ?? '')
  const [password, setPassword] = useState(data?.password ?? '')
  const [confirmPassword, setConfirmPassword] = useState(data?.confirmPassword ?? '')
  const [subjects, setSubjects] = useState(data?.subjects ?? [])
  const [tutoringExperience, setTutoringExperience] = useState(data?.tutoringExperience ?? [])
  const [bio, setBio] = useState(data?.bio ?? '')
  const emailReadOnly = !!emailPreFilled

  const toggleSubject = (subject) => {
    setSubjects((prev) =>
      prev.includes(subject) ? prev.filter((s) => s !== subject) : [...prev, subject]
    )
  }

  const toggleExperience = (option) => {
    setTutoringExperience((prev) =>
      prev.includes(option) ? prev.filter((e) => e !== option) : [...prev, option]
    )
  }

  const isValid =
    fullName.trim().length > 0 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) &&
    password.length >= 8 &&
    password === confirmPassword &&
    subjects.length > 0 &&
    tutoringExperience.length > 0

  const handleNext = () => {
    if (!isValid) return
    onNext({
      fullName: fullName.trim(),
      email: email.trim(),
      password,
      confirmPassword,
      subjects,
      tutoringExperience,
      bio: bio.trim(),
    })
  }

  return (
    <div className="min-h-[200px] bg-main-white rounded-xl py-4 px-6 font-inter">
      <h2 className="text-main-grey-400 font-semibold text-lg mt-3 text-center">
        Tell us about yourself and your teaching expertise.
      </h2>
      <div className="flex flex-col gap-4 mt-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="tutorInvite-fullName" className="text-main-grey-400 font-medium text-sm">
            Full Name<span className="text-tutor-400"> *</span>
          </label>
          <input
            type="text"
            id="tutorInvite-fullName"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Enter your full name"
            className="h-10 w-full p-2 rounded-md border border-2 border-main-grey-100"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="tutorInvite-email" className="text-main-grey-400 font-medium text-sm">
            Email Address<span className="text-tutor-400"> *</span>
          </label>
          <input
            type="email"
            id="tutorInvite-email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tutor@example.com"
            readOnly={emailReadOnly}
            className={`h-10 w-full p-2 rounded-md border border-2 border-main-grey-100 ${emailReadOnly ? 'bg-main-grey-100/30' : ''}`}
          />
          {emailReadOnly && (
            <p className="text-main-grey-400 text-xs">This email was used for your invitation.</p>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="tutorInvite-password" className="text-main-grey-400 font-medium text-sm">
            Create Password<span className="text-tutor-400"> *</span>
          </label>
          <input
            type="password"
            id="tutorInvite-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimum 8 characters"
            className="h-10 w-full p-2 rounded-md border border-2 border-main-grey-100"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="tutorInvite-confirmPassword" className="text-main-grey-400 font-medium text-sm">
            Confirm Password<span className="text-tutor-400"> *</span>
          </label>
          <input
            type="password"
            id="tutorInvite-confirmPassword"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm your password"
            className="h-10 w-full p-2 rounded-md border border-2 border-main-grey-100"
          />
          {password && confirmPassword && password !== confirmPassword && (
            <p className="text-xs text-main-grey-400">Passwords must match</p>
          )}
        </div>

        {/* Subjects You Teach * */}
        <div className="flex flex-col gap-2 mt-3">
          <label className="text-main-grey-400 font-medium text-md">
            Subjects You Teach<span className="text-tutor-400"> *</span>
          </label>
          <div className="grid grid-cols-2 gap-2">
            {SUBJECTS.map((subject) => {
              const selected = subjects.includes(subject)
              return (
                <button
                  key={subject}
                  type="button"
                  onClick={() => toggleSubject(subject)}
                  className={`py-2.5 px-3 rounded-md border-2 text-left text-sm font-medium transition-colors cursor-pointer ${selected
                    ? 'border-tutor-300 bg-[#F2F9F8] text-main-grey-400'
                    : 'border-main-grey-100 bg-main-white text-main-grey-400'
                    }`}
                >
                  {subject}
                </button>
              )
            })}
          </div>
        </div>

        {/* Tutoring Experience * */}
        <div className="flex flex-col gap-2 mt-3">
          <label className="text-main-grey-400 font-medium text-md">
            Tutoring Experience<span className="text-tutor-400"> *</span>
          </label>
          <div className="grid grid-cols-2 gap-2">
            {EXPERIENCE_OPTIONS.map((option) => {
              const selected = tutoringExperience.includes(option)
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => toggleExperience(option)}
                  className={`py-2.5 px-3 rounded-md border-2 text-left text-sm font-medium transition-colors cursor-pointer ${selected
                    ? 'border-tutor-300 bg-[#F2F9F8] text-main-grey-400'
                    : 'border-main-grey-100 bg-main-white text-main-grey-400'
                    }`}
                >
                  {option}
                </button>
              )
            })}
          </div>
        </div>

        {/* Bio */}
        <div className="flex flex-col gap-2 mt-3">
          <label htmlFor="tutorInvite-bio" className="text-main-grey-400 font-medium text-md">
            Bio
          </label>
          <textarea
            id="tutorInvite-bio"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Tell us a bit about yourself and your teaching approach..."
            rows={4}
            className="w-full p-2 rounded-md border border-2 border-main-grey-100 resize-y min-h-[80px]"
          />
        </div>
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
          onClick={handleNext}
          disabled={!isValid}
          className="bg-tutor-400 text-white px-4 py-1 rounded-xl flex items-center justify-center gap-3 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
          <img src={rightArrowIcon} alt="" className="w-2 h-3" style={{ filter: 'brightness(0) invert(1)' }} />
        </button>
      </div>
    </div>
  )
}
