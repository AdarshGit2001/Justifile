'use client';
import React, { useState, useRef } from 'react';
import { Mic, MicOff, FileText, Send, RotateCcw, Upload, Loader2, Volume2 } from 'lucide-react';
import { AnalysisState } from './FIRAnalyzerContent';

interface ComplaintInputPanelProps {
  onAnalyze: (text: string) => void;
  analysisState: AnalysisState;
}

const sampleComplaint = `On 08/05/2026 at approximately 22:30 hours, the complainant Sunita Devi, resident of House No. 14, Sarojini Nagar, New Delhi, reported that accused Ramesh Gupta, known to her through a property dispute, forcibly entered her premises and attacked her with an iron rod. The accused struck the complainant multiple times resulting in fracture of right arm and head contusion. Neighbor Mohan Lal witnessed the incident from the adjacent compound. The accused also issued verbal threats stating "I will finish you if you don't vacate the property." CCTV footage from the building entrance has been secured. Medical examination conducted at AIIMS confirms injuries.`;

export default function ComplaintInputPanel({
  onAnalyze,
  analysisState,
}: ComplaintInputPanelProps) {
  const [inputMode, setInputMode] = useState<'text' | 'voice'>('text');
  const [complaintText, setComplaintText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [voiceProgress, setVoiceProgress] = useState(0);
  const voiceTimer = useRef<NodeJS.Timeout | null>(null);

  const handleVoiceToggle = () => {
    if (isRecording) {
      setIsRecording(false);
      setVoiceProgress(0);
      if (voiceTimer.current) clearInterval(voiceTimer.current);
      // Backend integration point: POST /api/voice/transcribe (Whisper API)
      setComplaintText(sampleComplaint);
    } else {
      setIsRecording(true);
      setVoiceProgress(0);
      voiceTimer.current = setInterval(() => {
        setVoiceProgress((p) => {
          if (p >= 100) {
            clearInterval(voiceTimer.current!);
            return 100;
          }
          return p + 2;
        });
      }, 100);
    }
  };

  const handleLoadSample = () => {
    setComplaintText(sampleComplaint);
  };

  const handleClear = () => {
    setComplaintText('');
  };

  const charCount = complaintText.length;
  const wordCount = complaintText.trim() ? complaintText.trim().split(/\s+/).length : 0;

  return (
    <div className="glass-card rounded-2xl overflow-hidden h-full flex flex-col" style={{ minHeight: '600px' }}>
      {/* Header */}
      <div className="px-5 py-4 border-b border-border flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold text-foreground">Complaint Input</h2>
          <p className="text-xs text-muted-foreground mt-0.5">Text or voice complaint entry</p>
        </div>
        <div className="flex items-center gap-1 glass-panel rounded-lg p-1">
          {(['text', 'voice'] as const).map((mode) => (
            <button
              key={`mode-${mode}`}
              onClick={() => setInputMode(mode)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all duration-200 ${
                inputMode === mode
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {mode === 'text' ? <FileText size={12} /> : <Mic size={12} />}
              {mode === 'text' ? 'Text' : 'Voice'}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 p-5 flex flex-col gap-4">
        {/* FIR Metadata */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-muted-foreground mb-1.5">
              Station Name
            </label>
            <input
              type="text"
              defaultValue="Sarojini Nagar PS"
              className="w-full px-3 py-2 rounded-lg text-sm text-foreground outline-none transition-all duration-200 focus:neon-border-cyan"
              style={{ background: 'rgba(15, 31, 61, 0.8)', border: '1px solid rgba(30, 58, 95, 0.8)' }}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-muted-foreground mb-1.5">
              Incident Date
            </label>
            <input
              type="text"
              defaultValue="08/05/2026"
              className="w-full px-3 py-2 rounded-lg text-sm font-mono-data text-foreground outline-none transition-all duration-200 focus:neon-border-cyan"
              style={{ background: 'rgba(15, 31, 61, 0.8)', border: '1px solid rgba(30, 58, 95, 0.8)' }}
            />
          </div>
        </div>

        {/* Voice mode */}
        {inputMode === 'voice' ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 rounded-xl p-6"
            style={{ background: 'rgba(15, 31, 61, 0.5)', border: '1px solid rgba(0,212,255,0.15)' }}>
            <div className="relative">
              <button
                onClick={handleVoiceToggle}
                className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isRecording ? 'scale-110' : 'hover:scale-105'
                }`}
                style={{
                  background: isRecording
                    ? 'linear-gradient(135deg, #ef4444, #dc2626)'
                    : 'linear-gradient(135deg, #00d4ff, #3b82f6)',
                  boxShadow: isRecording
                    ? '0 0 30px rgba(239, 68, 68, 0.6)'
                    : '0 0 20px rgba(0, 212, 255, 0.4)',
                }}
              >
                {isRecording ? (
                  <MicOff size={32} className="text-white" />
                ) : (
                  <Mic size={32} className="text-white" />
                )}
              </button>
              {isRecording && (
                <>
                  <div className="absolute inset-0 rounded-full pulse-ring"
                    style={{ border: '2px solid rgba(239, 68, 68, 0.4)' }} />
                  <div className="absolute inset-[-8px] rounded-full pulse-ring"
                    style={{ border: '2px solid rgba(239, 68, 68, 0.2)', animationDelay: '0.5s' }} />
                </>
              )}
            </div>

            {isRecording ? (
              <div className="text-center">
                <p className="text-sm font-semibold text-red-400 mb-2">Recording... {voiceProgress}%</p>
                <div className="w-48 h-1.5 rounded-full bg-border overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-100"
                    style={{ width: `${voiceProgress}%`, background: 'linear-gradient(90deg, #ef4444, #dc2626)' }}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Hindi & English supported · Click to stop
                </p>
              </div>
            ) : (
              <div className="text-center">
                <p className="text-sm text-foreground font-medium">Click to start recording</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Supports Hindi & English via Whisper AI
                </p>
                <div className="flex items-center justify-center gap-2 mt-3">
                  <Volume2 size={14} className="text-primary" />
                  <span className="text-xs text-primary font-mono-data">WHISPER v3 READY</span>
                </div>
              </div>
            )}

            {complaintText && (
              <div className="w-full p-3 rounded-lg"
                style={{ background: 'rgba(0,212,255,0.05)', border: '1px solid rgba(0,212,255,0.2)' }}>
                <p className="text-xs text-muted-foreground mb-1">Transcribed text:</p>
                <p className="text-xs text-foreground line-clamp-3">{complaintText}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="flex-1 flex flex-col">
            <label className="block text-xs font-medium text-muted-foreground mb-1.5">
              Complaint Details
              <span className="text-red-400 ml-1">*</span>
            </label>
            <p className="text-xs text-muted-foreground mb-2">
              Describe the incident in detail — accused, victim, location, time, and events
            </p>
            <textarea
              value={complaintText}
              onChange={(e) => setComplaintText(e.target.value)}
              placeholder="On [date] at [time], [victim name] reported that [accused name]..."
              className="flex-1 w-full px-4 py-3 rounded-xl text-sm text-foreground placeholder-muted-foreground outline-none resize-none transition-all duration-200 focus:neon-border-cyan leading-relaxed"
              style={{
                background: 'rgba(15, 31, 61, 0.6)',
                border: '1px solid rgba(30, 58, 95, 0.8)',
                minHeight: '220px',
              }}
            />
            <div className="flex items-center justify-between mt-2">
              <span className="text-xs text-muted-foreground font-mono-data">
                {wordCount} words · {charCount} chars
              </span>
              <button
                onClick={handleLoadSample}
                className="text-xs text-primary hover:text-primary/80 transition-colors"
              >
                Load sample complaint
              </button>
            </div>
          </div>
        )}

        {/* Upload */}
        <div
          className="flex items-center justify-center gap-2 py-3 rounded-xl border-dashed cursor-pointer hover:border-primary/50 transition-all duration-200"
          style={{ border: '2px dashed rgba(30, 58, 95, 0.8)' }}
        >
          <Upload size={16} className="text-muted-foreground" />
          <span className="text-xs text-muted-foreground">
            Upload FIR document (PDF, DOCX, TXT)
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={handleClear}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all duration-150 active:scale-95"
            style={{ border: '1px solid rgba(30, 58, 95, 0.8)' }}
          >
            <RotateCcw size={16} />
            Clear
          </button>
          <button
            onClick={() => onAnalyze(complaintText || sampleComplaint)}
            disabled={analysisState === 'analyzing'}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold text-primary-foreground transition-all duration-200 active:scale-95 disabled:opacity-60"
            style={{
              background: 'linear-gradient(135deg, #00d4ff, #7c3aed)',
              boxShadow: '0 0 20px rgba(0, 212, 255, 0.3)',
            }}
          >
            {analysisState === 'analyzing' ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                AI Analyzing...
              </>
            ) : (
              <>
                <Send size={16} />
                Analyze with GraphRAG
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}