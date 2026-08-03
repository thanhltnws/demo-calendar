import { EventProps } from "react-big-calendar";
import { CalendarEvent } from "@/types";
import { getActivity } from "@/lib/activities";
import { cn } from "@/lib/utils";

export default function CalendarEventBlock({ event }: EventProps<CalendarEvent>) {
  const activity = getActivity(event.session.activityId);

  return (
    <div
      className={cn(
        "flex h-full flex-col gap-0.5 rounded px-1 py-0.5 text-[10px] font-semibold leading-tight sm:px-2 sm:py-1 sm:text-xs",
        activity.colorClass,
      )}
    >
      <span className="truncate">{activity.name}</span>
      <span className="truncate text-[9px] font-normal opacity-90 sm:text-[11px]">{event.session.time}</span>
    </div>
  );
}
