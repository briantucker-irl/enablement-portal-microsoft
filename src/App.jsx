import React, { useState, useMemo } from 'react';
import './index.css';

import awsConfig from '../customers/aws/config.js';
import awsRoles from '../customers/aws/roles.js';
import microsoftConfig from '../customers/microsoft/config.js';
import microsoftRoles from '../customers/microsoft/roles.js';

const CUSTOMER = import.meta.env.VITE_CUSTOMER || 'aws';
const config = CUSTOMER === 'microsoft' ? microsoftConfig : awsConfig;
const ROLES_DATA = CUSTOMER === 'microsoft' ? microsoftRoles : awsRoles;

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

export default function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [selectedRole, setSelectedRole] = useState(null);
  const [activeJob, setActiveJob] = useState(0);
  const [copiedPrompt, setCopiedPrompt] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const roleKeys = Object.keys(ROLES_DATA);
  const currentRole = selectedRole ? ROLES_DATA[selectedRole] : null;
  const currentJob = currentRole?.jobs[activeJob];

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
            onClick={() => setShowLanding(false)}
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

  if (!selectedRole) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: '#F7F7F5' }}>
        <header style={{ backgroundColor: '#03085a' }}>
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <a href="https://blueocean.ai" target="_blank" rel="noopener noreferrer" className="flex flex-col hover:opacity-80 transition-opacity">
                <span className="text-white text-4xl font-semibold">BlueOcean</span>
                <span style={{ color: '#FACC15' }} className="text-xs -mt-0.5 text-right block">Agentic AI for Marketers</span>
              </a>
              <a
                href="https://help.blueocean.ai/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full text-sm font-medium transition-all hover:opacity-90 border border-white/30 text-white"
              >
                Platform FAQ Resource
              </a>
              <a
                href="https://app.blueocean.ai/login?_gl=1*v0pi3*_gcl_au*MTU1OTE2ODAwMC4xNzY1ODE3ODc5"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full text-sm font-medium transition-all hover:opacity-90 border border-white/30 text-white"
              >
                Log In
              </a>
            </div>
          </div>
        </header>

        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <h1 style={{ color: '#1B2559' }} className="text-4xl font-light mb-4">
              Welcome to your <span className="font-semibold">Enablement Portal</span>
            </h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Role specific Spark™ prompts to help you<br />extract maximum value from BlueOcean
            </p>
          </div>

          <div className="mb-8">
            <h2 style={{ color: '#1B2559' }} className="text-lg font-semibold mb-6 text-center">Select Your Role</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {roleKeys.map((roleKey) => {
                const role = ROLES_DATA[roleKey];
                return (
                  <button
                    key={roleKey}
                    onClick={() => {
                      setSelectedRole(roleKey);
                      setActiveJob(0);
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
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F7F7F5' }}>
      <header style={{ backgroundColor: '#03085a' }} className="sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a href="https://blueocean.ai" target="_blank" rel="noopener noreferrer" className="flex flex-col hover:opacity-80 transition-opacity">
              <span className="text-white text-4xl font-semibold">BlueOcean</span>
            </a>
            <span className="text-white/50 text-sm">{config.title} {config.subtitle}</span>
            <a
              href="https://help.blueocean.ai/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full text-sm font-medium transition-all hover:opacity-90 border border-white/30 text-white"
            >
              Platform FAQ Resource
            </a>
            <a
              href="https://app.blueocean.ai/login?_gl=1*v0pi3*_gcl_au*MTU1OTE2ODAwMC4xNzY1ODE3ODc5"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full text-sm font-medium transition-all hover:opacity-90 border border-white/30 text-white"
            >
              Log In
            </a>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full">
              <span className="text-xl">{currentRole.emoji}</span>
              <span className="text-white text-sm font-medium">{selectedRole}</span>
            </div>
            <button
              onClick={() => setSelectedRole(null)}
              className="text-white/60 hover:text-white text-sm transition-colors"
            >
              Change
            </button>
          </div>
        </div>
      </header>

      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <div>
              <h1 style={{ color: '#1B2559' }} className="text-xl font-semibold">{selectedRole} Enablement</h1>
              <p className="text-gray-500 text-sm mt-1">{currentRole.description}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="flex gap-8">
            <div className="w-64 shrink-0">
              <div className="sticky top-32">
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

            <div className="flex-1">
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
            </div>
          </div>
      </div>
    </div>
  );
}
