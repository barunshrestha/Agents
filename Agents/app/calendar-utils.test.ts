import { describe, expect, it } from "vitest";
import {
  CalendarEntry,
  buildStorageKey,
  createCalendarEntry,
  sortCalendarEntries,
  toggleCalendarEntry,
} from "./calendar-utils";

describe("calendar utilities", () => {
  it("creates a trimmed incomplete event entry", () => {
    const entry = createCalendarEntry(
      {
        title: "  Send payment reminder  ",
        date: "2026-07-27",
        type: "event",
      },
      new Date("2026-07-27T12:00:00.000Z"),
      "entry-1",
    );

    expect(entry).toEqual({
      id: "entry-1",
      title: "Send payment reminder",
      date: "2026-07-27",
      type: "event",
      completed: false,
      createdAt: "2026-07-27T12:00:00.000Z",
    });
  });

  it("rejects empty titles", () => {
    expect(() =>
      createCalendarEntry({
        title: "   ",
        date: "2026-07-27",
        type: "task",
      }),
    ).toThrow("Please add a short title before saving.");
  });

  it("toggles only the requested entry", () => {
    const entries: CalendarEntry[] = [
      {
        id: "first",
        title: "Call client",
        date: "2026-07-27",
        type: "event",
        completed: false,
        createdAt: "2026-07-27T10:00:00.000Z",
      },
      {
        id: "second",
        title: "Update invoice",
        date: "2026-07-27",
        type: "task",
        completed: true,
        createdAt: "2026-07-27T11:00:00.000Z",
      },
    ];

    expect(toggleCalendarEntry(entries, "first")).toEqual([
      { ...entries[0], completed: true },
      entries[1],
    ]);
  });

  it("sorts entries by creation time and namespaces storage keys by date", () => {
    const later: CalendarEntry = {
      id: "later",
      title: "Later task",
      date: "2026-07-27",
      type: "task",
      completed: false,
      createdAt: "2026-07-27T14:00:00.000Z",
    };
    const earlier: CalendarEntry = {
      id: "earlier",
      title: "Earlier event",
      date: "2026-07-27",
      type: "event",
      completed: false,
      createdAt: "2026-07-27T08:00:00.000Z",
    };

    expect(sortCalendarEntries([later, earlier])).toEqual([earlier, later]);
    expect(buildStorageKey("2026-07-27")).toBe("daily-calendar:2026-07-27");
  });
});
