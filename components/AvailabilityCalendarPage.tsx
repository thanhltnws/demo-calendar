"use client";

import { useState } from "react";
import { format } from "date-fns";
import AvailabilityCalendar from "@/components/Calendar/AvailabilityCalendar";
import PageHeader, { CalendarViewMode } from "@/components/PageHeader";
import ActivitiesLegend from "@/components/Sidebar/ActivitiesLegend";
import DayDetailsPanel from "@/components/Sidebar/DayDetailsPanel";
import SchoolHolidaysBanner from "@/components/Sidebar/SchoolHolidaysBanner";

const INITIAL_DATE = new Date(2025, 6, 1);

export default function AvailabilityCalendarPage() {
  const [viewDate, setViewDate] = useState(INITIAL_DATE);
  const [selectedDate, setSelectedDate] = useState(INITIAL_DATE);
  const [activeView, setActiveView] = useState<CalendarViewMode>("month");

  return (
    <div className="min-h-screen bg-background px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
      <PageHeader
        monthLabel={format(viewDate, "MMMM yyyy")}
        activeView={activeView}
        onViewChange={setActiveView}
      />

      <div className="mt-4 grid grid-cols-1 gap-4 sm:mt-6 sm:gap-6 lg:grid-cols-[1fr_320px]">
        <div className="rounded-2xl border border-surface-border bg-white p-2 sm:p-4">
          <AvailabilityCalendar
            view={activeView}
            viewDate={viewDate}
            onNavigate={setViewDate}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
          />
        </div>

        <div className="space-y-4 sm:space-y-6">
          <ActivitiesLegend />
          <DayDetailsPanel date={selectedDate} />
          <SchoolHolidaysBanner />
        </div>
      </div>
    </div>
  );
}
