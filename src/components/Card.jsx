export default function Card({ title, children }) {
  return (
    <div className="bg-white border rounded-lg shadow p-6">
      <h2 className="text-xl font-semibold border-b border-blue-500 pb-2 mb-4 select-none">
        {title}
      </h2>
      <div>{children}</div>
    </div>
  )
}