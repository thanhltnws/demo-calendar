import { ChevronLeft, ChevronRight } from "lucide-react";
import { ToolbarProps } from "react-big-calendar";
import { CalendarEvent } from "@/types";

export default function CalendarToolbar({ label, onNavigate }: ToolbarProps<CalendarEvent, object>) {
  return (
    <div className="flex items-center justify-between px-2 pb-4">
      <button
        type="button"
        onClick={() => onNavigate("PREV")}
        aria-label="Previous month"
        className="flex size-8 items-center justify-center rounded-full border border-surface-border text-foreground hover:bg-tint-selected"
      >
        <ChevronLeft className="size-4" />
      </button>
      <span className="text-base font-semibold text-foreground">{label}</span>
      <button
        type="button"
        onClick={() => onNavigate("NEXT")}
        aria-label="Next month"
        className="flex size-8 items-center justify-center rounded-full border border-surface-border text-foreground hover:bg-tint-selected"
      >
        <ChevronRight className="size-4" />
      </button>
    </div>
  );
}
