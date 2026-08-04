import { format } from "date-fns";
import { HeaderProps } from "react-big-calendar";

export default function CalendarColumnHeader({ date }: HeaderProps) {
  return (
    <div className="flex flex-col items-center gap-0.5 py-1">
      <span className="text-[10px] font-semibold uppercase tracking-wide text-surface-muted sm:text-xs">
        {format(date, "EEE")}
      </span>
      <span className="text-sm font-semibold text-foreground">{format(date, "d")}</span>
    </div>
  );
}
