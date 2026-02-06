// EventAdder.jsx
import { useState, useEffect } from "react";
import { X } from "lucide-react"; // nice close icon

export default function EventAdder({ slot, event = {}, onSave, onCancel }) {
  // Pre-fill state with event data if editing an existing one
  const [title, setTitle] = useState(event.title || "");
  const [description, setDescription] = useState(event.description || "");
  const [subject, setSubject] = useState(event.subject || "");
  const [status, setStatus] = useState(event.status || "ACTIVE");
  const [start, setStart] = useState(slot?.start || event.start || new Date());
  const [end, setEnd] = useState(slot?.end || event.end || new Date());

  useEffect(() => {
    if (slot) {
      setStart(slot.start);
      setEnd(slot.end);
    }
  }, [slot]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...event,
      title,
      description,
      subject,
      status,
      start,
      end,
    });
  };

  return (
    <div className="h-full flex flex-col bg-white rounded-2xl shadow-lg p-6">
      {/* Header */}
      <div className="flex justify-between items-center border-b pb-3 mb-4">
        <h2 className="text-xl font-bold">Event Details</h2>
        <button
          onClick={onCancel}
          className="text-gray-500 hover:text-gray-800"
        >
          <X size={20} />
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex-1 flex flex-col space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 border w-full p-2 rounded"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Subject
          </label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="mt-1 border w-full p-2 rounded"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1 border w-full p-2 rounded"
            rows={3}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Start
            </label>
            <input
              type="datetime-local"
              value={start ? new Date(start).toISOString().slice(0, 16) : ""}
              onChange={(e) => setStart(new Date(e.target.value))}
              className="mt-1 border w-full p-2 rounded"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              End
            </label>
            <input
              type="datetime-local"
              value={end ? new Date(end).toISOString().slice(0, 16) : ""}
              onChange={(e) => setEnd(new Date(e.target.value))}
              className="mt-1 border w-full p-2 rounded"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Status
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="mt-1 border w-full p-2 rounded"
          >
            <option value="ACTIVE">Active</option>
            <option value="CANCELLED">Cancelled</option>
            <option value="COMPLETED">Completed</option>
          </select>
        </div>

        {/* Footer buttons */}
        <div className="mt-auto flex justify-end gap-2 pt-4 border-t">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Save Event
          </button>
        </div>
      </form>
    </div>
  );
}
