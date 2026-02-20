/**
 * GetStarted Step 5: Add Tutors
 */
import { useState, useRef } from 'react'
import rightArrowIcon from '../../../../assets/layouticons/RightArrow.svg'
import documentsIconUrl from '../../../../assets/layouticons/Documents.svg'
import uploadIconUrl from '../../../../assets/buttonicons/Upload.svg'
import plusCircledIconUrl from '../../../../assets/buttonicons/PlusCircled.svg'
import cancelIconUrl from '../../../../assets/buttonicons/Cancel.svg'
import { parseTutorUploadFile, isValidEmail } from './stepValidators'

const CSV_EXCEL_ACCEPT = '.csv,.xlsx,.xls,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel'

export default function Step5AddTutors({ data, stepNumber, isLastStep, onNext, onBack, onSubmit, isSubmitting }) {
  const [bottomState, setBottomState] = useState(null)
  const [uploadedFile, setUploadedFile] = useState(null)
  const [parseResult, setParseResult] = useState(null) // { rows, errors } from parseTutorUploadFile
  const [isParsing, setIsParsing] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [addedTutors, setAddedTutors] = useState(data?.addedTutors ?? [])
  const [tutorFullName, setTutorFullName] = useState('')
  const [tutorEmail, setTutorEmail] = useState('')
  const fileInputRef = useRef(null)

  const handleNext = () => onNext({ addedTutors })

  const canAddTutor = tutorFullName.trim() && isValidEmail(tutorEmail.trim())

  const handleAddTutor = () => {
    if (!canAddTutor) return
    setAddedTutors((prev) => [...prev, { name: tutorFullName.trim(), email: tutorEmail.trim() }])
    setTutorFullName('')
    setTutorEmail('')
  }

  const runFileParsing = async (file) => {
    if (!file) return
    setUploadedFile(file)
    setParseResult(null)
    setIsParsing(true)
    try {
      const result = await parseTutorUploadFile(file)
      setParseResult(result)
      if (result.rows?.length) {
        setAddedTutors((prev) => [...prev, ...result.rows])
      }
    } catch (err) {
      setParseResult({ rows: [], errors: [err?.message || 'Failed to parse file'] })
    } finally {
      setIsParsing(false)
    }
  }

  const handleRemoveTutor = (index) => {
    setAddedTutors((prev) => prev.filter((_, i) => i !== index))
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (file) runFileParsing(file)
    e.target.value = ''
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file) {
      const ext = file.name.split('.').pop()?.toLowerCase()
      if (['csv', 'xlsx', 'xls'].includes(ext)) runFileParsing(file)
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }

  return (
    <div className="min-h-[200px] bg-main-white rounded-xl py-4 px-6 font-inter">
      <h2 className="text-main-grey-400 font-medium text-lg mt-3 text-center px-4">
        Add tutors to your organization. You can upload a CSV file or add them manually.
      </h2>
      <p className="text-main-grey-400 text-md mt-2 text-center px-4">
        You may skip this step and add them later.
      </p>

      {/* Two buttons: Upload CSV | Add manually */}
      <div className="mt-6 flex flex-col sm:flex-row gap-4 w-full">
        <button
          type="button"
          onClick={() => setBottomState('uploadCsv')}
          className="flex-1 flex flex-col items-center justify-center gap-2 py-4 rounded-lg border-2 border-main-blue-300 text-main-blue-400 hover:opacity-90 transition-opacity cursor-pointer"
        >
          <img src={uploadIconUrl} alt="" className="w-5 h-5" />
          <span className="text-sm font-medium">Upload CSV</span>
        </button>
        <button
          type="button"
          onClick={() => setBottomState('addManually')}
          className="flex-1 flex flex-col items-center justify-center gap-2 py-4 rounded-lg border-2 border-main-blue-300 text-main-blue-400 hover:opacity-90 transition-opacity cursor-pointer"
        >
          <img src={plusCircledIconUrl} alt="" className="w-5 h-5" />
          <span className="text-sm font-medium">Add manually</span>
        </button>
      </div>

      {/* Content below based on bottomState */}
      {bottomState === 'uploadCsv' && (
        <div className="mt-6">
          <input
            ref={fileInputRef}
            id="tutor-csv-upload"
            type="file"
            accept=".csv,text/csv"
            onChange={handleFileChange}
            className="hidden"
            aria-hidden
          />
          <label
            htmlFor="tutor-csv-upload"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fileInputRef.current?.click() } }}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`mt-6 p-6 rounded-lg border-2 border-dashed flex flex-col items-center justify-center gap-3 text-center cursor-pointer transition-colors min-h-[120px] block ${isDragging ? 'border-main-blue-400 bg-main-blue-100' : 'border-main-blue-300'}`}
          >
            <img src={documentsIconUrl} alt="" className="w-10 h-10 flex-shrink-0" />
            <p className="text-sm">
              <span className="text-main-blue-400">Drag & drop or </span>
              <span className="text-main-blue-300">browse</span>
            </p>
            <p className="text-sm text-main-blue-400">
              CSV columns should include: Name, Email
            </p>
          </label>
        </div>
      )}
      {bottomState === 'addManually' && (
        <div className="mt-6 flex flex-col gap-4 w-full">
          <label className="text-main-grey-400 font-medium text-sm">Add Tutor</label>
          <div className="flex flex-col gap-2">
            <label htmlFor="tutorFullName" className="text-main-grey-400 font-medium text-sm">
              Tutor Full Name<span className="text-parent-400"> *</span>
            </label>
            <input
              type="text"
              id="tutorFullName"
              value={tutorFullName}
              onChange={(e) => setTutorFullName(e.target.value)}
              placeholder="Enter tutor full name"
              className="h-10 w-full p-2 rounded-md border border-2 border-main-grey-100"
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="tutorEmail" className="text-main-grey-400 font-medium text-sm">
              Tutor Email<span className="text-parent-400"> *</span>
            </label>
            <input
              type="email"
              id="tutorEmail"
              value={tutorEmail}
              onChange={(e) => setTutorEmail(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTutor())}
              placeholder="Enter tutor email"
              className="h-10 w-full p-2 rounded-md border border-2 border-main-grey-100"
            />
          </div>
          <button
            type="button"
            onClick={handleAddTutor}
            disabled={!canAddTutor}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-main-blue-400 text-main-white font-medium text-sm cursor-pointer hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <img src={plusCircledIconUrl} alt="" className="w-5 h-5" style={{ filter: 'brightness(0) invert(1)' }} />
            Add Tutor
          </button>
        </div>
      )}

      {/* Added Tutors list */}
      {addedTutors.length > 0 && (
        <div className="mt-6 flex flex-col gap-2">
          <h3 className="text-main-grey-400 font-medium text-md">Added Tutors</h3>
          <div className="flex flex-col gap-2">
            {addedTutors.map((tutor, index) => (
              <div
                key={`${tutor.email ?? ''}-${tutor.name ?? ''}-${index}`}
                className="w-full flex items-center justify-between gap-3 rounded-md border border-main-grey-300 px-3 py-2"
              >
                <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                  {tutor.name && (
                    <span className="text-main-blue-400 text-sm truncate block">{tutor.name}</span>
                  )}
                  {tutor.email && (
                    <span className="text-main-blue-400 text-sm truncate block opacity-90">{tutor.email}</span>
                  )}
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
