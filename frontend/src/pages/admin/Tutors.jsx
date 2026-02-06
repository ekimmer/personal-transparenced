// ============================================
// FAKE DATA IMPORT - TO BE REPLACED WITH REAL API
// ============================================
// TODO: Replace this import with actual API service calls
import { data } from '../../data/fake_data'
// ============================================

export default function AdminTutors({ adminId = "u-admin-1" }) {
  // TODO: Replace with API call: GET /api/admin/:adminId/tutors
  // Find this admin
  const admin = data.users.find(
    (u) => u.id === adminId && u.role === "admin"
  )

  if (!admin) {
    return <p>Admin not found</p>
  }

  // Get tutor objects managed by this admin
  const managedTutors = data.users.filter(
    (u) => u.role === "tutor" && admin.tutors_managed.includes(u.id)
  )

  return (
    <div>
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        Tutors managed by {admin.first_name} {admin.last_name}
      </h2>

      {managedTutors.length === 0 ? (
        <p className="text-gray-500">No tutors assigned.</p>
      ) : (
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {managedTutors.map((tutor) => (
            <li
              key={tutor.id}
              className="p-4 border rounded-lg bg-white shadow-sm hover:shadow transition"
            >
              <h3 className="text-lg font-semibold text-gray-800">
                {tutor.first_name} {tutor.last_name}
              </h3>
              <p className="text-sm text-gray-500">{tutor.subjects?.join(", ")}</p>
              <p className="text-sm text-gray-600">Email: {tutor.email}</p>
              <p className="text-sm text-gray-600">Phone: {tutor.phone}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
