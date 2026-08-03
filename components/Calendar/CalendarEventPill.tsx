import { EventProps } from "react-big-calendar";
import { CalendarEvent } from "@/types";
import { getActivity } from "@/lib/activities";
import { cn } from "@/lib/utils";

export default function CalendarEventPill({ event }: EventProps<CalendarEvent>) {
  const activity = getActivity(event.session.activityId);

  return (
    <div
      className={cn(
        "truncate rounded px-1 py-0.5 text-[10px] font-semibold leading-tight sm:px-2 sm:py-1 sm:text-xs",
        activity.colorClass,
      )}
    >
      {activity.name}
    </div>
  );
}
