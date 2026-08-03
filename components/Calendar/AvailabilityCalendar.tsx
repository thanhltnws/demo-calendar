"use client";

import { format, getDay, isSameDay, parse, startOfWeek } from "date-fns";
import { enUS } from "date-fns/locale";
import { Calendar, dateFnsLocalizer } from "react-big-calendar";
import "react-big-calendar/lib/css/react-big-calendar.css";
import "./calendar-overrides.css";
import { CALENDAR_EVENTS } from "@/lib/calendarEvents";
import { CalendarViewMode } from "@/components/PageHeader";
import { CalendarEvent } from "@/types";
import CalendarColumnHeader from "./CalendarColumnHeader";
import CalendarDateHeader from "./CalendarDateHeader";
import CalendarEventBlock from "./CalendarEventBlock";
import CalendarEventPill from "./CalendarEventPill";
import CalendarToolbar from "./CalendarToolbar";

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: (date: Date) => startOfWeek(date, { weekStartsOn: 1 }),
  getDay,
  locales: { "en-US": enUS },
});

const MIN_TIME = new Date(1972, 0, 1, 8, 0, 0);
const MAX_TIME = new Date(1972, 0, 1, 19, 0, 0);

interface AvailabilityCalendarProps {
  view: CalendarViewMode;
  viewDate: Date;
  onNavigate: (date: Date) => void;
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
}

export default function AvailabilityCalendar({
  view,
  viewDate,
  onNavigate,
  selectedDate,
  onSelectDate,
}: AvailabilityCalendarProps) {
  return (
    <Calendar<CalendarEvent>
      localizer={localizer}
      events={CALENDAR_EVENTS}
      date={viewDate}
      onNavigate={onNavigate}
      view={view}
      views={["month", "week", "day"]}
      min={MIN_TIME}
      max={MAX_TIME}
      selectable
      popup={false}
      onSelectSlot={(slotInfo) => onSelectDate(slotInfo.start)}
      onSelectEvent={(event) => onSelectDate(event.start)}
      onDrillDown={(date) => onSelectDate(date)}
      dayPropGetter={(date) => (isSameDay(date, selectedDate) ? { className: "rbc-day-selected" } : {})}
      components={{
        toolbar: CalendarToolbar,
        event: CalendarEventBlock,
        month: { dateHeader: CalendarDateHeader, event: CalendarEventPill },
        week: { header: CalendarColumnHeader },
        day: { header: CalendarColumnHeader },
      }}
      className="availability-calendar h-140 sm:h-160 lg:h-180"
    />
  );
}
