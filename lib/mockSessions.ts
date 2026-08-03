import { Session } from "@/types";

interface SessionSeed {
  date: string;
  activityId: Session["activityId"];
  time: string;
  booked: number;
  capacity: number;
}

const FOOTBALL = { time: "10:00 AM", capacity: 20 } as const;
const ARTS = { time: "2:00 PM", capacity: 15 } as const;
const DANCE = { time: "4:00 PM", capacity: 12 } as const;

const SEEDS: SessionSeed[] = [
  { date: "2025-07-01", activityId: "arts", ...ARTS, booked: 12 },
  { date: "2025-07-03", activityId: "arts", ...ARTS, booked: 9 },

  { date: "2025-07-07", activityId: "football", ...FOOTBALL, booked: 18 },
  { date: "2025-07-07", activityId: "dance", ...DANCE, booked: 7 },
  { date: "2025-07-08", activityId: "arts", ...ARTS, booked: 11 },
  { date: "2025-07-09", activityId: "football", ...FOOTBALL, booked: 15 },
  { date: "2025-07-11", activityId: "football", ...FOOTBALL, booked: 20 },
  { date: "2025-07-11", activityId: "dance", ...DANCE, booked: 5 },
  { date: "2025-07-12", activityId: "football", ...FOOTBALL, booked: 14 },

  { date: "2025-07-14", activityId: "football", ...FOOTBALL, booked: 16 },
  { date: "2025-07-14", activityId: "dance", ...DANCE, booked: 9 },
  { date: "2025-07-15", activityId: "arts", ...ARTS, booked: 13 },
  { date: "2025-07-16", activityId: "football", ...FOOTBALL, booked: 19 },
  { date: "2025-07-17", activityId: "arts", ...ARTS, booked: 10 },
  { date: "2025-07-17", activityId: "dance", ...DANCE, booked: 8 },
  { date: "2025-07-18", activityId: "football", ...FOOTBALL, booked: 17 },
  { date: "2025-07-18", activityId: "dance", ...DANCE, booked: 6 },
  { date: "2025-07-19", activityId: "football", ...FOOTBALL, booked: 12 },

  { date: "2025-07-21", activityId: "football", ...FOOTBALL, booked: 20 },
  { date: "2025-07-21", activityId: "dance", ...DANCE, booked: 10 },
  { date: "2025-07-22", activityId: "arts", ...ARTS, booked: 14 },
  { date: "2025-07-23", activityId: "football", ...FOOTBALL, booked: 13 },
  { date: "2025-07-24", activityId: "arts", ...ARTS, booked: 15 },
  { date: "2025-07-25", activityId: "football", ...FOOTBALL, booked: 11 },
  { date: "2025-07-26", activityId: "football", ...FOOTBALL, booked: 9 },

  { date: "2025-07-28", activityId: "football", ...FOOTBALL, booked: 16 },
  { date: "2025-07-28", activityId: "dance", ...DANCE, booked: 4 },
  { date: "2025-07-29", activityId: "arts", ...ARTS, booked: 12 },
  { date: "2025-07-30", activityId: "football", ...FOOTBALL, booked: 18 },
  { date: "2025-07-31", activityId: "arts", ...ARTS, booked: 10 },
];

export const MOCK_SESSIONS: Session[] = SEEDS.map((seed, index) => ({
  id: `session-${index + 1}`,
  ...seed,
}));
