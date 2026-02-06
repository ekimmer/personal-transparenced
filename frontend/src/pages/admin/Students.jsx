// ============================================
// FAKE DATA IMPORT - TO BE REPLACED WITH REAL API
// ============================================
// TODO: Replace this import with actual API service calls
import { data } from '../../data/fake_data'
// ============================================

export default function Students({ adminId = "u-admin-1" }) {
  // TODO: Replace with API call: GET /api/admin/:adminId/students
  // 1. Find admin
  const admin = data.users.find(
    (u) => u.id === adminId && u.role === "admin"
  )

  if (!admin) {
    return <p>Admin not found.</p>
  }

  // 2. Tutors managed by this admin
  const managedTutors = data.users.filter(
    (u) => u.role === "tutor" && admin.tutors_managed.includes(u.id)
  )

  // 3. Find data.jobs for those tutors
  const tutorIds = managedTutors.map((t) => t.id)
  const relevantJobs = data.jobs.filter((job) => tutorIds.includes(job.tutor_id))

  // 4. Collect all unique student IDs from those data.jobs
  const studentIds = [...new Set(relevantJobs.map((job) => job.student_id))]

  // 5. Fetch student objects
  const managedStudents = data.users.filter(
    (u) => u.role === "student" && studentIds.includes(u.id)
  )

  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        Students under {admin.first_name} {admin.last_name}
      </h2>

      {managedStudents.length === 0 ? (
        <p className="text-gray-500">No students assigned.</p>
      ) : (
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {managedStudents.map((student) => {
            const parent = data.users.find(
              (u) => u.id === student.parent_id && u.role === "parent"
            )
            const studentJobs = relevantJobs.filter(
              (job) => job.student_id === student.id
            )
            return (
              <li
                key={student.id}
                className="p-4 border rounded-lg bg-white shadow-sm hover:shadow transition"
              >
                <h3 className="text-lg font-semibold text-gray-800">
                  {student.first_name} {student.last_name}
                </h3>
                <p className="text-sm text-gray-500">
                  Grade: {student.grade_level}
                </p>
                <p className="text-sm text-gray-600">Email: {student.email}</p>
                {parent && (
                  <p className="text-sm text-gray-600">
                    Parent: {parent.first_name} {parent.last_name}
                  </p>
                )}
                <div className="mt-2">
                  <p className="text-sm font-medium text-gray-700">
                    Enrolled in:
                  </p>
                  <ul className="ml-4 list-disc text-sm text-gray-600">
                    {studentJobs.map((job) => {
                      const tutor = data.users.find(
                        (u) => u.id === job.tutor_id
                      )
                      return (
                        <li key={job.id}>
                          {job.subject} with {tutor?.first_name}{" "}
                          {tutor?.last_name}
                        </li>
                      )
                    })}
                  </ul>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
