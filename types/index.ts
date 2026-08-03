export type ActivityId = "football" | "arts" | "dance";

export interface Activity {
  id: ActivityId;
  name: string;
  colorClass: string;
  dotClass: string;
}

export interface Session {
  id: string;
  activityId: ActivityId;
  date: string;
  time: string;
  booked: number;
  capacity: number;
}

export interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  allDay: boolean;
  session: Session;
}
