import { isToday } from "date-fns";
import { DateHeaderProps } from "react-big-calendar";
import { cn } from "@/lib/utils";

export default function CalendarDateHeader({ date, label, isOffRange, onDrillDown }: DateHeaderProps) {
  return (
    <button
      type="button"
      onClick={onDrillDown}
      className={cn(
        "flex size-6 items-center justify-center rounded-full text-sm font-medium",
        isOffRange && "text-surface-muted/50",
        isToday(date) && "bg-primary text-primary-foreground",
      )}
    >
      {label}
    </button>
  );
}
