"use client";

import { useState } from "react";
import { ReservedRange } from "@/app/types";
import { getMonthName, toDateString, fromDateString } from "@/app/lib/utils";

interface CalendarProps {
  reservedDates: ReservedRange[];
  onRangeSelect: (start: Date | null, end: Date | null) => void;
  selectedStart: Date | null;
  selectedEnd: Date | null;
}

function isReserved(date: Date, reservedRanges: ReservedRange[]): boolean {
  const d = toDateString(date);
  return reservedRanges.some((r) => {
    return d >= r.start && d <= r.end;
  });
}

function isPast(date: Date): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date < today;
}

function isSelected(date: Date, start: Date | null, end: Date | null): boolean {
  if (!start) return false;
  const d = toDateString(date);
  if (end) {
    const s = toDateString(start);
    const e = toDateString(end);
    return d === s || d === e;
  }
  return toDateString(date) === toDateString(start);
}

function isInRange(date: Date, start: Date | null, end: Date | null): boolean {
  if (!start || !end) return false;
  const d = date.getTime();
  return d > start.getTime() && d < end.getTime();
}

function isToday(date: Date): boolean {
  const today = new Date();
  return toDateString(date) === toDateString(today);
}

function MonthCalendar({
  year,
  month,
  reservedDates,
  selectedStart,
  selectedEnd,
  onDayClick,
  onDayHover,
  hoverDate,
}: {
  year: number;
  month: number;
  reservedDates: ReservedRange[];
  selectedStart: Date | null;
  selectedEnd: Date | null;
  onDayClick: (date: Date) => void;
  onDayHover: (date: Date | null) => void;
  hoverDate: Date | null;
}) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();

  const days = ["D", "S", "T", "Q", "Q", "S", "S"];

  const endForHover = selectedEnd || hoverDate;

  return (
    <div>
      <div className="text-center font-serif font-bold text-[#1275E2] mb-4 text-lg">
        {getMonthName(month)} {year}
      </div>
      <div className="grid grid-cols-7 text-center gap-1">
        {days.map((d, i) => (
          <div key={i} className="text-[10px] font-bold text-gray-400 mb-1 h-9 flex items-center justify-center">
            {d}
          </div>
        ))}
        {/* Prev month filler */}
        {Array.from({ length: firstDay }).map((_, i) => (
          <div
            key={`prev-${i}`}
            className="cal-day cal-disabled text-gray-300"
          >
            {prevMonthDays - firstDay + i + 1}
          </div>
        ))}
        {/* Current month */}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const date = new Date(year, month, day);
          const reserved = isReserved(date, reservedDates);
          const past = isPast(date);
          const selected = isSelected(date, selectedStart, endForHover);
          const inRange = isInRange(date, selectedStart, endForHover);
          const today = isToday(date);

          let cls = "cal-day";
          if (reserved || past) cls += " cal-reserved";
          else if (selected) cls += " cal-selected";
          else if (inRange) cls += " cal-in-range";
          if (today && !selected) cls += " cal-today";

          return (
            <div
              key={day}
              className={cls}
              onClick={() => !reserved && !past && onDayClick(date)}
              onMouseEnter={() => !reserved && !past && onDayHover(date)}
              onMouseLeave={() => onDayHover(null)}
            >
              {day}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Calendar({ reservedDates, onRangeSelect, selectedStart, selectedEnd }: CalendarProps) {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [hoverDate, setHoverDate] = useState<Date | null>(null);

  const nextMonth2 = viewMonth === 11 ? 0 : viewMonth + 1;
  const nextYear2 = viewMonth === 11 ? viewYear + 1 : viewYear;

  function handlePrev() {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  }

  function handleNext() {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  }

  function handleDayClick(date: Date) {
    if (!selectedStart || (selectedStart && selectedEnd)) {
      onRangeSelect(date, null);
    } else {
      if (date < selectedStart) {
        onRangeSelect(date, selectedStart);
      } else {
        onRangeSelect(selectedStart, date);
      }
    }
  }

  return (
    <div>
      {/* Legend */}
      <div className="flex flex-wrap gap-4 mb-6 text-xs font-sans">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-gray-100 border border-gray-200" />
          <span className="text-gray-500">Livre</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-100" />
          <span className="text-gray-500">Reservado</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#74777F]" />
          <span className="text-gray-500">Selecionado</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#E7ECF6]" />
          <span className="text-gray-500">Periodo</span>
        </div>
      </div>

      {/* Nav */}
      <div className="flex justify-between items-center mb-4">
        <button
          onClick={handlePrev}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors"
        >
          <span className="material-symbols-outlined text-[#1275E2]">chevron_left</span>
        </button>
        <button
          onClick={handleNext}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors"
        >
          <span className="material-symbols-outlined text-[#1275E2]">chevron_right</span>
        </button>
      </div>

      {/* Calendars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <MonthCalendar
          year={viewYear}
          month={viewMonth}
          reservedDates={reservedDates}
          selectedStart={selectedStart}
          selectedEnd={selectedEnd}
          onDayClick={handleDayClick}
          onDayHover={setHoverDate}
          hoverDate={hoverDate}
        />
        <div className="hidden md:block">
          <MonthCalendar
            year={nextYear2}
            month={nextMonth2}
            reservedDates={reservedDates}
            selectedStart={selectedStart}
            selectedEnd={selectedEnd}
            onDayClick={handleDayClick}
            onDayHover={setHoverDate}
            hoverDate={hoverDate}
          />
        </div>
      </div>

      {/* Clear button */}
      {selectedStart && (
        <button
          onClick={() => onRangeSelect(null, null)}
          className="mt-4 text-xs text-gray-400 hover:text-red-400 transition-colors underline"
        >
          Limpar selecao
        </button>
      )}
    </div>
  );
}

