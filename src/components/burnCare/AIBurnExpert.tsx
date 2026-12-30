/**
 * Burn Expert panel (burn admission, TBSA step)
 *
 * Gives severity, warnings and recommendations from the regions the clinician
 * charted on the Lund-Browder chart. The Lund-Browder chart is the ONLY source
 * of TBSA.
 *
 * It used to offer "Analyze with AI" on a burn photo. That step picked burned
 * body regions, % per region, depth and a "confidence" at random and could
 * apply them to the TBSA map. It was removed on 30 Dec 2026: a photo cannot map
 * burned body regions or TBSA.
 */

import React, { useState, useCallback } from 'react';
import {
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  X,
  Zap,
  ChevronDown,
  ChevronUp,
  Info,
  Activity,
  Brain
} from 'lucide-react';
import {
  burnExpertAIService,
  BurnExpertAnalysis,
  SeverityLevel,
  PHOTO_CANNOT_MAP_TBSA
} from '../../services/burnExpertAIService';
import { TBSARegion } from '../../services/burnCareService';

interface AIBurnExpertProps {
  patientAge: number;
  patientWeight: number;
  mechanism: string;
  hasInhalationInjury: boolean;
  /** The clinician's Lund-Browder chart. */
  currentRegions: TBSARegion[];
}

const SEVERITY_STYLES: Record<SeverityLevel, { bg: string; text: string; border: string; icon: React.ReactNode }> = {
  minor: {
    bg: 'bg-green-50',
    text: 'text-green-700',
    border: 'border-green-200',
    icon: <CheckCircle className="h-5 w-5 text-green-500" />
  },
  moderate: {
    bg: 'bg-yellow-50',
    text: 'text-yellow-700',
    border: 'border-yellow-200',
    icon: <AlertTriangle className="h-5 w-5 text-yellow-500" />
  },
  major: {
    bg: 'bg-orange-50',
    text: 'text-orange-700',
    border: 'border-orange-200',
    icon: <AlertTriangle className="h-5 w-5 text-orange-500" />
  },
  critical: {
    bg: 'bg-red-50',
    text: 'text-red-700',
    border: 'border-red-200',
    icon: <Zap className="h-5 w-5 text-red-500" />
  }
};

