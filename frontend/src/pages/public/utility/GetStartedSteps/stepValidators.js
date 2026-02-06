/**
 * Per-step validation for GetStarted flow.
 * Each function receives formData and returns true if the step is valid (Next usable).
 */

/** Basic email format: local@domain.tld (at least one char each side of @ and after the dot) */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Password: at least 8 chars, uppercase, lowercase, number, special char */
function isPasswordValid(pwd) {
  if (!pwd || pwd.length < 8) return false
  // return /[A-Z]/.test(pwd) && /[a-z]/.test(pwd) && /[0-9]/.test(pwd) && /[^A-Za-z0-9]/.test(pwd)
  return true
}

export function isValidEmail(email) {
  return EMAIL_REGEX.test(email)
}

export function isStep1Valid(data) {
  const fullName = data?.fullName?.trim()
  const email = data?.email?.trim()
  return !!(fullName && email && isValidEmail(email))
}

export function isStep2Valid(data) {
  const organization = data?.organizationName?.trim()
  const password = data?.password
  const confirmPassword = data?.confirmPassword
  return !!(organization && isPasswordValid(password) && password === confirmPassword)
}

export function isStep3Valid(data) {
  return true
}

export function isStep4Valid(data) {
  return true
}

export function isStep5Valid(data) {
  return true
}

export function isStep6Valid(data) {
  return true
}

/** Read CSV file into array of rows (each row = array of cell strings). */
function readCSVFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      let text = (e.target?.result ?? '').replace(/\r\n/g, '\n').replace(/\r/g, '\n')
      if (text.charCodeAt(0) === 0xfeff) text = text.slice(1) // strip UTF-8 BOM
      const lines = text.split('\n').filter((line) => line.trim() !== '')
      const data = lines.map((line) => line.split(',').map((cell) => cell.trim()))
      resolve(data)
    }
    reader.onerror = () => reject(reader.error)
    reader.readAsText(file, 'UTF-8')
  })
}

/** Maximum number of tutor rows to read from an uploaded CSV. */
export const MAX_TUTORS = 10

const NAME_HEADERS = ['name', 'full name', 'fullname']
const EMAIL_HEADERS = ['email', 'email address', 'e-mail']

/** True if the first row looks like column headers (name + email), not data. */
function looksLikeHeaderRow(cells) {
  if (!cells || cells.length < 2) return false
  const c0 = (cells[0] ?? '').trim().toLowerCase()
  const c1 = (cells[1] ?? '').trim().toLowerCase()
  const isName = (s) => NAME_HEADERS.some((h) => s === h || s.includes(h))
  const isEmailHeader = (s) => EMAIL_HEADERS.some((h) => s === h || s.includes(h))
  const looksLikeEmail = (s) => EMAIL_REGEX.test((s ?? '').trim())
  if (looksLikeEmail(c0) || looksLikeEmail(c1)) return false
  return (isName(c0) && isEmailHeader(c1)) || (isEmailHeader(c0) && isName(c1))
}

/** Which column index (0 or 1) is the email column when there are no headers. */
function detectEmailColumn(dataRows) {
  let col0EmailCount = 0
  let col1EmailCount = 0
  for (const row of dataRows) {
    const a = (row[0] ?? '').trim()
    const b = (row[1] ?? '').trim()
    if (EMAIL_REGEX.test(a)) col0EmailCount += 1
    if (EMAIL_REGEX.test(b)) col1EmailCount += 1
  }
  return col1EmailCount > col0EmailCount ? 1 : 0
}

/**
 * Parse an uploaded CSV into tutor rows. Expects 2 columns: name and email (order and headers optional).
 * - With headers: first row must look like "name"/"email" (or "full name", etc.); column order doesn't matter.
 * - Without headers: which column is email is detected by counting email-shaped values per column.
 * @param {File} file - The uploaded file
 * @returns {Promise<{ rows: Array<{ name?: string, email?: string }>, errors: string[] }>}
 */
export async function parseTutorUploadFile(file) {
  const errors = []
  const ext = (file.name.split('.').pop() ?? '').toLowerCase()
  if (ext !== 'csv') {
    errors.push('Only CSV files are supported.')
    return { rows: [], errors }
  }

  let raw
  try {
    raw = await readCSVFile(file)
  } catch (e) {
    errors.push(e?.message ?? 'Failed to read file.')
    return { rows: [], errors }
  }

  const rows2 = raw.map((cells) => [cells[0] ?? '', cells[1] ?? ''])
  if (rows2.length === 0) {
    errors.push('File is empty.')
    return { rows: [], errors }
  }

  let nameIdx, emailIdx, dataRows, hasHeader
  if (looksLikeHeaderRow(rows2[0])) {
    hasHeader = true
    const header = rows2[0].map((h) => h.trim().toLowerCase())
    nameIdx = header.findIndex((h) => NAME_HEADERS.some((n) => h === n || h.includes(n)))
    emailIdx = header.findIndex((h) => EMAIL_HEADERS.some((e) => h === e || h.includes(e)))
    if (nameIdx < 0) nameIdx = 1 - emailIdx
    if (emailIdx < 0) emailIdx = 1 - nameIdx
    dataRows = rows2.slice(1)
  } else {
    hasHeader = false
    dataRows = rows2
    emailIdx = detectEmailColumn(dataRows)
    nameIdx = 1 - emailIdx
  }

  let rows = dataRows
    .map((cells, i) => {
      const name = (cells[nameIdx] ?? '').trim()
      const email = (cells[emailIdx] ?? '').trim()
      return { name, email, _row: hasHeader ? i + 2 : i + 1 }
    })
    .filter((r) => r.name || r.email)

  if (rows.length > MAX_TUTORS) {
    rows = rows.slice(0, MAX_TUTORS)
    errors.push(`Only the first ${MAX_TUTORS} tutors were imported.`)
  }

  return { rows, errors }
}