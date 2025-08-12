import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function getDaysForCalendar(year, month) {
  const currentMonthDays = [];

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);

  const startDay = firstDayOfMonth.getDay();
  const totalDays = startDay + lastDayOfMonth.getDate();
  const rows = Math.ceil(totalDays / 7);

  // Previous month's days
  const prevMonthLastDate = new Date(year, month, 0).getDate();
  for (let i = startDay - 1; i >= 0; i--) {
    currentMonthDays.push({
      date: new Date(year, month - 1, prevMonthLastDate - i),
      isCurrentMonth: false,
    });
  }

  // Current month's days
  for (let i = 1; i <= lastDayOfMonth.getDate(); i++) {
    currentMonthDays.push({
      date: new Date(year, month, i),
      isCurrentMonth: true,
    });
  }

  // Next month's days to fill the grid
  const remaining = rows * 7 - currentMonthDays.length;
  for (let i = 1; i <= remaining; i++) {
    currentMonthDays.push({
      date: new Date(year, month + 1, i),
      isCurrentMonth: false,
    });
  }

  return currentMonthDays;
}

export default function CalendarLayout() {
  const today = new Date();
  const [year, setYear] = React.useState(today.getFullYear());
  const [month, setMonth] = React.useState(today.getMonth());

  const handlePrevMonth = () => {
    if (month === 0) {
      setMonth(11);
      setYear((prev) => prev - 1); 
    } else {
      setMonth((prev) => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (month === 11) {
      setMonth(0);
      setYear((prev) => prev + 1);
    } else {
      setMonth((prev) => prev + 1);
    }
  };

  const days = getDaysForCalendar(year, month);
  const monthName = new Date(year, month).toLocaleString("default", { month: "long" });

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-gray-100 p-4 border-r shadow-md flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Calendar</h2>
          <button className="p-2 rounded hover:bg-gray-200">
            <ChevronLeft className="h-5 w-5" />
          </button>
        </div>
        <nav className="space-y-2">
          <button className="w-full text-left px-4 py-2 rounded border hover:bg-gray-200">
            Today
          </button>
          <button className="w-full text-left px-4 py-2 rounded border hover:bg-gray-200">
            Week View
          </button>
          <button className="w-full text-left px-4 py-2 rounded border hover:bg-gray-200">
            Month View
          </button>
          <button className="w-full text-left px-4 py-2 rounded border hover:bg-gray-200">
            Settings
          </button>
        </nav>
      </div>

      {/* Main Calendar Area */}
      <div className="flex-1 p-6 overflow-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">{monthName} {year}</h1>
          <div className="flex gap-2">
            <button onClick={handlePrevMonth} className="p-2 rounded border hover:bg-gray-100">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button onClick={handleNextMonth} className="p-2 rounded border hover:bg-gray-100">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Days of the week */}
        <div className="grid grid-cols-7 mb-2 text-center font-medium text-gray-600">
          {daysOfWeek.map((day) => (
            <div key={day}>{day}</div>
          ))}
        </div>

        {/* Dynamic Calendar Grid */}
        <div className="grid grid-cols-7 gap-4">
          {days.map(({ date, isCurrentMonth }, index) => (
            <div
              key={index}
              className={`border rounded-xl p-4 h-32 transition cursor-pointer hover:ring-2 hover:ring-blue-400 ${
                isCurrentMonth
                  ? "bg-white text-gray-800 hover:shadow-md"
                  : "bg-gray-100 text-gray-400"
              }`}
            >
              <div className="text-sm font-medium select-none">
                {date.getDate()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
