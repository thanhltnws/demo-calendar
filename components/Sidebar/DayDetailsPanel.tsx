import { format } from "date-fns";
import { getEventsForDate } from "@/lib/calendarEvents";
import SessionCard from "./SessionCard";

interface DayDetailsPanelProps {
  date: Date;
}

export default function DayDetailsPanel({ date }: DayDetailsPanelProps) {
  const events = getEventsForDate(date);

  return (
    <div className="rounded-2xl border border-surface-border bg-white p-5">
      <h2 className="text-base font-semibold text-foreground">{format(date, "EEE, d MMMM")}</h2>

      <div className="mt-3 space-y-3">
        {events.length === 0 ? (
          <p className="text-sm text-surface-muted">No sessions scheduled.</p>
        ) : (
          events.map((event) => <SessionCard key={event.id} session={event.session} />)
        )}
      </div>
    </div>
  );
}
