'use client';
import React, { useState } from 'react';
import ComplaintInputPanel from './ComplaintInputPanel';
import EntityExtractionPanel from './EntityExtractionPanel';
import SectionSuggestionsPanel from './SectionSuggestionsPanel';
import { FileText, Zap, Network } from 'lucide-react';

export type AnalysisState = 'idle' | 'analyzing' | 'complete';

export interface ExtractedEntity {
  type: string;
  value: string;
  confidence: number;
}

export interface SuggestedSection {
  id: string;
  code: string;
  title: string;
  act: string;
  confidence: number;
  punishment: string;
  reasoning: string;
  hops: number;
  judgments: number;
}

const mockEntities: ExtractedEntity[] = [
  { type: 'ACCUSED', value: 'Ramesh Gupta (Male, ~35)', confidence: 94 },
  { type: 'VICTIM', value: 'Sunita Devi (Female, ~28)', confidence: 97 },
  { type: 'LOCATION', value: 'Sarojini Nagar, New Delhi', confidence: 91 },
  { type: 'DATE_TIME', value: '08/05/2026, approx. 22:30 hrs', confidence: 88 },
  { type: 'CRIME_TYPE', value: 'Physical assault & threat', confidence: 96 },
  { type: 'WEAPON', value: 'Iron rod (recovered)', confidence: 82 },
  { type: 'WITNESS', value: 'Mohan Lal, neighbor (eyewitness)', confidence: 79 },
  { type: 'MOTIVE', value: 'Property dispute (ongoing 2 months)', confidence: 74 },
  { type: 'INJURY', value: 'Fracture — right arm, head contusion', confidence: 93 },
  { type: 'EVIDENCE', value: 'CCTV footage (recovered), medical report', confidence: 88 },
];

const mockSections: SuggestedSection[] = [
  {
    id: 'sec-001', code: 'BNS § 109', title: 'Attempt to Murder',
    act: 'Bharatiya Nyaya Sanhita, 2023', confidence: 87,
    punishment: 'Rigorous imprisonment up to 10 years + fine',
    reasoning: 'Weapon used (iron rod), head injury, intentional assault pattern indicate attempt to cause death. GraphRAG traversal: Crime → Weapon → Intent → Punishment (4 hops).',
    hops: 4, judgments: 7,
  },
  {
    id: 'sec-002', code: 'BNS § 115', title: 'Voluntarily Causing Grievous Hurt',
    act: 'Bharatiya Nyaya Sanhita, 2023', confidence: 96,
    punishment: 'Up to 7 years imprisonment + fine',
    reasoning: 'Fracture constitutes grievous hurt under § 115. Iron rod as weapon elevates severity. Directly supported by 6 landmark judgments.',
    hops: 2, judgments: 6,
  },
  {
    id: 'sec-003', code: 'BNS § 351', title: 'Criminal Intimidation',
    act: 'Bharatiya Nyaya Sanhita, 2023', confidence: 79,
    punishment: 'Up to 2 years imprisonment or fine or both',
    reasoning: 'Verbal threats made prior to assault (complainant statement). Corroborated by witness testimony.',
    hops: 3, judgments: 4,
  },
  {
    id: 'sec-004', code: 'IPC § 447', title: 'Criminal Trespass',
    act: 'Indian Penal Code, 1860', confidence: 72,
    punishment: '3 months imprisonment or fine up to ₹500 or both',
    reasoning: 'Accused entered complainant\'s property without consent during the incident.',
    hops: 2, judgments: 3,
  },
  {
    id: 'sec-005', code: 'Arms Act § 4', title: 'Possession of Prohibited Arms',
    act: 'Arms Act, 1959', confidence: 65,
    punishment: 'Up to 3 years imprisonment',
    reasoning: 'Iron rod used as weapon may be classified under prohibited offensive weapons depending on intent.',
    hops: 3, judgments: 2,
  },
];

export default function FIRAnalyzerContent() {
  const [analysisState, setAnalysisState] = useState<AnalysisState>('idle');
  const [complaintText, setComplaintText] = useState('');
  const [firQuality, setFirQuality] = useState(0);

  const handleAnalyze = async (text: string) => {
    setComplaintText(text);
    setAnalysisState('analyzing');
    // Backend integration point: POST /api/fir/analyze + POST /api/graphrag/query
    await new Promise((r) => setTimeout(r, 3000));
    setFirQuality(84);
    setAnalysisState('complete');
  };

  return (
    <div className="space-y-4">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'rgba(0, 212, 255, 0.15)', border: '1px solid rgba(0,212,255,0.3)' }}>
              <FileText size={18} className="text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">AI FIR Analyzer</h1>
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold font-mono-data"
              style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.3)', color: '#00d4ff' }}>
              GRAPHRAG v2.4
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            Input complaint details — AI extracts entities, suggests IPC/BNS sections, and retrieves landmark judgments
          </p>
        </div>
        <div className="hidden lg:flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl glass-card">
            <Zap size={14} className="text-primary" />
            <span className="text-xs font-mono-data text-primary">GraphRAG Active</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl glass-card">
            <Network size={14} className="text-accent" />
            <span className="text-xs font-mono-data text-accent">50K+ Nodes</span>
          </div>
        </div>
      </div>

      {/* Three-panel layout */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-1">
          <ComplaintInputPanel
            onAnalyze={handleAnalyze}
            analysisState={analysisState}
          />
        </div>
        <div className="xl:col-span-1">
          <EntityExtractionPanel
            entities={mockEntities}
            analysisState={analysisState}
            firQuality={firQuality}
            complaintText={complaintText}
          />
        </div>
        <div className="xl:col-span-1">
          <SectionSuggestionsPanel
            sections={mockSections}
            analysisState={analysisState}
          />
        </div>
      </div>
    </div>
  );
}