import { Activity, ActivityId } from "@/types";

export const ACTIVITIES: Record<ActivityId, Activity> = {
  football: {
    id: "football",
    name: "Football Academy",
    colorClass: "bg-activity-football text-white",
    dotClass: "bg-activity-football",
  },
  arts: {
    id: "arts",
    name: "Arts & Crafts",
    colorClass: "bg-activity-arts text-white",
    dotClass: "bg-activity-arts",
  },
  dance: {
    id: "dance",
    name: "Street Dance",
    colorClass: "bg-activity-dance text-white",
    dotClass: "bg-activity-dance",
  },
};

export const ACTIVITY_LIST: Activity[] = Object.values(ACTIVITIES);

export function getActivity(id: ActivityId): Activity {
  return ACTIVITIES[id];
}
