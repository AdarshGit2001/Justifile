import React from 'react';
import AppLayout from '@/components/AppLayout';
import FIRAnalyzerContent from './components/FIRAnalyzerContent';

export default function AIFIRAnalyzerPage() {
  return (
    <AppLayout activePath="/ai-fir-analyzer">
      <FIRAnalyzerContent />
    </AppLayout>
  );
}