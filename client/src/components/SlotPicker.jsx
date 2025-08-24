import React from 'react';
import { formatSlot } from '../ultils/time';

export default function SlotPicker({ slots = [], selected, onSelect }) {
  if (!slots.length) return <div className="text-center text-gray-400">No available slots.</div>;
  return (
    <div className="flex flex-col gap-3">
      {slots.map((s) => (
        <label
          key={s}
          className={`flex items-center gap-3 px-4 py-2 rounded-lg border transition-all duration-150 cursor-pointer 
            ${selected === s ? 'border-blue-500 bg-blue-50 shadow-sm' : 'border-gray-200 hover:bg-blue-50'}`}
        >
          <input
            type="radio"
            name="slot"
            value={s}
            checked={selected === s}
            onChange={() => onSelect(s)}
            className="accent-blue-600 w-4 h-4"
          />
          <span className={`text-gray-700 text-base ${selected === s ? 'font-semibold text-blue-700' : ''}`}>{formatSlot(s)}</span>
        </label>
      ))}
    </div>
  );
}
