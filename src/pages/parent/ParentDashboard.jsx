import Card from '../../components/Card'

export default function ParentDashboard() {
  return (
    <div className="p-6">
      <div className="grid grid-cols-1 gap-6">
        {/* First row - full width */}
        <div className="col-span-1">
          <Card title="Upcoming Sessions">
            {/* Content for Upcoming Sessions goes here */}
            <p className="text-gray-600">Placeholder for upcoming tutoring sessions.</p>
          </Card>
        </div>

        {/* Second row - 2 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card title="Student Progress">
            {/* Content for Student Progress */}
            <p className="text-gray-600">Placeholder for student progress info.</p>
          </Card>
          <Card title="Messages">
            {/* Content for Messages */}
            <p className="text-gray-600">Placeholder for messages from tutors and students.</p>
          </Card>
        </div>
      </div>
    </div>
  )
}