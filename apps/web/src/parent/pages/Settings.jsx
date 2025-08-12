export default function ParentDashboard() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-extrabold mb-6 text-purple-700 select-none">
        Parent Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Placeholder components */}
        <div className="bg-white border rounded-lg shadow p-6 flex items-center justify-center text-gray-400 text-lg select-none">
          Upcoming Sessions
        </div>
        <div className="bg-white border rounded-lg shadow p-6 flex items-center justify-center text-gray-400 text-lg select-none">
          Student Progress
        </div>
        <div className="bg-white border rounded-lg shadow p-6 flex items-center justify-center text-gray-400 text-lg select-none">
          Messages
        </div>
        <div className="bg-white border rounded-lg shadow p-6 flex items-center justify-center text-gray-400 text-lg select-none">
          Billing Summary
        </div>
        <div className="bg-white border rounded-lg shadow p-6 flex items-center justify-center text-gray-400 text-lg select-none">
          Resources & Tips
        </div>
        <div className="bg-white border rounded-lg shadow p-6 flex items-center justify-center text-gray-400 text-lg select-none">
          Account Settings
        </div>
      </div>
    </div>
  )
}
