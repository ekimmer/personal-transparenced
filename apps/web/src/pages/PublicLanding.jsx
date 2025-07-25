
const PublicLanding = () => {
  return (
    <>
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-200 to-orange-100">
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-bold text-gray-800">Tutor Insight Engine</h1>
        <p className="text-lg text-gray-600 max-w-xl mx-auto">
          Track student progress, monitor tutoring quality, and power your team with real data.
        </p>
        <div className="space-x-4">
          <a
            href="/login"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700"
          >
            Log In
          </a>
          <a
            href="/book-demo"
            className="bg-white border border-gray-300 px-6 py-3 rounded-lg font-medium hover:bg-gray-100"
          >
            Book a Demo
          </a>
        </div>
      </div>
    </div>
    </>
  )
}

export default PublicLanding
