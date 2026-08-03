"use client";

import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export type CalendarViewMode = "month" | "week" | "day";

const VIEW_OPTIONS: { id: CalendarViewMode; label: string }[] = [
  { id: "month", label: "Month" },
  { id: "week", label: "Week" },
  { id: "day", label: "Day" },
];

interface PageHeaderProps {
  monthLabel: string;
  activeView: CalendarViewMode;
  onViewChange: (view: CalendarViewMode) => void;
}

export default function PageHeader({ monthLabel, activeView, onViewChange }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-xl font-bold text-foreground sm:text-2xl">Availability Calendar</h1>
        <p className="text-sm text-surface-muted">{monthLabel}</p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center rounded-lg border border-surface-border bg-white p-1">
          {VIEW_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => onViewChange(option.id)}
              className={cn(
                "flex-1 rounded-md px-4 py-1.5 text-sm font-medium transition-colors sm:flex-initial",
                activeView === option.id
                  ? "bg-primary text-primary-foreground"
                  : "text-surface-muted hover:text-foreground",
              )}
            >
              {option.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="flex items-center justify-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground hover:opacity-90 sm:justify-start"
        >
          <Plus className="size-4" />
          Add Session
        </button>
      </div>
    </div>
  );
}
