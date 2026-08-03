import { ACTIVITY_LIST } from "@/lib/activities";
import { cn } from "@/lib/utils";

export default function ActivitiesLegend() {
  return (
    <div className="rounded-2xl border border-surface-border bg-white p-5">
      <h2 className="text-base font-semibold text-foreground">Activities</h2>

      <ul className="mt-3 space-y-2.5">
        {ACTIVITY_LIST.map((activity) => (
          <li key={activity.id} className="flex items-center gap-2.5 text-sm text-foreground">
            <span className={cn("size-2.5 rounded-full", activity.dotClass)} />
            {activity.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
