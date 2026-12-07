import React, { useState, useMemo, useEffect } from 'react';

// Builds a prompt in the format Spark recommends: brand, a named metric or
// framework, time period, comparison scope, purpose, and output format.

const NAVY = '#1B2559';
const BLUE = '#4B9FE1';
const METRIC = 'metric';

const QUESTION_TYPES = [
  { id: 'value', label: 'The current value', usesScope: false },
  { id: 'compare', label: 'How it compares with competitors', usesScope: true },
  { id: 'change', label: 'How it changed and why', usesScope: true },
];

const FORMATS = [
  { id: 'short', label: 'A short answer', sentence: 'Give a short answer.' },
  { id: 'table', label: 'A table', sentence: 'Show the results in a table.' },
  { id: 'bullets', label: 'Bullet points', sentence: 'Use bullet points.' },
  { id: 'ranked', label: 'A ranked list', sentence: 'Give a ranked list.' },
];

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function formatRange(start, end) {
  const parse = (v) => {
    const [y, m, d] = v.split('-').map(Number);
    return { y, m, d };
  };
  const a = parse(start);
  const b = parse(end);
  const left = a.y === b.y ? `${MONTHS[a.m - 1]} ${a.d}` : `${MONTHS[a.m - 1]} ${a.d}, ${a.y}`;
  return `${left} to ${MONTHS[b.m - 1]} ${b.d}, ${b.y}`;
}

function Step({ number, title, hint, children }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 mb-4">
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
      {children}
    </div>
  );
}

function Choice({ active, onClick, children, dashed }) {
  return (
    <button
      onClick={onClick}
      className={`text-left px-4 py-3 rounded-lg border text-sm transition-all ${
        active ? 'bg-blue-50 border-blue-300' : `${dashed ? 'border-dashed border-gray-300' : 'border-gray-200'} hover:border-blue-300`
      }`}
      style={{ color: active ? BLUE : NAVY }}
    >
      {children}
    </button>
  );
}

const inputClass =
  'px-4 py-2.5 text-sm bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-blue-400 transition-colors';

