import React, { useState, useMemo, useEffect } from 'react';
import './index.css';
import supabase from './supabaseClient.js';
import BlueOceanHelpCenter from './HelpCenter.jsx';
import PromptBuilder from './PromptBuilder.jsx';
import LibraryBrowser from './LibraryBrowser.jsx';
import CompetitiveSetNote from './CompetitiveSetNote.jsx';

import awsConfig from '../customers/aws/config.js';
import awsRoles from '../customers/aws/roles.js';
import microsoftConfig from '../customers/microsoft/config.js';
import microsoftRoles from '../customers/microsoft/roles.js';
import genericConfig from '../customers/generic/config.js';
import genericRoles from '../customers/generic/roles.js';
import eplanRittalConfig from '../customers/eplan-rittal/config.js';
import eplanRittalRoles from '../customers/eplan-rittal/roles.js';
import hpeConfig from '../customers/hpe/config.js';
import hpeRoles from '../customers/hpe/roles.js';

const CUSTOMER = import.meta.env.VITE_CUSTOMER || 'aws';
const CUSTOMER_MAP = {
  aws: { config: awsConfig, roles: awsRoles },
  microsoft: { config: microsoftConfig, roles: microsoftRoles },
  generic: { config: genericConfig, roles: genericRoles },
  'eplan-rittal': { config: eplanRittalConfig, roles: eplanRittalRoles },
  hpe: { config: hpeConfig, roles: hpeRoles },
};
const { config, roles: ROLES_DATA } = CUSTOMER_MAP[CUSTOMER] || CUSTOMER_MAP.aws;

const LEARNING_MODULES = [
  {
    number: 1,
    title: 'Settings',
    duration: '5 min',
    embed: 'https://player.vimeo.com/video/1169207341?h=c68367cbb7&badge=0&autopause=0&player_id=0&app_id=58479',
  },
  {
    number: 2,
    title: 'Track™',
    duration: '4 min',
    embed: 'https://player.vimeo.com/video/1169208226?h=eaa48cf9dc&badge=0&autopause=0&player_id=0&app_id=58479',
  },
  {
    number: 3,
    title: 'Stories™',
    duration: '4 min',
    embed: 'https://player.vimeo.com/video/1169208751?h=d61344f259&badge=0&autopause=0&player_id=0&app_id=58479',
  },
  {
    number: 4,
    title: 'Spark™',
    duration: '2 min',
    embed: 'https://player.vimeo.com/video/1169209465?h=74725fb3de&badge=0&autopause=0&player_id=0&app_id=58479',
  },
];

const SparkIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none">
    <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="url(#sparkGradient)"/>
    <defs>
      <linearGradient id="sparkGradient" x1="2" y1="2" x2="22" y2="22">
        <stop stopColor="#8B5CF6"/>
        <stop offset="1" stopColor="#3B82F6"/>
      </linearGradient>
    </defs>
  </svg>
);

