import { addHours, isSameDay, parse } from "date-fns";
import { CalendarEvent, Session } from "@/types";
import { getActivity } from "@/lib/activities";
import { MOCK_SESSIONS } from "@/lib/mockSessions";

function parseSessionStart(session: Session): Date {
  return parse(`${session.date} ${session.time}`, "yyyy-MM-dd h:mm a", new Date());
}

function sessionToEvent(session: Session): CalendarEvent {
  const start = parseSessionStart(session);
  return {
    id: session.id,
    title: getActivity(session.activityId).name,
    start,
    end: addHours(start, 1),
    allDay: false,
    session,
  };
}

export const CALENDAR_EVENTS: CalendarEvent[] = MOCK_SESSIONS.map(sessionToEvent);

export function getEventsForDate(date: Date): CalendarEvent[] {
  return CALENDAR_EVENTS.filter((event) => isSameDay(event.start, date)).sort(
    (a, b) => a.start.getTime() - b.start.getTime(),
  );
}
