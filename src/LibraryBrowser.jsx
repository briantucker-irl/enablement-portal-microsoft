import React, { useState, useMemo } from 'react';

// Search and browse every prompt in the portal, across all teams and roles.

const NAVY = '#1B2559';
const BLUE = '#4B9FE1';
const PAGE = 30;
const ALL = '__all__';

export default function LibraryBrowser({ roles, currentRole }) {
  const [query, setQuery] = useState('');
  const [role, setRole] = useState(ALL);
  const [type, setType] = useState('all');
  const [shown, setShown] = useState(PAGE);
  const [copied, setCopied] = useState(null);

  const roleNames = Object.keys(roles);
  const groups = [...new Set(roleNames.map((r) => roles[r].group || ''))];

  const allPrompts = useMemo(() => {
    const out = [];
    for (const name of roleNames) {
      for (const job of roles[name].jobs) {
        job.generalPrompts.forEach((text) => out.push({ text, role: name, job: job.name, type: 'general' }));
        job.trackPrompts.forEach((text) => out.push({ text, role: name, job: job.name, type: 'track' }));
      }
    }
    return out;
  }, [roles]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allPrompts.filter(
      (p) =>
        (role === ALL || p.role === role) &&
        (type === 'all' || p.type === type) &&
        (q === '' || p.text.toLowerCase().includes(q) || p.job.toLowerCase().includes(q))
    );
  }, [allPrompts, query, role, type]);

  const reset = (fn) => (value) => { fn(value); setShown(PAGE); };

  const handleCopy = (key, text) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const selectClass =
    'px-4 py-2.5 text-sm bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-blue-400 transition-colors';

  return (
    <div>
      <div className="mb-6">
        <h2 style={{ color: NAVY }} className="text-xl font-semibold">Browse all prompts</h2>
        <p className="text-sm text-gray-500 mt-1">
          Search every prompt in the portal, across all {roleNames.length} teams and roles. Click a prompt to copy it.
        </p>
      </div>

      <div className="bg-white p-4 rounded-xl border border-gray-200 mb-6 flex flex-wrap gap-3">
        <input
          type="text"
          value={query}
          aria-label="Search all prompts"
          placeholder="Search all prompts, for example trust, website, sentiment"
          onChange={(e) => reset(setQuery)(e.target.value)}
          className={`flex-1 min-w-[16rem] ${selectClass}`}
        />
        <select aria-label="Team or role" value={role} onChange={(e) => reset(setRole)(e.target.value)} className={selectClass}>
          <option value={ALL}>All teams and roles</option>
          {groups.map((g) =>
            g ? (
              <optgroup key={g} label={g}>
                {roleNames.filter((r) => (roles[r].group || '') === g).map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </optgroup>
            ) : (
              roleNames.filter((r) => !roles[r].group).map((r) => <option key={r} value={r}>{r}</option>)
            )
          )}
        </select>
        <select aria-label="Prompt type" value={type} onChange={(e) => reset(setType)(e.target.value)} className={selectClass}>
          <option value="all">All prompt types</option>
          <option value="general">General Purpose</option>
          <option value="track">Track™ Specific</option>
        </select>
      </div>

      <p className="text-sm text-gray-500 mb-4" data-testid="browse-count">
        {results.length} prompt{results.length !== 1 ? 's' : ''}
        {role !== ALL ? ` for ${role}` : ''}
        {currentRole && role === ALL && query === '' && type === 'all' ? '. Filter by team or role, or search by topic.' : ''}
      </p>

      <div className="space-y-3">
        {results.slice(0, shown).map((p, idx) => {
          const key = `${p.role}|${p.job}|${idx}`;
          const isTrack = p.type === 'track';
          return (
            <div
              key={key}
              onClick={() => handleCopy(key, p.text)}
              className="group p-5 rounded-xl border transition-all cursor-pointer hover:shadow-md"
              style={
                isTrack
                  ? { backgroundColor: 'rgba(75, 159, 225, 0.05)', borderColor: 'rgba(75, 159, 225, 0.2)' }
                  : { backgroundColor: '#ffffff', borderColor: '#e5e7eb' }
              }
            >
              <p style={{ color: NAVY }} className="text-sm leading-relaxed">{p.text}</p>
              <div className="flex items-center justify-between mt-3 gap-4">
                <span className="text-xs text-gray-500">
                  <span style={{ color: isTrack ? BLUE : undefined }}>{isTrack ? '◆' : '○'}</span>{' '}
                  {p.role} · {p.job}
                </span>
                <span className={`text-xs font-medium shrink-0 ${copied === key ? 'text-green-600' : 'text-gray-400 group-hover:text-blue-600'}`}>
                  {copied === key ? '✓ Copied!' : 'Click to copy'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {results.length === 0 && (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
          <p className="text-gray-400 mb-2">No prompts match</p>
          <button
            onClick={() => { setQuery(''); setRole(ALL); setType('all'); setShown(PAGE); }}
            style={{ color: BLUE }}
            className="text-sm font-medium hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}

      {results.length > shown && (
        <div className="text-center mt-6">
          <button
            onClick={() => setShown(shown + PAGE)}
            className="px-5 py-2.5 rounded-lg text-sm font-medium border border-gray-200 bg-white hover:border-blue-300"
            style={{ color: NAVY }}
          >
            Show more ({results.length - shown} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
