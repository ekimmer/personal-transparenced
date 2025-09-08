"use client";

import "react-big-calendar/lib/css/react-big-calendar.css";
import "./calendar.css"; // 👈 this overrides defaults

import { useState, useMemo } from "react";
import { Calendar, momentLocalizer, Navigate } from "react-big-calendar";
import Dropdown from "../Dropdown";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";

import EventAdder from "./EventAdder";

import { FaChevronRight } from "react-icons/fa";
import { FaChevronLeft } from "react-icons/fa";

const localizer = momentLocalizer(moment);
const circleSize = 3;
const name = `px-${circleSize} py-${circleSize} bg-gray-200 rounded-full hover:bg-gray-300`

// Custom toolbar to override Back/Next buttons
function CustomToolbar(props) {
  const { label, onNavigate, onView, view } = props;

  const move = (dir) => {
    // setSelectedSlot(null)
    switch (dir) {
        case 'prev':
            onNavigate(Navigate.PREVIOUS)
            break;
        case 'next':
            onNavigate(Navigate.NEXT)
            break;
        case 'today':
            onNavigate(Navigate.TODAY)
            break;
    }
  }

  return (
    <div className="flex justify-between items-center mb-4 select-none">
      <div className="flex gap-2 items-center ml-6">
        <button
          className={name}
          onClick={() => move('prev')}
        >
          <FaChevronLeft size={12}/>
        </button>
        <button
          className={name}
          onClick={() => move('next')}
        >
          <FaChevronRight size={12}/>
        </button>
        <span className="text-xl ml-8">{label}</span>

        <button
          className="px-4 py-1 ml-6 text-md bg-gray-100 rounded-3xl border border-gray-300 hover:bg-gray-200 select-none"
          onClick={() => move('today')} 
        >
            Today
        </button>
      </div>
      <div className="mr-12">
        <Dropdown
            options={[
                { label: "Month", value: "month" },
                { label: "Week", value: "week" },
                { label: "Day", value: "day" },
            ]}
            selected={view}
            onSelect={(v) => onView(v)}
            width="w-40"
            />
      </div>
    </div>
  );
}

export default function CustomCalendar({ role, events = [] }) {
  const [view, setView] = useState("month");
  const [date, setDate] = useState(new Date());
  const [selectedSlot, setSelectedSlot] = useState(null);

  // Filter events depending on role
  const filteredEvents = useMemo(() => {
    if (!role) return events;
    if (role === "tutor") return events;
    // if (role === "student") return events.filter((e) => e.role === "student");
    return events;
  }, [role, events]);

  // Style events based on role
  const eventStyleGetter = (event) => {
    let backgroundColor = "#2563eb"; // default blue
    if (event.role === "tutor") backgroundColor = "#16a34a"; // green
    if (event.role === "student") backgroundColor = "#dc2626"; // red
    return {
      style: {
        backgroundColor,
        color: "white",
        borderRadius: "6px",
        padding: "2px 4px",
      },
    };
  };

  const selectSlot = (slot) => {
    console.log(slot)
    if(view==='day') {
        setSelectedSlot(slot);
    } else {
        setView("day");
        setDate(slot.start);
    }
  }

  const changeView = (view) => {
    if(view!=='day') {
        setSelectedSlot(null)
    }
    setView(view);
  }

  return (
    <div className={`select-none gap-8 grid h-screen transition-all duration-300 
        ${selectedSlot ? "grid-cols-[2fr_1fr]" : "grid-cols-1"}`}>
      
        <div className="p-2">
          <Calendar
            localizer={localizer}
            events={filteredEvents}
            startAccessor="start"
            endAccessor="end"
            date={date}
            onNavigate={(newDate) => setDate(newDate)}
            style={{ height: 800 }}
            view={view}
            onView={(v) => changeView(v)}
            selectable
            eventPropGetter={eventStyleGetter}
            components={{
                toolbar: (props) => <CustomToolbar {...props} />,
            }}
            min={new Date(1970, 1, 1, 8, 0)} // earliest hour shown = 8 AM
            max={new Date(1970, 1, 1, 20, 0)} // latest hour shown = 8 PM
            onSelectEvent={(event) => alert(`Selected: ${event.title}`)}
            onSelectSlot={(slot) => selectSlot(slot)}
          />
        </div>

        {selectedSlot && (
            <EventAdder
                slot={selectedSlot}
                onSave={console.log('save')}
                onCancel={() => setSelectedSlot(null)}
            />
        )}
      
    </div>
  );
}


// NOTES
// Add a filtering ui / engine
// multiple ways to set up events - need a button to open up EventAdder
// on month side, button says Add Event
// tutor admin can create events, students/parents get notification, appears on dashbboard
// studnet can accept or reject, and keep track of this
// feature - when create new job have a recurring option (MWF @ 6:00, duration x, how many weeks)