function AdminView() {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    async function fetchSubmissions() {
      const { data, error: fetchError } = await supabase
        .from('worksheet_submissions')
        .select('*')
        .eq('customer_id', config.id)
        .order('created_at', { ascending: false });
      if (fetchError) {
        setError('Failed to load submissions.');
      } else {
        setSubmissions(data || []);
      }
      setLoading(false);
    }
    fetchSubmissions();
  }, []);

  const formatDate = (iso) => {
    const d = new Date(iso);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const downloadCSV = () => {
    const headers = ['Name', 'Department', 'Role/Title', 'Date', 'Marketing Priorities', 'Focus Areas', 'Key Questions', 'Insight Frequency', 'Who Else Benefits', 'Hardest Part', 'Previous Experience'];
    const escape = (val) => {
      if (val == null) return '';
      const str = Array.isArray(val) ? val.join(', ') : String(val);
      return str.includes(',') || str.includes('"') || str.includes('\n') ? `"${str.replace(/"/g, '""')}"` : str;
    };
    const rows = submissions.map(s => [
      escape(s.name), escape(s.department), escape(s.role_title), formatDate(s.created_at),
      escape(s.marketing_priorities), escape(s.focus_areas), escape(s.key_questions),
      escape(s.insight_frequency), escape(s.who_else_benefits), escape(s.hardest_part), escape(s.previous_experience)
    ].join(','));
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const today = new Date().toISOString().split('T')[0];
    a.download = `worksheet-submissions-${config.id}-${today}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const DetailRow = ({ label, value }) => {
    if (!value || (Array.isArray(value) && value.length === 0)) return null;
    return (
      <div className="mb-4">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">{label}</p>
        {Array.isArray(value) ? (
          <div className="flex flex-wrap gap-2">
            {value.map((v, i) => (
              <span key={i} className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs rounded-full font-medium">{v}</span>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-700 whitespace-pre-wrap">{value}</p>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F7F7F5' }}>
      {/* Header */}
      <header className="w-full px-6 py-4 flex items-center justify-between" style={{ backgroundColor: '#03085a' }}>
        <a href="/" className="text-white text-lg font-bold hover:opacity-80 transition-opacity">BlueOcean</a>
        <h1 className="text-white text-sm font-medium">Worksheet Submissions</h1>
        <div className="w-20" />
      </header>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 style={{ color: '#1B2559' }} className="text-2xl font-semibold">Submissions</h2>
            {!loading && !error && (
              <p className="text-sm text-gray-500 mt-1">{submissions.length} response{submissions.length !== 1 ? 's' : ''} · {config.title}</p>
            )}
          </div>
          {submissions.length > 0 && (
            <button
              onClick={downloadCSV}
              className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
              style={{ color: '#1B2559' }}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
              </svg>
              Download CSV
            </button>
          )}
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="w-8 h-8 border-2 border-gray-200 border-t-blue-500 rounded-full animate-spin" />
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-sm text-red-700">{error}</div>
        )}

        {/* Empty */}
        {!loading && !error && submissions.length === 0 && (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <svg className="w-12 h-12 mx-auto mb-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
            </svg>
            <p className="text-gray-500 text-sm">No submissions yet.</p>
          </div>
        )}

        {/* Desktop Table */}
        {!loading && !error && submissions.length > 0 && (
          <>
            <div className="hidden md:block bg-white rounded-xl border border-gray-200 overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Name</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Department</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Role</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Date</th>
                    <th className="w-10 px-4 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {submissions.map((s) => (
                    <React.Fragment key={s.id}>
                      <tr
                        onClick={() => setExpandedId(expandedId === s.id ? null : s.id)}
                        className="border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors"
                      >
                        <td className="px-6 py-4 text-sm font-medium" style={{ color: '#1B2559' }}>{s.name}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{s.department}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{s.role_title}</td>
                        <td className="px-6 py-4 text-sm text-gray-500">{formatDate(s.created_at)}</td>
                        <td className="px-4 py-4 text-gray-400">
                          <svg className={`w-4 h-4 transition-transform ${expandedId === s.id ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                          </svg>
                        </td>
                      </tr>
                      {expandedId === s.id && (
                        <tr>
                          <td colSpan={5} className="px-6 py-5 bg-gray-50/50">
                            <div className="grid grid-cols-2 gap-x-8 gap-y-1">
                              <DetailRow label="Marketing Priorities" value={s.marketing_priorities} />
                              <DetailRow label="Focus Areas" value={s.focus_areas} />
                              <DetailRow label="Key Questions" value={s.key_questions} />
                              <DetailRow label="Insight Frequency" value={s.insight_frequency} />
                              <DetailRow label="Who Else Benefits" value={s.who_else_benefits} />
                              <DetailRow label="Hardest Part" value={s.hardest_part} />
                              <DetailRow label="Previous Experience" value={s.previous_experience} />
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-4">
              {submissions.map((s) => (
                <div key={s.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                  <div
                    onClick={() => setExpandedId(expandedId === s.id ? null : s.id)}
                    className="px-4 py-4 cursor-pointer"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-medium" style={{ color: '#1B2559' }}>{s.name}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{s.role_title} · {s.department}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400">{formatDate(s.created_at)}</span>
                        <svg className={`w-4 h-4 text-gray-400 transition-transform ${expandedId === s.id ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  {expandedId === s.id && (
                    <div className="px-4 pb-4 pt-2 border-t border-gray-100">
                      <DetailRow label="Marketing Priorities" value={s.marketing_priorities} />
                      <DetailRow label="Focus Areas" value={s.focus_areas} />
                      <DetailRow label="Key Questions" value={s.key_questions} />
                      <DetailRow label="Insight Frequency" value={s.insight_frequency} />
                      <DetailRow label="Who Else Benefits" value={s.who_else_benefits} />
                      <DetailRow label="Hardest Part" value={s.hardest_part} />
                      <DetailRow label="Previous Experience" value={s.previous_experience} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function App() {
  if (window.location.pathname === '/admin') return <AdminView />;
  return <Portal />;
}

// ─── The Difference Page ──────────────────────────────────────────────────────
function TheDifference() {
  const [lightbox, setLightbox] = useState(false);

  useEffect(() => {
    if (!lightbox) return;
    const handleKey = (e) => { if (e.key === 'Escape') setLightbox(false); };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightbox]);

  const tableRows = [
    {
      question: "How is our brand performing?",
      generic: "Industry trends, public news",
      tag: "Precise",
      answer: "Real-time BlueScore + competitive ranking vs. cohort",
    },
    {
      question: "What are customers saying?",
      generic: "Summaries of public reviews",
      tag: "Sourced",
      answer: "Sentiment across 1,500+ sources with time-series trends",
    },
    {
      question: "How do we compare to competitors?",
      generic: "Public perception, news articles",
      tag: "Scored",
      answer: "Cohort-scored metrics across all 5 brand health factors",
    },
    {
      question: "What should we do next?",
      generic: "Generic best practices",
      tag: "Actionable",
      answer: "Recommendations tied to specific competitive gaps and signals",
    },
  ];

  const cards = [
    {
      num: "1",
      title: "Proprietary data infrastructure",
      body: "Continuously monitors 1,500+ sources across owned, earned, and paid channels \u2014 tracking 150+ brand signals. Data refreshes weekly with 30\u201390 day media spend coverage.",
      stat: "1,500+ sources",
    },
    {
      num: "2",
      title: "Competitive scoring, not generic answers",
      body: "Proprietary weighted algorithms evaluate Awareness, Distinctiveness, Consistency, Impact, and Trust \u2014 synthesized into a single BlueScore with up to 5 levels of metric hierarchy.",
      stat: "5-factor BlueScore",
    },
    {
      num: "3",
      title: "AI trained on marketing, not everything",
      body: "Continuously trained on real marketing questions and expert answers. Pairs quantitative metrics with qualitative signals and delivers citation-based intelligence with transparent sourcing.",
      stat: "Marketing-specific LLM",
    },
  ];

  return (
    <div style={{ maxWidth: 900, margin: "0 auto" }}>
      {/* 1. PAGE HEADER */}
      <div style={{ padding: "40px 40px 0" }}>
        <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#f5c518", marginBottom: 8 }}>
          Platform Intelligence
        </div>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: "#0d1b35", margin: "0 0 12px" }}>
          BlueOcean vs Generic LLM
        </h1>
        <p style={{ fontSize: 14, color: "#6b7a8d", lineHeight: 1.7, maxWidth: 560, margin: 0 }}>
          Generic LLMs are trained on the open internet. BlueOcean is built for one job: giving brand marketers the competitive intelligence they actually need, when they need it.
        </p>
      </div>

      {/* 2. INFOGRAPHIC SECTION */}
      <div style={{ padding: "32px 40px 0" }}>
        <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", color: "#9aa5b4", marginBottom: 12 }}>
          How it works
        </div>

        <div style={{ background: "#0d1b35", borderRadius: 12, overflow: "hidden", marginBottom: 36 }}>
          {/* Top bar */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>
              BlueOcean vs Generic LLM — architecture overview
            </span>
            <span style={{ background: "#f5c518", color: "#0d1b35", fontSize: 9, fontWeight: 700, textTransform: "uppercase", padding: "3px 8px", borderRadius: 4 }}>
              Infographic
            </span>
          </div>

          {/* Full-width image — click to expand */}
          <img
            src="/BlueOcean V Generic Infographic.png"
            alt="BlueOcean vs Generic LLM architecture comparison"
            onClick={() => setLightbox(true)}
            style={{ width: "100%", display: "block", cursor: "pointer" }}
          />

          {/* Three-column metadata bar */}
          <div style={{ display: "flex", gap: 32, padding: "16px 20px 20px" }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 9, textTransform: "uppercase", letterSpacing: "0.07em", color: "rgba(255,255,255,0.3)", marginBottom: 6 }}>What you're seeing</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", lineHeight: 1.55 }}>
                A side-by-side view of how a generic LLM and BlueOcean process a marketer's question — from input to insight.
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 9, textTransform: "uppercase", letterSpacing: "0.07em", color: "rgba(255,255,255,0.3)", marginBottom: 6 }}>The key difference</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", lineHeight: 1.55 }}>
                BlueOcean routes through a proprietary data fabric and specialist agent layer — not just a single model trained on public data.
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 9, textTransform: "uppercase", letterSpacing: "0.07em", color: "rgba(255,255,255,0.3)", marginBottom: 6 }}>Data footprint</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", lineHeight: 1.55, marginBottom: 10 }}>
                Always-on surveillance across business, brand, and customer signals.
              </div>
              <span style={{ background: "rgba(245,197,24,0.12)", border: "1px solid rgba(245,197,24,0.25)", borderRadius: 20, padding: "4px 12px", fontSize: 11, color: "#f5c518" }}>
                ✓ 3,000+ data points monitored
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. THREE DIFFERENTIATOR CARDS */}
      <div style={{ padding: "0 40px", marginBottom: 32 }}>
        <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", color: "#9aa5b4", marginBottom: 12 }}>
          Three core differentiators
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
          {cards.map((card) => (
            <div key={card.num} style={{ background: "#fff", border: "1px solid #e0e4ec", borderRadius: 10, padding: 20 }}>
              <div style={{ width: 26, height: 26, borderRadius: "50%", background: "#0d1b35", color: "#f5c518", fontSize: 11, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                {card.num}
              </div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#0d1b35", marginBottom: 6 }}>
                {card.title}
              </div>
              <div style={{ fontSize: 12, color: "#6b7a8d", lineHeight: 1.65, marginBottom: 12 }}>
                {card.body}
              </div>
              <span style={{ fontSize: 11, color: "#1251a3", background: "#e8eef9", border: "1px solid #c5d3ef", borderRadius: 4, padding: "4px 10px" }}>
                {card.stat}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 4. COMPARISON TABLE */}
      <div style={{ padding: "0 40px", marginBottom: 32 }}>
        <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", color: "#9aa5b4", marginBottom: 12 }}>
          Seeing the difference in practice
        </div>

        <div style={{ background: "#fff", border: "1px solid #e0e4ec", borderRadius: 10, overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.07em", color: "#9aa5b4", fontWeight: 600, textAlign: "left", padding: "10px 16px", borderBottom: "1px solid #e8ecf2", width: "30%" }}>
                  Your question
                </th>
                <th style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.07em", color: "#9aa5b4", fontWeight: 600, textAlign: "left", padding: "10px 16px", borderBottom: "1px solid #e8ecf2", background: "#fafbfc", width: "30%" }}>
                  Generic LLM
                </th>
                <th style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.07em", color: "#1251a3", fontWeight: 600, textAlign: "left", padding: "10px 16px", borderBottom: "1px solid #e8ecf2", background: "#eef2fb", width: "40%" }}>
                  BlueOcean
                </th>
              </tr>
            </thead>
            <tbody>
              {tableRows.map((row, i) => {
                const isLast = i === tableRows.length - 1;
                const cellBorder = isLast ? "none" : "1px solid #f1f3f5";
                return (
                  <tr key={i}>
                    <td style={{ fontSize: 12, padding: "11px 16px", borderBottom: cellBorder, verticalAlign: "top", color: "#0d1b35" }}>
                      {row.question}
                    </td>
                    <td style={{ fontSize: 12, padding: "11px 16px", borderBottom: cellBorder, verticalAlign: "top", background: "#fafbfc", color: "#9aa5b4" }}>
                      {row.generic}
                    </td>
                    <td style={{ fontSize: 12, padding: "11px 16px", borderBottom: cellBorder, verticalAlign: "top", background: "#f5f8ff", color: "#0d1b35" }}>
                      <span style={{ fontSize: 10, color: "#1251a3", fontWeight: 600, display: "block", marginBottom: 3 }}>
                        ✓ {row.tag}
                      </span>
                      {row.answer}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 5. BOTTOM LINE BANNER */}
      <div style={{ padding: "0 40px 60px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, background: "#0d1b35", borderRadius: 10, padding: "22px 24px" }}>
          <div style={{ width: 40, height: 40, borderRadius: "50%", background: "rgba(245,197,24,0.15)", border: "1px solid rgba(245,197,24,0.3)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 16, color: "#f5c518" }}>
            ◆
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#fff", marginBottom: 5 }}>
              The bottom line
            </div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.55)", lineHeight: 1.6 }}>
              Generic LLMs tell you what's publicly known. BlueOcean delivers what's strategically relevant — always-on competitive surveillance, real-time brand performance data, and AI built to answer the questions marketers actually ask.
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox overlay */}
      {lightbox && (
        <div
          onClick={() => setLightbox(false)}
          style={{ position: "fixed", inset: 0, zIndex: 9999, background: "rgba(0,0,0,0.92)", overflowY: "auto", cursor: "zoom-out" }}
        >
          <div style={{ position: "sticky", top: 0, textAlign: "right", padding: "12px 24px", zIndex: 1 }}>
            <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}>Click anywhere or press Esc to close</span>
          </div>
          <div style={{ padding: "0 24px 24px" }}>
            <img
              src="/BlueOcean V Generic Infographic.png"
              alt="BlueOcean vs Generic LLM architecture comparison"
              style={{ width: "100%", display: "block", borderRadius: 8 }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function Portal() {
  const [showLanding, setShowLanding] = useState(true);
  const [showOrientation, setShowOrientation] = useState(false);
  const [showLearningPath, setShowLearningPath] = useState(false);
  const [showWorksheet, setShowWorksheet] = useState(false);
  const [showHelpCenter, setShowHelpCenter] = useState(false);
  const [showDifference, setShowDifference] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);
  const [activeJob, setActiveJob] = useState(0);
  const [copiedPrompt, setCopiedPrompt] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Worksheet form state
  const emptyWorksheetForm = {
    name: '', department: '', role_title: '', marketing_priorities: '',
    focus_areas: [], key_questions: '', insight_frequency: '',
    who_else_benefits: '', hardest_part: '', previous_experience: ''
  };
  const [worksheetForm, setWorksheetForm] = useState(emptyWorksheetForm);
  const [worksheetSubmitting, setWorksheetSubmitting] = useState(false);
  const [worksheetSubmitted, setWorksheetSubmitted] = useState(false);
  const [worksheetErrors, setWorksheetErrors] = useState({});
  const [worksheetSubmitError, setWorksheetSubmitError] = useState(null);

  const updateWorksheetField = (field, value) => {
    setWorksheetForm(prev => ({ ...prev, [field]: value }));
    if (worksheetErrors[field]) setWorksheetErrors(prev => ({ ...prev, [field]: false }));
  };

  const toggleFocusArea = (area) => {
    setWorksheetForm(prev => ({
      ...prev,
      focus_areas: prev.focus_areas.includes(area)
        ? prev.focus_areas.filter(a => a !== area)
        : [...prev.focus_areas, area]
    }));
    if (worksheetErrors.focus_areas) setWorksheetErrors(prev => ({ ...prev, focus_areas: false }));
  };

  const handleWorksheetSubmit = async (e) => {
    e.preventDefault();
    const required = ['name', 'department', 'role_title', 'marketing_priorities', 'key_questions', 'insight_frequency', 'hardest_part'];
    const errors = {};
    required.forEach(f => { if (!worksheetForm[f]) errors[f] = true; });
    if (worksheetForm.focus_areas.length === 0) errors.focus_areas = true;
    if (Object.keys(errors).length > 0) { setWorksheetErrors(errors); return; }

    setWorksheetSubmitting(true);
    setWorksheetSubmitError(null);
    const { error } = await supabase.from('worksheet_submissions').insert({
      customer_id: config.id,
      ...worksheetForm
    });
    setWorksheetSubmitting(false);
    if (error) { setWorksheetSubmitError('Something went wrong. Please try again.'); return; }
    setWorksheetSubmitted(true);
  };

  const resetWorksheet = () => {
    setWorksheetForm(emptyWorksheetForm);
    setWorksheetSubmitted(false);
    setWorksheetErrors({});
    setWorksheetSubmitError(null);
  };

  const roleKeys = Object.keys(ROLES_DATA);
  const roleGroups = [...new Set(roleKeys.map((k) => ROLES_DATA[k].group || ''))];
  const currentRole = selectedRole ? ROLES_DATA[selectedRole] : null;
  const showBuilder = Boolean(config.promptBuilder && currentRole?.builder && activeJob === 'builder');
  const showBrowse = Boolean(config.promptBuilder && activeJob === 'browse');
  const showTabs = Boolean(config.promptBuilder && currentRole?.builder);
  const currentJob = showBuilder || showBrowse ? null : currentRole?.jobs[activeJob];

  const handleCopy = (prompt) => {
    navigator.clipboard.writeText(prompt);
    setCopiedPrompt(prompt);
    setTimeout(() => setCopiedPrompt(null), 2000);
  };

  const filteredPrompts = useMemo(() => {
    if (!currentJob) return { general: [], track: [] };
    const filterFn = (p) => searchQuery === '' || p.toLowerCase().includes(searchQuery.toLowerCase());
    return {
      general: currentJob.generalPrompts.filter(filterFn),
      track: currentJob.trackPrompts.filter(filterFn)
    };
  }, [currentJob, searchQuery]);

  // Welcome Landing Page
  if (showLanding) {
    return (
      <div className="min-h-screen relative overflow-hidden" style={{ backgroundColor: '#03085a' }}>
        {/* Hero Section */}
        <div className="min-h-screen flex flex-col justify-center pl-8 md:pl-16 lg:pl-24 pr-6 py-12 relative z-10 max-w-2xl">
          {/* Logo */}
          <a href="https://blueocean.ai" target="_blank" rel="noopener noreferrer" className="mb-6 hover:opacity-80 transition-opacity flex flex-col items-start w-fit">
            <h1 className="text-white text-5xl font-bold mb-0 self-stretch">BlueOcean</h1>
            <p style={{ color: '#FACC15' }} className="text-sm tracking-wide -mt-0.5 self-end">Agentic AI for Marketers</p>
          </a>

          {/* Main Headline */}
          <div className="mb-8">
            <h2 className="text-white text-3xl md:text-4xl font-light mb-4">
              {config.title} <span className="font-semibold">{config.subtitle}</span>
            </h2>
            <p className="text-white/70 text-base md:text-lg leading-relaxed">
              {config.description}
            </p>
          </div>

          {/* Get Started Button */}
          <button
            onClick={() => {
              setShowLanding(false);
              if (config.worksheet) setShowOrientation(true);
            }}
            className="px-8 py-3 rounded-full text-base font-semibold transition-all hover:scale-105 hover:shadow-xl mb-10 w-fit"
            style={{ backgroundColor: '#FACC15', color: '#1B2559' }}
          >
            Get Started →
          </button>

          {/* Stats */}
          <div className="flex flex-wrap gap-6 md:gap-10">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-2 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}>
                <span className="text-2xl">👥</span>
              </div>
              <p className="text-white text-xl font-bold">{config.stats.roles}</p>
              <p className="text-white/60 text-xs">Roles</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-2 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}>
                <SparkIcon className="w-6 h-6" />
              </div>
              <p className="text-white text-xl font-bold">{config.stats.prompts}</p>
              <p className="text-white/60 text-xs">Prompts</p>
            </div>
          </div>
        </div>

        {/* Bottom Right Graphic */}
        <img
          src="/Graphic for welcome updated.svg"
          alt=""
          className="absolute bottom-0 right-0 pointer-events-none"
          style={{ width: '75%', maxWidth: '900px' }}
        />
      </div>
    );
  }

  // Determine active nav item
  const activeNav = showDifference ? 'difference' : showHelpCenter ? 'helpcenter' : showOrientation ? 'orientation' : showWorksheet ? 'worksheet' : showLearningPath ? 'learning' : 'portal';

  // Sidebar + Content Layout (all post-landing views)
  return (
    <div className="flex min-h-screen" style={{ backgroundColor: '#F7F7F5' }}>
      {/* Sidebar */}
      <nav
        className="fixed top-0 left-0 h-screen w-48 flex flex-col z-50"
        style={{ backgroundColor: '#03085a' }}
      >
        {/* Logo Lockup */}
        <a
          href="https://blueocean.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="block px-4 pt-6 pb-8 hover:opacity-80 transition-opacity border-b border-white/10"
        >
          <img
            src="/Logo lockup for portal.svg"
            alt="BlueOcean - Agentic AI for Marketers"
            className="w-full"
          />
        </a>

        {/* Nav Items */}
        <div className="flex flex-col gap-1 px-3 pt-6">
          {/* Spark Prompts */}
          <button
            onClick={() => { setShowLearningPath(false); setShowWorksheet(false); setShowOrientation(false); setShowHelpCenter(false); setShowDifference(false); }}
            className={`w-full px-3 py-3 rounded-lg flex items-center gap-3 transition-all text-left ${
              activeNav === 'portal' ? 'bg-white/15' : 'hover:bg-white/10'
            }`}
          >
            <svg className="w-5 h-5 text-white shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25a2.25 2.25 0 0 1-2.25-2.25v-2.25Z" />
            </svg>
            <span className="text-white text-sm font-medium">Spark™ Prompts</span>
          </button>

          {/* Platform Training */}
          <button
            onClick={() => { setShowLearningPath(true); setShowWorksheet(false); setShowOrientation(false); setShowHelpCenter(false); setShowDifference(false); }}
            className={`w-full px-3 py-3 rounded-lg flex items-center gap-3 transition-all text-left ${
              activeNav === 'learning' ? 'bg-white/15' : 'hover:bg-white/10'
            }`}
          >
            <svg className="w-5 h-5 text-white shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.91 11.672a.375.375 0 0 1 0 .656l-5.603 3.113a.375.375 0 0 1-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112Z" />
            </svg>
            <span className="text-white text-sm font-medium">Platform Training</span>
          </button>

          {/* Worksheet (conditional) */}
          {config.worksheet && (
            <button
              onClick={() => { setShowWorksheet(true); setShowLearningPath(false); setShowOrientation(false); setShowHelpCenter(false); setShowDifference(false); }}
              className={`w-full px-3 py-3 rounded-lg flex items-center gap-3 transition-all text-left ${
                activeNav === 'worksheet' ? 'bg-white/15' : 'hover:bg-white/10'
              }`}
            >
              <svg className="w-5 h-5 text-white shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15a2.25 2.25 0 0 1 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z" />
              </svg>
              <span className="text-white text-sm font-medium">Worksheet</span>
            </button>
          )}

          {/* Metrics and Data Sources */}
          <button
            onClick={() => { setShowHelpCenter(true); setShowLearningPath(false); setShowWorksheet(false); setShowOrientation(false); setShowDifference(false); }}
            className={`w-full px-3 py-3 rounded-lg flex items-center gap-3 transition-all text-left ${
              activeNav === 'helpcenter' ? 'bg-white/15' : 'hover:bg-white/10'
            }`}
          >
            <svg className="w-5 h-5 text-white shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
            </svg>
            <span className="text-white text-sm font-medium">Metrics and Data Sources</span>
          </button>

          {/* The Difference */}
          <button
            onClick={() => { setShowDifference(true); setShowHelpCenter(false); setShowLearningPath(false); setShowWorksheet(false); setShowOrientation(false); }}
            className={`w-full px-3 py-3 rounded-lg flex items-center gap-3 transition-all text-left ${
              activeNav === 'difference' ? 'bg-white/15' : 'hover:bg-white/10'
            }`}
          >
            <svg className="w-5 h-5 text-white shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <circle cx="12" cy="12" r="9" />
              <circle cx="12" cy="12" r="5" />
              <circle cx="12" cy="12" r="1.5" />
            </svg>
            <span className="text-white text-sm font-medium">BlueOcean vs Generic LLM</span>
          </button>

          {/* Platform FAQ */}
          <a
            href="https://help.blueocean.ai/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full px-3 py-3 rounded-lg flex items-center gap-3 transition-all hover:bg-white/10"
          >
            <svg className="w-5 h-5 text-white shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z" />
            </svg>
            <span className="text-white text-sm font-medium">Platform FAQ</span>
          </a>

          {/* Log in to Platform */}
          <a
            href="https://app.blueocean.ai/login?_gl=1*v0pi3*_gcl_au*MTU1OTE2ODAwMC4xNzY1ODE3ODc5"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full px-3 py-3 rounded-lg flex items-center gap-3 transition-all hover:bg-white/10"
          >
            <svg className="w-5 h-5 text-white shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
            </svg>
            <span className="text-white text-sm font-medium">Log in to Platform</span>
          </a>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 ml-48 min-h-screen overflow-auto">
        {/* The Difference */}
        {showDifference && !showHelpCenter && !showOrientation && !showLearningPath && !showWorksheet && (
          <TheDifference />
        )}

        {/* Metrics and Data Sources */}
        {showHelpCenter && !showOrientation && !showLearningPath && !showWorksheet && (
          <BlueOceanHelpCenter />
        )}

        {/* Orientation Page */}
        {showOrientation && (
          <div className="max-w-3xl mx-auto px-6 py-16">
            {/* Title */}
            <div className="text-center mb-12">
              <h1 style={{ color: '#1B2559' }} className="text-3xl md:text-4xl font-light mb-4">
                Welcome to Your <span className="font-semibold">Enablement Portal</span>
              </h1>
              {(config.welcomeMessage || 'We recommend these two steps to get the most out of your BlueOcean experience.').split('\n').map((line, i) => (
                line.trim() === '' ? <br key={i} /> : (
                  <p key={i} className="text-gray-600 text-base max-w-2xl mx-auto mb-2 leading-relaxed">
                    {line}
                  </p>
                )
              ))}
            </div>

            {/* Step Cards */}
            <div className="space-y-6 mb-12">
              {/* Step 1: Worksheet */}
              <div className="bg-white rounded-xl border border-gray-200 p-8 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-5">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0 mt-0.5"
                    style={{ backgroundColor: '#4B9FE1' }}
                  >
                    1
                  </div>
                  <div className="flex-1">
                    <h2 style={{ color: '#1B2559' }} className="text-xl font-semibold mb-2">Tell Us About Your Goals</h2>
                    <p className="text-gray-600 text-sm leading-relaxed mb-5">
                      The more we understand about your goals, workflows, and KPIs, the faster BlueOcean can deliver real value within how you already work today. This short worksheet helps us tailor your enablement experience and get you to insights faster.
                    </p>
                    <button
                      onClick={() => { setShowOrientation(false); setShowWorksheet(true); }}
                      className="px-6 py-2.5 rounded-lg text-sm font-semibold text-white transition-all hover:opacity-90"
                      style={{ backgroundColor: '#4B9FE1' }}
                    >
                      Start Worksheet
                    </button>
                  </div>
                </div>
              </div>

              {/* Step 2: Platform Training */}
              <div className="bg-white rounded-xl border border-gray-200 p-8 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-5">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0 mt-0.5"
                    style={{ backgroundColor: '#4B9FE1' }}
                  >
                    2
                  </div>
                  <div className="flex-1">
                    <h2 style={{ color: '#1B2559' }} className="text-xl font-semibold mb-2">Get To Know the Platform</h2>
                    <p className="text-gray-600 text-sm leading-relaxed mb-5">
                      These short video modules walk you through the key areas of BlueOcean so you can start navigating with confidence.
                    </p>
                    <button
                      onClick={() => { setShowOrientation(false); setShowLearningPath(true); }}
                      className="px-6 py-2.5 rounded-lg text-sm font-semibold text-white transition-all hover:opacity-90"
                      style={{ backgroundColor: '#4B9FE1' }}
                    >
                      Watch Videos
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Skip Link */}
            <div className="text-center">
              <button
                onClick={() => setShowOrientation(false)}
                className="text-sm text-gray-400 hover:text-gray-600 transition-colors"
              >
                Skip to Portal →
              </button>
            </div>
          </div>
        )}

        {/* Worksheet Form View */}
        {showWorksheet && (
          <div className="max-w-3xl mx-auto px-6 py-16">
            {worksheetSubmitted ? (
              <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(75, 159, 225, 0.1)' }}>
                  <svg className="w-8 h-8" style={{ color: '#4B9FE1' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  </svg>
                </div>
                <h2 style={{ color: '#1B2559' }} className="text-2xl font-semibold mb-3">Thank You!</h2>
                <p className="text-gray-600 mb-8">Your responses have been submitted. We'll use this information to tailor your enablement sessions.</p>
                <button
                  onClick={resetWorksheet}
                  className="px-6 py-2.5 rounded-lg text-sm font-medium text-white transition-all hover:opacity-90"
                  style={{ backgroundColor: '#4B9FE1' }}
                >
                  Submit Another Response
                </button>
              </div>
            ) : (
              <>
                <div className="text-center mb-10">
                  <h1 style={{ color: '#1B2559' }} className="text-4xl font-light mb-4">
                    Goals & Use Cases <span className="font-semibold">Worksheet</span>
                  </h1>
                  <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                    Help us understand your goals and priorities so we can tailor your enablement sessions to deliver the most value.
                  </p>
                </div>

                <form onSubmit={handleWorksheetSubmit} className="space-y-6">
                  {/* Section 1: About You */}
                  <div className="bg-white rounded-xl border border-gray-200 p-6">
                    <h2 style={{ color: '#1B2559' }} className="text-lg font-semibold mb-1">Section 1: About You</h2>
                    <p className="text-sm text-gray-500 mb-6">Tell us a bit about your role and team.</p>

                    <div className="space-y-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name <span className="text-red-500">*</span></label>
                        <input
                          type="text"
                          value={worksheetForm.name}
                          onChange={(e) => updateWorksheetField('name', e.target.value)}
                          className={`w-full px-4 py-2.5 text-sm border rounded-lg focus:outline-none focus:border-blue-400 transition-colors ${worksheetErrors.name ? 'border-red-400' : 'border-gray-200'}`}
                          placeholder="Your full name"
                        />
                        {worksheetErrors.name && <p className="text-red-500 text-xs mt-1">This field is required.</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Department <span className="text-red-500">*</span></label>
                        <select
                          value={worksheetForm.department}
                          onChange={(e) => updateWorksheetField('department', e.target.value)}
                          className={`w-full px-4 py-2.5 text-sm border rounded-lg focus:outline-none focus:border-blue-400 transition-colors bg-white ${worksheetErrors.department ? 'border-red-400' : 'border-gray-200'}`}
                        >
                          <option value="">Select your department</option>
                          <option value="Growth Marketing">Growth Marketing</option>
                          <option value="Content">Content</option>
                          <option value="Social">Social</option>
                          <option value="Product Marketing">Product Marketing</option>
                          <option value="Executive">Executive</option>
                          <option value="Other">Other</option>
                        </select>
                        {worksheetErrors.department && <p className="text-red-500 text-xs mt-1">This field is required.</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Role / Title <span className="text-red-500">*</span></label>
                        <input
                          type="text"
                          value={worksheetForm.role_title}
                          onChange={(e) => updateWorksheetField('role_title', e.target.value)}
                          className={`w-full px-4 py-2.5 text-sm border rounded-lg focus:outline-none focus:border-blue-400 transition-colors ${worksheetErrors.role_title ? 'border-red-400' : 'border-gray-200'}`}
                          placeholder="e.g. Senior Brand Manager"
                        />
                        {worksheetErrors.role_title && <p className="text-red-500 text-xs mt-1">This field is required.</p>}
                      </div>
                    </div>
                  </div>

                  {/* Section 2: Your Goals */}
                  <div className="bg-white rounded-xl border border-gray-200 p-6">
                    <h2 style={{ color: '#1B2559' }} className="text-lg font-semibold mb-1">Section 2: Your Goals</h2>
                    <p className="text-sm text-gray-500 mb-6">What are you hoping to achieve with BlueOcean?</p>

                    <div className="space-y-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">What are your top marketing priorities right now? <span className="text-red-500">*</span></label>
                        <textarea
                          value={worksheetForm.marketing_priorities}
                          onChange={(e) => updateWorksheetField('marketing_priorities', e.target.value)}
                          className={`w-full px-4 py-2.5 text-sm border rounded-lg focus:outline-none focus:border-blue-400 transition-colors min-h-[100px] resize-y ${worksheetErrors.marketing_priorities ? 'border-red-400' : 'border-gray-200'}`}
                          placeholder="Describe your current focus areas and priorities..."
                        />
                        {worksheetErrors.marketing_priorities && <p className="text-red-500 text-xs mt-1">This field is required.</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Which areas would you most like to focus on? <span className="text-red-500">*</span></label>
                        <div className="flex flex-wrap gap-3">
                          {['Brand Tracking', 'Competitive Intelligence', 'Content Strategy', 'Campaign Measurement', 'Market Trends', 'Audience Insights', 'Executive Reporting', 'Social Listening'].map((area) => (
                            <label key={area} className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={worksheetForm.focus_areas.includes(area)}
                                onChange={() => toggleFocusArea(area)}
                                className="w-4 h-4 rounded border-gray-300 text-blue-500 focus:ring-blue-400"
                              />
                              <span className="text-sm text-gray-700">{area}</span>
                            </label>
                          ))}
                        </div>
                        {worksheetErrors.focus_areas && <p className="text-red-500 text-xs mt-1">Please select at least one focus area.</p>}
                      </div>
                    </div>
                  </div>

                  {/* Section 3: How You'd Use BlueOcean */}
                  <div className="bg-white rounded-xl border border-gray-200 p-6">
                    <h2 style={{ color: '#1B2559' }} className="text-lg font-semibold mb-1">Section 3: How You'd Use BlueOcean</h2>
                    <p className="text-sm text-gray-500 mb-6">Help us understand how the platform fits into your workflow.</p>

                    <div className="space-y-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">What key questions do you need answered on a regular basis? <span className="text-red-500">*</span></label>
                        <textarea
                          value={worksheetForm.key_questions}
                          onChange={(e) => updateWorksheetField('key_questions', e.target.value)}
                          className={`w-full px-4 py-2.5 text-sm border rounded-lg focus:outline-none focus:border-blue-400 transition-colors min-h-[100px] resize-y ${worksheetErrors.key_questions ? 'border-red-400' : 'border-gray-200'}`}
                          placeholder="e.g. How is our brand performing vs. competitors? What content themes are trending?"
                        />
                        {worksheetErrors.key_questions && <p className="text-red-500 text-xs mt-1">This field is required.</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">How often do you need these insights? <span className="text-red-500">*</span></label>
                        <div className="flex flex-wrap gap-4">
                          {['Daily', 'Weekly', 'Monthly', 'Campaign-based'].map((freq) => (
                            <label key={freq} className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="radio"
                                name="insight_frequency"
                                value={freq}
                                checked={worksheetForm.insight_frequency === freq}
                                onChange={(e) => updateWorksheetField('insight_frequency', e.target.value)}
                                className="w-4 h-4 border-gray-300 text-blue-500 focus:ring-blue-400"
                              />
                              <span className="text-sm text-gray-700">{freq}</span>
                            </label>
                          ))}
                        </div>
                        {worksheetErrors.insight_frequency && <p className="text-red-500 text-xs mt-1">Please select a frequency.</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Who else on your team would benefit from these insights? <span className="text-gray-400 font-normal">(Optional)</span></label>
                        <textarea
                          value={worksheetForm.who_else_benefits}
                          onChange={(e) => updateWorksheetField('who_else_benefits', e.target.value)}
                          className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-blue-400 transition-colors min-h-[80px] resize-y"
                          placeholder="Names, roles, or teams..."
                        />
                      </div>
                    </div>
                  </div>

                  {/* Section 4: Current Gaps */}
                  <div className="bg-white rounded-xl border border-gray-200 p-6">
                    <h2 style={{ color: '#1B2559' }} className="text-lg font-semibold mb-1">Section 4: Current Gaps</h2>
                    <p className="text-sm text-gray-500 mb-6">Understanding your challenges helps us prioritize what to cover in training.</p>

                    <div className="space-y-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">What's the hardest part of getting the marketing insights you need today? <span className="text-red-500">*</span></label>
                        <textarea
                          value={worksheetForm.hardest_part}
                          onChange={(e) => updateWorksheetField('hardest_part', e.target.value)}
                          className={`w-full px-4 py-2.5 text-sm border rounded-lg focus:outline-none focus:border-blue-400 transition-colors min-h-[100px] resize-y ${worksheetErrors.hardest_part ? 'border-red-400' : 'border-gray-200'}`}
                          placeholder="e.g. Data is scattered across tools, reports take too long to compile..."
                        />
                        {worksheetErrors.hardest_part && <p className="text-red-500 text-xs mt-1">This field is required.</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Have you used any competitive intelligence or brand tracking tools before? <span className="text-gray-400 font-normal">(Optional)</span></label>
                        <textarea
                          value={worksheetForm.previous_experience}
                          onChange={(e) => updateWorksheetField('previous_experience', e.target.value)}
                          className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-blue-400 transition-colors min-h-[80px] resize-y"
                          placeholder="e.g. Brandwatch, Sprinklr, manual research..."
                        />
                      </div>
                    </div>
                  </div>

                  {/* Submit */}
                  {worksheetSubmitError && (
                    <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-sm text-red-700">
                      {worksheetSubmitError}
                    </div>
                  )}

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={worksheetSubmitting}
                      className="px-8 py-3 rounded-lg text-sm font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
                      style={{ backgroundColor: '#4B9FE1' }}
                    >
                      {worksheetSubmitting ? 'Submitting...' : 'Submit Worksheet'}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        )}

        {/* Learning Path View */}
        {showLearningPath && (
          <div className="max-w-4xl mx-auto px-6 py-16">
            <div className="text-center mb-12">
              <h1 style={{ color: '#1B2559' }} className="text-4xl font-light mb-4">
                Platform <span className="font-semibold">Onboarding</span>
              </h1>
              <p className="text-gray-600 text-lg">
                4 short modules · ~15 min total
              </p>
            </div>

            <div className="space-y-8">
              {LEARNING_MODULES.map((mod) => (
                <div key={mod.number} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                  <div className="px-6 py-4 flex items-center justify-between border-b border-gray-100">
                    <div className="flex items-center gap-3">
                      <span
                        className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white"
                        style={{ backgroundColor: '#4B9FE1' }}
                      >
                        {mod.number}
                      </span>
                      <h2 style={{ color: '#1B2559' }} className="text-lg font-semibold">{mod.title}</h2>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                      {mod.duration}
                    </span>
                  </div>
                  <div className="relative w-full" style={{ paddingTop: '56.25%' }}>
                    <iframe
                      src={mod.embed}
                      className="absolute top-0 left-0 w-full h-full"
                      frameBorder="0"
                      allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                      allowFullScreen
                      title={`Module ${mod.number}: ${mod.title}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Role Selection View */}
        {!showHelpCenter && !showOrientation && !showLearningPath && !showWorksheet && !showDifference && !selectedRole && (
          <div className="max-w-6xl mx-auto px-6 py-16">
            <div className="text-center mb-12">
              <h1 style={{ color: '#1B2559' }} className="text-4xl font-light mb-4">
                Welcome to your <span className="font-semibold">Enablement Portal</span>
              </h1>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                {config.roleLabel || 'Role'} specific Spark™ prompts to help you<br />extract maximum value from BlueOcean
              </p>
            </div>

            <div className="mb-8">
              <h2 style={{ color: '#1B2559' }} className="text-lg font-semibold mb-6 text-center">Select Your {config.roleLabel || 'Role'}</h2>
              {roleGroups.map((groupName) => (
              <div key={groupName || 'all'} className="mb-10">
              {groupName && (
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">{groupName}</h3>
              )}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {roleKeys.filter((k) => (ROLES_DATA[k].group || '') === groupName).map((roleKey) => {
                  const role = ROLES_DATA[roleKey];
                  return (
                    <button
                      key={roleKey}
                      onClick={() => {
                        setSelectedRole(roleKey);
                        setActiveJob(config.promptBuilder && role.builder?.featured ? 'builder' : 0);
                      }}
                      className="group bg-white p-5 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all text-left"
                    >
                      <div className="text-3xl mb-3">{role.emoji}</div>
                      <h3 style={{ color: '#1B2559' }} className="font-semibold text-sm mb-1 group-hover:text-blue-600 transition-colors">
                        {roleKey}
                      </h3>
                      <p className="text-xs text-gray-500 line-clamp-2">{role.description}</p>
                      <div className="mt-3 flex items-center gap-2 text-xs text-gray-400">
                        <span>{role.jobs.length} workflows</span>
                      </div>
                    </button>
                  );
                })}
              </div>
              </div>
              ))}
            </div>
          </div>
        )}

        {/* Prompt Browsing View */}
        {!showHelpCenter && !showOrientation && !showLearningPath && !showWorksheet && !showDifference && selectedRole && currentRole && (
          <>
            <div className="bg-white border-b border-gray-200">
              <div className="max-w-6xl mx-auto px-6 py-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 style={{ color: '#1B2559' }} className="text-xl font-semibold">{selectedRole} Enablement</h1>
                    <p className="text-gray-500 text-sm mt-1">{currentRole.description}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full">
                      <span className="text-lg">{currentRole.emoji}</span>
                      <span style={{ color: '#1B2559' }} className="text-sm font-medium">{selectedRole}</span>
                    </div>
                    <button
                      onClick={() => setSelectedRole(null)}
                      style={{ color: '#4B9FE1' }}
                      className="text-sm font-medium hover:underline transition-colors"
                    >
                      Change
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {showTabs && (
              <div className="bg-white border-b border-gray-200">
                <div className="max-w-6xl mx-auto px-6 flex gap-2" role="tablist">
                  {[
                    { id: 'builder', label: 'Prompt Builder', active: showBuilder, onClick: () => setActiveJob('builder') },
                    { id: 'role', label: `${selectedRole} prompts`, active: !showBuilder && !showBrowse, onClick: () => setActiveJob(0) },
                    { id: 'browse', label: 'Browse all prompts', active: showBrowse, onClick: () => setActiveJob('browse') },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      role="tab"
                      aria-selected={tab.active}
                      onClick={tab.onClick}
                      className="px-4 py-3 text-sm font-medium border-b-2 transition-colors"
                      style={{
                        color: tab.active ? '#4B9FE1' : '#1B2559',
                        borderColor: tab.active ? '#4B9FE1' : 'transparent'
                      }}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="max-w-6xl mx-auto px-6 py-8">
              <div className="flex gap-8">
                {!showBuilder && !showBrowse && (
                <div className="w-64 shrink-0">
                  <div className="sticky top-8">
                    <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Workflows</h3>
                    <div className="space-y-1">
                      {currentRole.jobs.map((job, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActiveJob(idx)}
                          className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                            activeJob === idx
                              ? 'bg-blue-50 border border-blue-200'
                              : 'hover:bg-gray-100'
                          }`}
                        >
                          <span
                            className="text-sm font-medium block"
                            style={{ color: activeJob === idx ? '#4B9FE1' : '#1B2559' }}
                          >
                            {job.name}
                          </span>
                          <span className="text-xs text-gray-400">
                            {job.generalPrompts.length + job.trackPrompts.length} prompts
                          </span>
                        </button>
                      ))}
                    </div>

                    <div className="mt-8 p-4 bg-white rounded-xl border border-gray-200">
                      <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Prompt Types</h4>
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded bg-gray-200" />
                          <span className="text-gray-600">General Purpose</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded" style={{ backgroundColor: '#4B9FE1' }} />
                          <span className="text-gray-600">Track™ Specific</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                )}

                <div className="flex-1">
                  {showBuilder ? (
                    <>
                      <CompetitiveSetNote sets={config.competitiveSets} defaultOpen />
                      <PromptBuilder roleName={selectedRole} builder={currentRole.builder} brand={config.title} />
                    </>
                  ) : showBrowse ? (
                    <>
                      <CompetitiveSetNote sets={config.competitiveSets} />
                      <LibraryBrowser roles={ROLES_DATA} currentRole={selectedRole} />
                    </>
                  ) : (
                  <>
                  <CompetitiveSetNote sets={config.competitiveSets} />
                  <div className="mb-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <h2 style={{ color: '#1B2559' }} className="text-xl font-semibold">{currentJob.name}</h2>
                        <p className="text-sm text-gray-500 mt-1">
                          {filteredPrompts.general.length + filteredPrompts.track.length} prompts available
                        </p>
                      </div>
                      <input
                        type="text"
                        placeholder="Search prompts..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-64 px-4 py-2.5 text-sm bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-blue-400 transition-colors"
                      />
                    </div>
                  </div>

                  {filteredPrompts.general.length > 0 && (
                    <div className="mb-8">
                      <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">General Purpose</h3>
                      <div className="space-y-3">
                        {filteredPrompts.general.map((prompt, idx) => (
                          <div
                            key={idx}
                            onClick={() => handleCopy(prompt)}
                            className="group bg-white p-5 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer"
                          >
                            <p style={{ color: '#1B2559' }} className="text-sm leading-relaxed">{prompt}</p>
                            <div className="flex items-center justify-between mt-3">
                              <span className="text-xs text-gray-400">○ General</span>
                              <span className={`text-xs font-medium transition-colors ${
                                copiedPrompt === prompt ? 'text-green-600' : 'text-gray-400 group-hover:text-blue-600'
                              }`}>
                                {copiedPrompt === prompt ? '✓ Copied!' : 'Click to copy'}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {filteredPrompts.track.length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <SparkIcon className="w-4 h-4" />
                        <h3 style={{ color: '#4B9FE1' }} className="text-xs font-semibold uppercase tracking-wider">Track™ Specific</h3>
                      </div>
                      <div className="space-y-3">
                        {filteredPrompts.track.map((prompt, idx) => (
                          <div
                            key={idx}
                            onClick={() => handleCopy(prompt)}
                            className="group p-5 rounded-xl border transition-all cursor-pointer"
                            style={{
                              backgroundColor: 'rgba(75, 159, 225, 0.05)',
                              borderColor: 'rgba(75, 159, 225, 0.2)'
                            }}
                          >
                            <p style={{ color: '#1B2559' }} className="text-sm leading-relaxed">{prompt}</p>
                            <div className="flex items-center justify-between mt-3">
                              <span style={{ color: '#4B9FE1' }} className="text-xs">◆ BlueOcean Metrics</span>
                              <span className={`text-xs font-medium transition-colors ${
                                copiedPrompt === prompt ? 'text-green-600' : 'text-gray-400 group-hover:text-blue-600'
                              }`}>
                                {copiedPrompt === prompt ? '✓ Copied!' : 'Click to copy'}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {filteredPrompts.general.length === 0 && filteredPrompts.track.length === 0 && (
                    <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
                      <p className="text-gray-400 mb-2">No prompts match your search</p>
                      <button
                        onClick={() => setSearchQuery('')}
                        style={{ color: '#4B9FE1' }}
                        className="text-sm font-medium hover:underline"
                      >
                        Clear search
                      </button>
                    </div>
                  )}
                  </>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
