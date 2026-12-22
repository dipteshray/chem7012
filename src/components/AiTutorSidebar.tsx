import React, { useEffect, useState } from 'react';
import { AlertCircle, Bot, ShieldCheck, X } from 'lucide-react';
import { UnitData } from '../types';
import { AiChat } from './AiChat';

export const AiTutorSidebar: React.FC<{
  open: boolean;
  onToggle: () => void;
  units: UnitData[];
  activePageTitle: string;
  activeUnit: UnitData | null;
  katexReady: boolean;
}> = ({ open, onToggle, units, activePageTitle, activeUnit, katexReady }) => {
  const [apiStatus, setApiStatus] = useState<'checking' | 'ready' | 'missing_secret' | 'offline'>('checking');

  useEffect(() => {
    if (!open) return;
    fetch('/api/health')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) setApiStatus('offline');
        else setApiStatus(data.configured ? 'ready' : 'missing_secret');
      })
      .catch(() => setApiStatus('offline'));
  }, [open]);

  return (
    <>
      {!open && (
        <button
          className="ai-fab-btn"
          onClick={onToggle}
          aria-label="Open AI Study Tutor"
          title="Ask CHEM7012 AI Tutor (reads current page + whole website)"
        >
          <Bot size={20} />
          <span className="ai-fab-text">AI Tutor</span>
          <span className="ai-live-dot" />
        </button>
      )}

      {open && (
        <aside className="ai-sidebar-drawer" aria-label="CHEM7012 AI Study Tutor">
          <div className="ai-sidebar-head">
            <div style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0 }}>
              <div className="ai-avatar"><Bot size={18} /></div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: '0.94rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                  CHEM7012 AI Tutor
                  {apiStatus === 'ready' && (
                    <span className="ai-status-pill ok"><ShieldCheck size={11} /> Live</span>
                  )}
                  {apiStatus === 'missing_secret' && (
                    <span className="ai-status-pill warn"><AlertCircle size={11} /> Setup needed</span>
                  )}
                  {apiStatus === 'offline' && (
                    <span className="ai-status-pill warn"><AlertCircle size={11} /> Offline</span>
                  )}
                </div>
                <div className="ai-context-sub" title={activePageTitle}>
                  Context: {activePageTitle} + all 8 units
                </div>
              </div>
            </div>
            <button className="pencil-mini-btn" onClick={onToggle} aria-label="Close AI Tutor">
              <X size={15} />
            </button>
          </div>

          <AiChat
            units={units}
            activePageTitle={activePageTitle}
            activeUnit={activeUnit}
            katexReady={katexReady}
            variant="drawer"
          />
        </aside>
      )}
    </>
  );
};
