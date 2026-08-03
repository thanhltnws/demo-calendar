import { Clock } from "lucide-react";
import { Session } from "@/types";
import { getActivity } from "@/lib/activities";
import { cn } from "@/lib/utils";

interface SessionCardProps {
  session: Session;
}

export default function SessionCard({ session }: SessionCardProps) {
  const activity = getActivity(session.activityId);
  const left = session.capacity - session.booked;
  const percentBooked = Math.round((session.booked / session.capacity) * 100);

  return (
    <div className="rounded-xl bg-tint-selected/60 p-4">
      <div className="flex items-center gap-2">
        <span className={cn("size-2.5 rounded-full", activity.dotClass)} />
        <span className="text-sm font-semibold text-foreground">{activity.name}</span>
      </div>

      <div className="mt-1.5 flex items-center gap-1.5 text-sm text-surface-muted">
        <Clock className="size-3.5" />
        {session.time}
      </div>

      <div className="mt-3 flex items-center justify-between text-xs">
        <span className="text-foreground">
          {session.booked}/{session.capacity} booked
        </span>
        <span className="font-semibold text-booking-warning">{left} left</span>
      </div>

      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-booking-track">
        <div
          className="h-full rounded-full bg-booking-fill"
          style={{ width: `${percentBooked}%` }}
        />
      </div>
    </div>
  );
}
