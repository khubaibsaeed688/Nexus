import React, { useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { Calendar as CalendarIcon } from 'lucide-react';

import type { DateClickArg } from '@fullcalendar/interaction';
import type { EventContentArg } from '@fullcalendar/core';

type CalendarEvent = {
  id: string;
  title: string;
  start: string;
  end?: string;
  allDay?: boolean;
  extendedProps: {
    status: 'pending' | 'confirmed' | 'available';
  };
};



const MeetingScheduler: React.FC = () => {
  const [events, setEvents] = useState<CalendarEvent[]>([
    { id: '1', title: 'Pitch Deck Review', start: '2026-03-20T10:00:00', end: '2026-03-20T11:00:00', extendedProps: { status: 'pending' } },
    { id: '2', title: 'Seed Round Discussion', start: '2026-03-22T14:00:00', end: '2026-03-22T15:00:00', extendedProps: { status: 'confirmed' } },
  ]);

  const handleDateClick = (arg: DateClickArg) => {
  const title = window.prompt('Enter Availability Slot Title:');

  if (title) {
    const newEvent: CalendarEvent = {
      id: String(Date.now()),
      title,
      start: arg.dateStr,
      allDay: arg.allDay,
      extendedProps: {
        status: 'available',
      },
    };

    setEvents((prev) => [...prev, newEvent]);
  }
};

  const eventRender = (info: EventContentArg) => {
    const status = info.event.extendedProps.status;
    let bgColor = 'bg-blue-600'; // Default
    if (status === 'pending') bgColor = 'bg-yellow-500 text-slate-900';
    if (status === 'confirmed') bgColor = 'bg-green-500';
    if (status === 'available') bgColor = 'bg-slate-700 border border-dashed border-blue-400';

    return (
      <div className={`${bgColor} p-1 rounded text-xs truncate w-full shadow-sm`}>
        {info.event.title}
      </div>
    );
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 lg:p-6 text-white shadow-2xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <CalendarIcon className="text-blue-500" /> Meeting Scheduler
        </h2>
        <div className="flex gap-4 text-xs">
          <span className="flex items-center gap-1"><span className="w-3 h-3 bg-yellow-500 rounded-full"></span> Pending</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 bg-green-500 rounded-full"></span> Confirmed</span>
        </div>
      </div>

      <div className="nexus-calendar-wrapper">
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          headerToolbar={{
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek'
          }}
          events={events}
          dateClick={handleDateClick}
          eventContent={eventRender}
          height="auto"
          editable={true}
          selectable={true}
        />
      </div>

      <style>{`
        .fc { --fc-border-color: #1e293b; --fc-button-bg-color: #3b82f6; --fc-button-border-color: #3b82f6; }
        .fc .fc-toolbar-title { font-size: 1.2rem; font-weight: 700; color: #f8fafc; }
        .fc .fc-daygrid-day-number { color: #94a3b8; padding: 8px; }
        .fc .fc-col-header-cell-cushion { color: #3b82f6; text-transform: uppercase; font-size: 0.75rem; }
        .fc-theme-standard td, .fc-theme-standard th { border: 1px solid #1e293b !important; }
        .fc .fc-scrollgrid { border: none !important; }
      `}</style>
    </div>
  );
};

export default MeetingScheduler;