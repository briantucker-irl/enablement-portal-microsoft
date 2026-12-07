import React, { useState, useMemo, useEffect } from 'react';

const NAVY = '#1B2559';
const BLUE = '#4B9FE1';

const OUTPUT_OPTIONS = [
  { id: 'summary', label: 'A two-sentence summary', text: 'a two-sentence summary' },
  { id: 'changes', label: 'The three biggest changes', text: 'the three biggest changes' },
  { id: 'recommendation', label: 'One recommendation for my team', text: null },
  { id: 'table', label: 'A short table comparing the brands', text: 'a short table comparing the brands' },
];

const CUSTOM = 'custom';

function joinList(items) {
  if (items.length <= 1) return items.join('');
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;
}

function StepHeader({ number, title, hint }) {
  return (
    <div className="flex items-baseline gap-3 mb-4">
      <span
        className="w-6 h-6 shrink-0 rounded-full text-xs font-semibold flex items-center justify-center text-white"
        style={{ backgroundColor: BLUE }}
      >
        {number}
      </span>
      <div>
        <h3 style={{ color: NAVY }} className="text-sm font-semibold">{title}</h3>
        {hint && <p className="text-xs text-gray-500 mt-0.5">{hint}</p>}
      </div>
    </div>
  );
}

export default function PromptBuilder({ roleName, builder, brand = 'HPE' }) {
  const [goalIndex, setGoalIndex] = useState(0);
  const [fieldValue, setFieldValue] = useState('');
  const [customGoal, setCustomGoal] = useState('');
  const [customMeasure, setCustomMeasure] = useState(builder.measures[0]);
  const [outputs, setOutputs] = useState(['summary', 'changes']);
  const [recurring, setRecurring] = useState(false);
  const [copied, setCopied] = useState(false);

  // Reset when the person switches team.
  useEffect(() => {
    setGoalIndex(0);
    setFieldValue('');
    setCustomGoal('');
    setCustomMeasure(builder.measures[0]);
    setCopied(false);
  }, [roleName, builder]);

  const isCustom = goalIndex === CUSTOM;
  const goal = isCustom ? null : builder.goals[goalIndex];

  const toggleOutput = (id) => {
    setOutputs((prev) => (prev.includes(id) ? prev.filter((o) => o !== id) : [...prev, id]));
    setCopied(false);
  };

  const prompt = useMemo(() => {
    const parts = [];
    if (isCustom) {
      const text = customGoal.trim();
      if (!text) return '';
      parts.push(/[.!?]$/.test(text) ? text : `${text}.`);
      parts.push(
        `Using ${customMeasure}, show how ${brand} compares with the brands in this competitive set over the selected period and explain what is behind it.`
      );
    } else {
      const fill = (s) =>
        goal.field ? s.split(goal.field.token).join(fieldValue.trim() || goal.field.token) : s;
      parts.push(fill(goal.context));
      parts.push(fill(goal.ask));
      if (goal.note) parts.push(goal.note);
    }

    const wanted = OUTPUT_OPTIONS.filter((o) => outputs.includes(o.id)).map((o) =>
      o.id === 'recommendation' ? `one recommendation for the ${roleName} team` : o.text
    );
    if (wanted.length > 0) parts.push(`Return ${joinList(wanted)}.`);
    if (recurring) parts.push('Use the same headings every time so results can be compared from run to run.');
    return parts.join(' ');
  }, [isCustom, customGoal, customMeasure, goal, fieldValue, outputs, recurring, roleName, brand]);

  const needsField = !isCustom && goal.field && !fieldValue.trim();

  const handleCopy = () => {
    if (!prompt) return;
    navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      <div className="mb-6">
        <h2 style={{ color: NAVY }} className="text-xl font-semibold">Prompt Builder</h2>
        <p className="text-sm text-gray-500 mt-1">
          Answer three questions and copy a prompt written the way Spark™ works best.
        </p>
      </div>

      {/* Step 1: goal */}
      <div className="bg-white p-6 rounded-xl border border-gray-200 mb-4">
        <StepHeader number={1} title="What do you want to find out?" hint={`Goals for the ${roleName} team`} />
        <div className="grid md:grid-cols-2 gap-3">
          {builder.goals.map((g, idx) => (
            <button
              key={g.label}
              onClick={() => { setGoalIndex(idx); setFieldValue(''); setCopied(false); }}
              className={`text-left px-4 py-3 rounded-lg border text-sm transition-all ${
                goalIndex === idx ? 'bg-blue-50 border-blue-300' : 'border-gray-200 hover:border-blue-300'
              }`}
              style={{ color: goalIndex === idx ? BLUE : NAVY }}
            >
              {g.label}
            </button>
          ))}
          <button
            onClick={() => { setGoalIndex(CUSTOM); setCopied(false); }}
            className={`text-left px-4 py-3 rounded-lg border text-sm transition-all ${
              isCustom ? 'bg-blue-50 border-blue-300' : 'border-dashed border-gray-300 hover:border-blue-300'
            }`}
            style={{ color: isCustom ? BLUE : NAVY }}
          >
            Something else
          </button>
        </div>

        {!isCustom && goal.field && (
          <div className="mt-4">
            <label className="block text-xs font-medium text-gray-500 mb-1">{goal.field.label}</label>
            <input
              type="text"
              value={fieldValue}
              placeholder={goal.field.placeholder}
              onChange={(e) => { setFieldValue(e.target.value); setCopied(false); }}
              className="w-full md:w-1/2 px-4 py-2.5 text-sm bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-blue-400 transition-colors"
            />
          </div>
        )}

        {isCustom && (
          <div className="mt-4 grid md:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Your goal, in one sentence</label>
              <input
                type="text"
                value={customGoal}
                placeholder="For example, we are planning next quarter's campaign themes"
                onChange={(e) => { setCustomGoal(e.target.value); setCopied(false); }}
                className="w-full px-4 py-2.5 text-sm bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-blue-400 transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">What should Spark™ look at?</label>
              <select
                value={customMeasure}
                onChange={(e) => { setCustomMeasure(e.target.value); setCopied(false); }}
                className="w-full px-4 py-2.5 text-sm bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-blue-400 transition-colors"
              >
                {builder.measures.map((m) => (
                  <option key={m} value={m}>{m.charAt(0).toUpperCase() + m.slice(1)}</option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Step 2: output */}
      <div className="bg-white p-6 rounded-xl border border-gray-200 mb-4">
        <StepHeader number={2} title="What do you want back?" hint="Pick as many as you need" />
        <div className="grid md:grid-cols-2 gap-3">
          {OUTPUT_OPTIONS.map((o) => (
            <label
              key={o.id}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg border text-sm cursor-pointer transition-all ${
                outputs.includes(o.id) ? 'bg-blue-50 border-blue-300' : 'border-gray-200 hover:border-blue-300'
              }`}
              style={{ color: NAVY }}
            >
              <input type="checkbox" checked={outputs.includes(o.id)} onChange={() => toggleOutput(o.id)} />
              {o.label}
            </label>
          ))}
        </div>
        <label className="flex items-center gap-3 mt-4 text-sm cursor-pointer" style={{ color: NAVY }}>
          <input type="checkbox" checked={recurring} onChange={() => { setRecurring(!recurring); setCopied(false); }} />
          I will run this regularly, so keep the format the same each time
        </label>
      </div>

      {/* Step 3: selectors */}
      <div className="bg-white p-6 rounded-xl border border-gray-200 mb-4">
        <StepHeader number={3} title="Set these in Spark™ before you paste" hint="They are chosen in Spark's selectors, not typed into the prompt" />
        <ul className="text-sm space-y-2" style={{ color: NAVY }}>
          <li><span className="font-medium">Competitive set.</span> <span className="text-gray-600">Choose the set of brands you want HPE compared with.</span></li>
          <li>
            <span className="font-medium">Date range.</span>{' '}
            <span className="text-gray-600">
              {(!isCustom && goal.reminder) || 'Choose the period. With nothing selected, Spark compares the last 3 months with the 3 months before.'}
            </span>
          </li>
        </ul>
      </div>

      {/* Result */}
      <div
        className="p-6 rounded-xl border"
        style={{ backgroundColor: 'rgba(75, 159, 225, 0.05)', borderColor: 'rgba(75, 159, 225, 0.2)' }}
      >
        <h3 style={{ color: BLUE }} className="text-xs font-semibold uppercase tracking-wider mb-3">Your prompt</h3>
        {prompt ? (
          <p style={{ color: NAVY }} className="text-sm leading-relaxed" data-testid="built-prompt">{prompt}</p>
        ) : (
          <p className="text-sm text-gray-400">Describe your goal above to build the prompt.</p>
        )}
        <div className="flex items-center justify-between mt-4">
          <span className="text-xs text-gray-500">
            {needsField ? `Fill in "${goal.field.label}" above to replace ${goal.field.token}.` : ''}
          </span>
          <button
            onClick={handleCopy}
            disabled={!prompt}
            className="px-5 py-2.5 rounded-lg text-sm font-medium text-white transition-opacity disabled:opacity-40"
            style={{ backgroundColor: copied ? '#16a34a' : BLUE }}
          >
            {copied ? '✓ Copied!' : 'Copy prompt'}
          </button>
        </div>
      </div>
    </div>
  );
}
