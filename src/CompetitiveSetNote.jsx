import React, { useState } from 'react';

// Reminder shown above prompt lists: a prompt is answered against the
// competitive set selected in Spark, so check it before pasting.

const NAVY = '#1B2559';

export default function CompetitiveSetNote({ sets, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  if (!sets || sets.length === 0) return null;
  return (
    <div className="mb-6 p-4 rounded-xl border" style={{ backgroundColor: '#FFFBEB', borderColor: '#FDE68A' }} data-testid="set-note">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm" style={{ color: NAVY }}>
          <span className="font-semibold">Set your competitive set in Spark first.</span> It is chosen in the platform, not in the prompt, and Spark answers against whichever one is selected. HPE has {sets.length}: {sets.map((s) => s.short).join(', ')}.
        </p>
        <button onClick={() => setOpen(!open)} className="text-sm font-medium hover:underline shrink-0" style={{ color: '#4B9FE1' }}>
          {open ? 'Hide the sets' : 'See what is in each set'}
        </button>
      </div>
      {open && (
        <div className="mt-4 grid md:grid-cols-2 gap-3">
          {sets.map((s) => (
            <div key={s.name} className="bg-white p-3 rounded-lg border border-gray-200">
              <p className="text-sm font-semibold" style={{ color: NAVY }}>{s.name}</p>
              <p className="text-xs text-gray-500 mt-1">HPE compared with {s.brands.join(', ')}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
