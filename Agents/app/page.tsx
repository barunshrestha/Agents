"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  CalendarEntry,
  CalendarEntryType,
  buildStorageKey,
  createCalendarEntry,
  getTodayInputValue,
  sortCalendarEntries,
  toggleCalendarEntry,
} from "./calendar-utils";

type StatusState =
  | { type: "idle"; message: string }
  | { type: "loading"; message: string }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

const initialStatus: StatusState = {
  type: "idle",
  message: "Choose a day and add your first event or task.",
};

export default function DailyCalendarPage() {
  const [selectedDate, setSelectedDate] = useState(getTodayInputValue);
  const [entries, setEntries] = useState<CalendarEntry[]>([]);
  const [title, setTitle] = useState("");
  const [entryType, setEntryType] = useState<CalendarEntryType>("event");
  const [status, setStatus] = useState<StatusState>({
    type: "loading",
    message: "Loading today's calendar...",
  });

  useEffect(() => {
    if (!selectedDate) {
      return;
    }

    let isCurrentDate = true;
    const loadTimer = window.setTimeout(() => {
      try {
        const storedEntries = window.localStorage.getItem(
          buildStorageKey(selectedDate),
        );
        const parsedEntries = storedEntries
          ? (JSON.parse(storedEntries) as CalendarEntry[])
          : [];

        if (!isCurrentDate) {
          return;
        }

        setEntries(sortCalendarEntries(parsedEntries));
        setStatus(
          parsedEntries.length
            ? {
                type: "success",
                message: `Loaded ${parsedEntries.length} item${
                  parsedEntries.length === 1 ? "" : "s"
                } for this day.`,
              }
            : initialStatus,
        );
      } catch {
        if (!isCurrentDate) {
          return;
        }

        setEntries([]);
        setStatus({
          type: "error",
          message: "We could not load this day's saved items.",
        });
      }
    }, 0);

    return () => {
      isCurrentDate = false;
      window.clearTimeout(loadTimer);
    };
  }, [selectedDate]);

  const completedCount = useMemo(
    () => entries.filter((entry) => entry.completed).length,
    [entries],
  );

  const persistEntries = (date: string, nextEntries: CalendarEntry[]) => {
    window.localStorage.setItem(
      buildStorageKey(date),
      JSON.stringify(nextEntries),
    );
  };

  const handleDateChange = (date: string) => {
    setSelectedDate(date);
    setStatus({ type: "loading", message: "Loading this day's items..." });
  };

  const handleAddEntry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!selectedDate) {
      setStatus({
        type: "error",
        message: "Pick a calendar date before saving.",
      });
      return;
    }

    try {
      const newEntry = createCalendarEntry({
        title,
        date: selectedDate,
        type: entryType,
      });

      const nextEntries = sortCalendarEntries([...entries, newEntry]);

      persistEntries(selectedDate, nextEntries);
      setEntries(nextEntries);
      setTitle("");
      setEntryType("event");
      setStatus({
        type: "success",
        message: `${newEntry.type === "event" ? "Event" : "Task"} added.`,
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "We could not add this item.",
      });
    }
  };

  const handleToggleEntry = (entryId: string) => {
    try {
      const nextEntries = toggleCalendarEntry(entries, entryId);

      persistEntries(selectedDate, nextEntries);
      setEntries(nextEntries);
      setStatus({
        type: "success",
        message: "Completion status updated.",
      });
    } catch {
      setStatus({
        type: "error",
        message: "We could not save your latest calendar change.",
      });
    }
  };

  return (
    <main className="calendar-page">
      <section className="hero" aria-labelledby="calendar-title">
        <p className="eyebrow">Daily planner</p>
        <h1 id="calendar-title">Log events and tasks for each day.</h1>
        <p className="hero-copy">
          Keep a simple daily record of what needs to happen, then check items
          off when they are complete.
        </p>
      </section>

      <section className="calendar-card" aria-label="Daily calendar controls">
        <div className="date-row">
          <label htmlFor="calendar-date">Calendar date</label>
          <input
            id="calendar-date"
            type="date"
            value={selectedDate}
            onChange={(event) => handleDateChange(event.target.value)}
          />
        </div>

        <form className="entry-form" onSubmit={handleAddEntry}>
          <div className="field-group">
            <label htmlFor="entry-title">Event or task title</label>
            <input
              id="entry-title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Example: Send payment reminder"
              maxLength={120}
            />
          </div>

          <div className="field-group">
            <label htmlFor="entry-type">Type</label>
            <select
              id="entry-type"
              value={entryType}
              onChange={(event) =>
                setEntryType(event.target.value as CalendarEntryType)
              }
            >
              <option value="event">Event</option>
              <option value="task">Task</option>
            </select>
          </div>

          <button type="submit">Add to day</button>
        </form>

        <div className={`status-message ${status.type}`} role="status">
          {status.message}
        </div>
      </section>

      <section className="agenda-card" aria-labelledby="agenda-title">
        <div className="agenda-header">
          <div>
            <p className="eyebrow">Agenda</p>
            <h2 id="agenda-title">Items for {selectedDate || "today"}</h2>
          </div>
          <span className="completion-pill">
            {completedCount}/{entries.length} complete
          </span>
        </div>

        {entries.length === 0 ? (
          <div className="empty-state">
            <h3>No items logged yet.</h3>
            <p>Add an event or task above to start planning this day.</p>
          </div>
        ) : (
          <ul className="entry-list">
            {entries.map((entry) => (
              <li className={entry.completed ? "completed" : ""} key={entry.id}>
                <label>
                  <input
                    type="checkbox"
                    checked={entry.completed}
                    onChange={() => handleToggleEntry(entry.id)}
                  />
                  <span>
                    <strong>{entry.title}</strong>
                    <small>{entry.type}</small>
                  </span>
                </label>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