export default function PromptBuilder({ roleName, builder, brand = 'HPE', sets = [] }) {
  const hasSets = sets.length > 0;
  const [setIndex, setSetIndex] = useState(0);
  const [pickedBrands, setPickedBrands] = useState([]);
  const hasQuestions = builder.questions && builder.questions.length > 0;
  const [selection, setSelection] = useState(hasQuestions ? 0 : METRIC);
  const [fieldValue, setFieldValue] = useState('');
  const [measureIndex, setMeasureIndex] = useState(0);
  const [questionType, setQuestionType] = useState('compare');
  const [scopeMode, setScopeMode] = useState('full');
  const [brands, setBrands] = useState('');
  const [timeMode, setTimeMode] = useState('selected');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [purpose, setPurpose] = useState(builder.purposes[0] || '');
  const [format, setFormat] = useState('table');
  const [recurring, setRecurring] = useState(false);
  const [copied, setCopied] = useState(false);

  // Reset the role-specific choices when the person switches team or role.
  useEffect(() => {
    setSelection(hasQuestions ? 0 : METRIC);
    setFieldValue('');
    setMeasureIndex(0);
    setPurpose(builder.purposes[0] || '');
    setCopied(false);
  }, [roleName, builder, hasQuestions]);

  const isMetric = selection === METRIC;
  const question = isMetric ? null : builder.questions[selection];
  const measure = builder.measures[measureIndex] || builder.measures[0];
  const type = QUESTION_TYPES.find((t) => t.id === questionType);

  const usesScope = isMetric ? type.usesScope : question.usesScope !== false;
  const usesTime = isMetric ? true : question.usesTime !== false;

  const activeSet = hasSets ? sets[setIndex] : null;
  const listBrands = (items) =>
    items.length <= 1 ? items.join('') : items.length === 2 ? items.join(' and ') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
  const specificBrands = hasSets ? listBrands(pickedBrands) : brands.trim();
  const scopePhrase = scopeMode === 'full' ? 'the full competitive set' : specificBrands || '[brands to compare]';
  const hasDates = Boolean(startDate && endDate);
  const timePhrase =
    timeMode === 'selected' ? 'over the selected date range' : hasDates ? `from ${formatRange(startDate, endDate)}` : 'from [start date] to [end date]';

  const prompt = useMemo(() => {
    let ask;
    let note;
    if (isMetric) {
      if (questionType === 'value') ask = `What is ${brand}'s ${measure.phrase} ${timePhrase}?`;
      else if (questionType === 'compare') ask = `How does ${brand}'s ${measure.phrase} compare with ${scopePhrase} ${timePhrase}?`;
      else ask = `How has ${brand}'s ${measure.phrase} changed ${timePhrase} compared with ${scopePhrase}, and what is behind the change?`;
      note = measure.note;
    } else {
      ask = question.ask;
      if (question.field) ask = ask.split(question.field.token).join(fieldValue.trim() || question.field.token);
      ask = ask.split('{scope}').join(scopePhrase).split('{time}').join(timePhrase);
      note = question.note;
    }
    ask = ask.replace(/\s+/g, ' ').replace(/ ([,?.])/g, '$1').trim();

    const parts = [ask, FORMATS.find((f) => f.id === format).sentence];
    if (purpose.trim()) parts.push(`This is for ${purpose.trim().replace(/[.!?]+$/, '')}.`);
    if (note) parts.push(note);
    if (recurring) parts.push('Keep the same format each time so I can compare results from run to run.');
    return parts.join(' ');
  }, [isMetric, questionType, measure, question, fieldValue, scopePhrase, timePhrase, format, purpose, recurring, brand]);

  const missing = [];
  if (!isMetric && question.field && !fieldValue.trim()) missing.push(question.field.label.replace(/\?$/, '').toLowerCase());
  if (usesScope && scopeMode === 'specific' && !specificBrands) missing.push('the brands to compare');
  if (usesTime && timeMode === 'dates' && !hasDates) missing.push('the dates');

  const touch = (fn) => (value) => { fn(value); setCopied(false); };

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  let n = 0;

  return (
    <div>
      <div className="mb-6">
        <h2 style={{ color: NAVY }} className="text-xl font-semibold">Prompt Builder</h2>
        <p className="text-sm text-gray-500 mt-1">
          Spark™ works best when a prompt names the brand, one metric or comparison, the time period, what the answer is for, and the format you want. Answer the questions below and copy the result.
        </p>
      </div>

      <Step number={++n} title="What do you want to know?" hint={hasQuestions ? `Questions for ${roleName}, or build from a metric` : 'Pick one metric and one question'}>
        <div className="grid md:grid-cols-2 gap-3">
          {hasQuestions && builder.questions.map((q, idx) => (
            <Choice key={q.label} active={selection === idx} onClick={() => { setSelection(idx); setFieldValue(''); setCopied(false); }}>
              {q.label}
            </Choice>
          ))}
          {hasQuestions && (
            <Choice dashed active={isMetric} onClick={() => { setSelection(METRIC); setCopied(false); }}>
              Build from a metric
            </Choice>
          )}
        </div>

        {!isMetric && question.field && (
          <div className="mt-4">
            <label className="block text-xs font-medium text-gray-500 mb-1">{question.field.label}</label>
            <input
              type="text"
              value={fieldValue}
              placeholder={question.field.placeholder}
              onChange={(e) => touch(setFieldValue)(e.target.value)}
              className={`w-full md:w-1/2 ${inputClass}`}
            />
          </div>
        )}

        {isMetric && (
          <div className={`grid md:grid-cols-2 gap-3 ${hasQuestions ? 'mt-4' : ''}`}>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Metric</label>
              <select
                aria-label="Metric"
                value={measureIndex}
                onChange={(e) => touch(setMeasureIndex)(Number(e.target.value))}
                className={`w-full ${inputClass}`}
              >
                {builder.measures.map((m, idx) => (
                  <option key={m.label} value={idx}>{m.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Question</label>
              <select
                aria-label="Question"
                value={questionType}
                onChange={(e) => touch(setQuestionType)(e.target.value)}
                className={`w-full ${inputClass}`}
              >
                {QUESTION_TYPES.map((t) => (
                  <option key={t.id} value={t.id}>{t.label}</option>
                ))}
              </select>
            </div>
          </div>
        )}
      </Step>

      {hasSets && (
        <Step number={++n} title="Which competitive set?" hint="Spark answers against the set selected in your session, so pick the one this question belongs to">
          <div className="grid md:grid-cols-2 gap-3">
            {sets.map((cs, idx) => (
              <Choice key={cs.name} active={setIndex === idx} onClick={() => { setSetIndex(idx); setPickedBrands([]); setCopied(false); }}>
                <span className="block font-medium">{cs.name}</span>
                <span className="block text-xs text-gray-500 mt-1">{cs.brands.join(', ')}</span>
              </Choice>
            ))}
          </div>
          {usesScope && (
            <div className="mt-5">
              <p className="text-xs font-medium text-gray-500 mb-2">Compare HPE with</p>
              <div className="grid md:grid-cols-2 gap-3">
                <Choice active={scopeMode === 'full'} onClick={() => touch(setScopeMode)('full')}>Every brand in the set</Choice>
                <Choice active={scopeMode === 'specific'} onClick={() => touch(setScopeMode)('specific')}>Specific brands from the set</Choice>
              </div>
              {scopeMode === 'specific' && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {activeSet.brands.map((b) => {
                    const on = pickedBrands.includes(b);
                    return (
                      <button
                        key={b}
                        aria-pressed={on}
                        onClick={() => touch(setPickedBrands)(on ? pickedBrands.filter((x) => x !== b) : [...pickedBrands, b])}
                        className={`px-3 py-1.5 rounded-full border text-xs transition-all ${on ? 'bg-blue-50 border-blue-300' : 'border-gray-200 hover:border-blue-300'}`}
                        style={{ color: on ? BLUE : NAVY }}
                      >
                        {b}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </Step>
      )}

      {!hasSets && usesScope && (
        <Step number={++n} title="Compared with whom?" hint="Spark compares against the competitive set selected in your session">
          <div className="grid md:grid-cols-2 gap-3">
            <Choice active={scopeMode === 'full'} onClick={() => touch(setScopeMode)('full')}>The full competitive set</Choice>
            <Choice active={scopeMode === 'specific'} onClick={() => touch(setScopeMode)('specific')}>Specific brands</Choice>
          </div>
          {scopeMode === 'specific' && (
            <input
              type="text"
              value={brands}
              placeholder="For example, Dell, Cisco and IBM"
              aria-label="Brands to compare"
              onChange={(e) => touch(setBrands)(e.target.value)}
              className={`mt-4 w-full md:w-1/2 ${inputClass}`}
            />
          )}
        </Step>
      )}

      {usesTime && (
        <Step number={++n} title="For what time period?" hint="Without dates, Spark uses the date range selected in your session">
          <div className="grid md:grid-cols-2 gap-3">
            <Choice active={timeMode === 'selected'} onClick={() => touch(setTimeMode)('selected')}>The date range selected in Spark</Choice>
            <Choice active={timeMode === 'dates'} onClick={() => touch(setTimeMode)('dates')}>Specific dates</Choice>
          </div>
          {timeMode === 'dates' && (
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm" style={{ color: NAVY }}>
              <input type="date" aria-label="Start date" value={startDate} onChange={(e) => touch(setStartDate)(e.target.value)} className={inputClass} />
              <span>to</span>
              <input type="date" aria-label="End date" value={endDate} onChange={(e) => touch(setEndDate)(e.target.value)} className={inputClass} />
            </div>
          )}
        </Step>
      )}

      <Step number={++n} title="What is the answer for?" hint="This tells Spark how much detail to include">
        <div className="flex flex-wrap gap-2 mb-3">
          {builder.purposes.map((p) => (
            <button
              key={p}
              onClick={() => touch(setPurpose)(p)}
              className={`px-3 py-1.5 rounded-full border text-xs transition-all ${
                purpose === p ? 'bg-blue-50 border-blue-300' : 'border-gray-200 hover:border-blue-300'
              }`}
              style={{ color: purpose === p ? BLUE : NAVY }}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
        <input
          type="text"
          value={purpose}
          aria-label="Purpose"
          placeholder="For example, a board update"
          onChange={(e) => touch(setPurpose)(e.target.value)}
          className={`w-full md:w-1/2 ${inputClass}`}
        />
      </Step>

      <Step number={++n} title="What format do you want?">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {FORMATS.map((f) => (
            <Choice key={f.id} active={format === f.id} onClick={() => touch(setFormat)(f.id)}>{f.label}</Choice>
          ))}
        </div>
        <label className="flex items-center gap-3 mt-4 text-sm cursor-pointer" style={{ color: NAVY }}>
          <input type="checkbox" checked={recurring} onChange={() => touch(setRecurring)(!recurring)} />
          I will run this regularly, so keep the format the same each time
        </label>
      </Step>

      <div className="p-6 rounded-xl border" style={{ backgroundColor: 'rgba(75, 159, 225, 0.05)', borderColor: 'rgba(75, 159, 225, 0.2)' }}>
        {hasSets && (
          <div className="mb-4 p-3 rounded-lg border text-sm" style={{ backgroundColor: '#FFFBEB', borderColor: '#FDE68A', color: NAVY }} data-testid="set-callout">
            <span className="font-semibold">First, in Spark:</span> select the competitive set <span className="font-semibold">{activeSet.name}</span>. Then paste the prompt.
          </div>
        )}
        <h3 style={{ color: BLUE }} className="text-xs font-semibold uppercase tracking-wider mb-3">Your prompt</h3>
        <p style={{ color: NAVY }} className="text-sm leading-relaxed" data-testid="built-prompt">{prompt}</p>
        <div className="flex items-center justify-between gap-4 mt-4">
          <span className="text-xs text-gray-500">
            {missing.length > 0 ? `Still to fill in: ${missing.join(', ')}.` : ''}
          </span>
          <button
            onClick={handleCopy}
            className="shrink-0 px-5 py-2.5 rounded-lg text-sm font-medium text-white"
            style={{ backgroundColor: copied ? '#16a34a' : BLUE }}
          >
            {copied ? '✓ Copied!' : 'Copy prompt'}
          </button>
        </div>
        {(!hasSets || (usesTime && timeMode === 'dates') || (!isMetric && question.reminder)) && (
        <div className="mt-4 pt-4 border-t text-xs text-gray-600 space-y-1" style={{ borderColor: 'rgba(75, 159, 225, 0.2)' }}>
          {!hasSets && <p><span className="font-medium" style={{ color: NAVY }}>Before you paste:</span> check that the competitive set in your Spark session is the one you want.</p>}
          {usesTime && timeMode === 'dates' && <p>Set the same dates in Spark's date selector as well, so the session and the prompt agree.</p>}
          {!isMetric && question.reminder && <p>{question.reminder}</p>}
        </div>
        )}
      </div>
    </div>
  );
}