const AIBurnExpert: React.FC<AIBurnExpertProps> = ({
  patientAge,
  patientWeight,
  mechanism,
  hasInhalationInjury,
  currentRegions
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [burnAnalysis, setBurnAnalysis] = useState<BurnExpertAnalysis | null>(null);
  const [showRecommendations, setShowRecommendations] = useState(true);
  const [showWarnings, setShowWarnings] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Recommendations from the clinician's charted regions only.
  const generateAnalysis = useCallback(async () => {
    if (currentRegions.length === 0) {
      setError('Chart the burn on the Lund–Browder chart first');
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      const analysis = await burnExpertAIService.generateBurnAnalysis(
        currentRegions,
        patientAge,
        patientWeight,
        mechanism,
        hasInhalationInjury
      );
      setBurnAnalysis(analysis);
    } catch (err) {
      console.error('Analysis generation error:', err);
      setError('Failed to generate recommendations. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  }, [currentRegions, patientAge, patientWeight, mechanism, hasInhalationInjury]);

  return (
    <div className="border border-purple-200 rounded-lg bg-gradient-to-r from-purple-50 to-indigo-50 overflow-hidden">
      {/* Header */}
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 hover:bg-purple-100/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 bg-purple-600 rounded-lg">
            <Brain className="h-5 w-5 text-white" />
          </div>
          <div className="text-left">
            <h3 className="font-semibold text-purple-900">Burn Expert</h3>
            <p className="text-xs text-purple-600">
              Severity, warnings and recommendations from your Lund–Browder chart
            </p>
          </div>
        </div>
        {isExpanded ? (
          <ChevronUp className="h-5 w-5 text-purple-600" />
        ) : (
          <ChevronDown className="h-5 w-5 text-purple-600" />
        )}
      </button>

      {isExpanded && (
        <div className="border-t border-purple-200 p-4 space-y-4">
          {/* Why there is no photo estimate */}
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-700 flex items-start gap-2" data-testid="burn-photo-tbsa-notice">
            <Info className="h-4 w-4 mt-0.5 flex-shrink-0" />
            <span>{PHOTO_CANNOT_MAP_TBSA}</span>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              {error}
              <button type="button" onClick={() => setError(null)} className="ml-auto">
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {burnAnalysis ? (
            <>
              {/* Severity Banner */}
              <div className={`p-4 rounded-lg border ${
                SEVERITY_STYLES[burnAnalysis.severityLevel].bg
              } ${SEVERITY_STYLES[burnAnalysis.severityLevel].border}`}>
                <div className="flex items-center gap-3">
                  {SEVERITY_STYLES[burnAnalysis.severityLevel].icon}
                  <div>
                    <div className={`font-bold text-lg ${SEVERITY_STYLES[burnAnalysis.severityLevel].text}`}>
                      {burnAnalysis.severityLevel.charAt(0).toUpperCase() + burnAnalysis.severityLevel.slice(1)} Burn
                    </div>
                    <div className="text-sm text-gray-600">
                      {burnAnalysis.totalTBSA.toFixed(1)}% TBSA (from your chart)
                    </div>
                  </div>
                </div>
              </div>

              {/* TBSA Breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 bg-white rounded-lg border text-center">
                  <div className="text-xl font-bold text-orange-600">{burnAnalysis.totalTBSA.toFixed(1)}%</div>
                  <div className="text-xs text-gray-600">Total TBSA</div>
                </div>
                <div className="p-3 bg-white rounded-lg border text-center">
                  <div className="text-xl font-bold text-yellow-600">{burnAnalysis.partialThicknessTBSA.toFixed(1)}%</div>
                  <div className="text-xs text-gray-600">Partial Thickness</div>
                </div>
                <div className="p-3 bg-white rounded-lg border text-center">
                  <div className="text-xl font-bold text-red-600">{burnAnalysis.fullThicknessTBSA.toFixed(1)}%</div>
                  <div className="text-xs text-gray-600">Full Thickness</div>
                </div>
              </div>

              {/* Warnings */}
              {burnAnalysis.warnings.length > 0 && (
                <div className="bg-red-50 border border-red-200 rounded-lg overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setShowWarnings(!showWarnings)}
                    className="w-full flex items-center justify-between p-3 text-red-800 font-medium hover:bg-red-100"
                  >
                    <span className="flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4" />
                      Critical Warnings ({burnAnalysis.warnings.length})
                    </span>
                    {showWarnings ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>
                  {showWarnings && (
                    <div className="p-3 pt-0 space-y-2">
                      {burnAnalysis.warnings.map((warning, idx) => (
                        <div key={idx} className="text-sm text-red-700 flex items-start gap-2">
                          <span className="text-red-400">•</span>
                          {warning}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Recommendations */}
              <div className="bg-white border border-purple-200 rounded-lg overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowRecommendations(!showRecommendations)}
                  className="w-full flex items-center justify-between p-3 text-purple-800 font-medium hover:bg-purple-50"
                >
                  <span className="flex items-center gap-2">
                    <Activity className="h-4 w-4" />
                    Clinical Recommendations ({burnAnalysis.recommendations.length})
                  </span>
                  {showRecommendations ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </button>
                {showRecommendations && (
                  <div className="p-3 pt-0 space-y-2">
                    {burnAnalysis.recommendations.map((rec, idx) => (
                      <div key={idx} className="text-sm text-gray-700 flex items-start gap-2 p-2 bg-gray-50 rounded">
                        <span className="text-purple-500 font-medium">{idx + 1}.</span>
                        {rec}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="text-xs text-gray-500 text-center">
                From the Lund–Browder chart •{' '}
                {new Date(burnAnalysis.analyzedAt).toLocaleTimeString()}
              </div>

              <button
                type="button"
                onClick={generateAnalysis}
                disabled={isProcessing || currentRegions.length === 0}
                className="w-full py-2 text-sm text-purple-700 border border-purple-300 rounded-lg hover:bg-purple-50 disabled:opacity-50"
              >
                Refresh from the current chart
              </button>
            </>
          ) : (
            <div className="text-center py-6 text-gray-500">
              <Activity className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>{currentRegions.length === 0 ? 'Chart the burn on the Lund–Browder chart below first' : 'No recommendations generated yet'}</p>
              <button
                type="button"
                onClick={generateAnalysis}
                disabled={isProcessing || currentRegions.length === 0}
                className="mt-3 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 text-sm inline-flex items-center gap-2"
              >
                {isProcessing && <RefreshCw className="h-4 w-4 animate-spin" />}
                Generate Recommendations
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AIBurnExpert;
