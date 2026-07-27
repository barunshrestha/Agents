export type CalendarEntryType = "event" | "task";

export type CalendarEntry = {
  id: string;
  title: string;
  date: string;
  type: CalendarEntryType;
  completed: boolean;
  createdAt: string;
};

type EntryInput = {
  title: string;
  date: string;
  type: CalendarEntryType;
};

export const buildStorageKey = (date: string) => `daily-calendar:${date}`;

export const getTodayInputValue = () => new Date().toISOString().slice(0, 10);

export const createCalendarEntry = (
  input: EntryInput,
  now = new Date(),
  id = crypto.randomUUID(),
): CalendarEntry => {
  const title = input.title.trim();

  if (!title) {
    throw new Error("Please add a short title before saving.");
  }

  return {
    id,
    title,
    date: input.date,
    type: input.type,
    completed: false,
    createdAt: now.toISOString(),
  };
};

export const toggleCalendarEntry = (
  entries: CalendarEntry[],
  entryId: string,
): CalendarEntry[] =>
  entries.map((entry) =>
    entry.id === entryId ? { ...entry, completed: !entry.completed } : entry,
  );

export const sortCalendarEntries = (
  entries: CalendarEntry[],
): CalendarEntry[] =>
  [...entries].sort((first, second) =>
    first.createdAt.localeCompare(second.createdAt),
  );
