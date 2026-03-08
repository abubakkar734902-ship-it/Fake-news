import type { DetailedAnalysisReportOutput } from '@/ai/flows/detailed-analysis-report';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, ShieldCheck, AlertTriangle, AlertOctagon, XCircle, HelpCircle, Lightbulb } from 'lucide-react';
import { cn } from '@/lib/utils';

type Verdict = DetailedAnalysisReportOutput['credibilityVerdict'];

const verdictConfig: Record<Verdict, { icon: React.ElementType; colorClasses: string; label: string }> = {
  'Verified Fact': { icon: CheckCircle2, colorClasses: 'bg-emerald-600 text-emerald-50', label: 'Verified Fact' },
  'Likely Factual': { icon: ShieldCheck, colorClasses: 'bg-sky-600 text-sky-50', label: 'Likely Factual' },
  'Potentially Misleading': { icon: AlertTriangle, colorClasses: 'bg-amber-500 text-amber-950', label: 'Potentially Misleading' },
  'Likely Misleading': { icon: AlertOctagon, colorClasses: 'bg-orange-600 text-orange-50', label: 'Likely Misleading' },
  'False/Fabricated': { icon: XCircle, colorClasses: 'bg-red-700 text-red-50', label: 'False / Fabricated' },
  Inconclusive: { icon: HelpCircle, colorClasses: 'bg-slate-500 text-slate-50', label: 'Inconclusive' },
};

type AnalysisResultProps = {
  result: DetailedAnalysisReportOutput;
};

export function AnalysisResult({ result }: AnalysisResultProps) {
  const { credibilityVerdict, reasoning } = result;
  const config = verdictConfig[credibilityVerdict] || verdictConfig['Inconclusive'];
  const Icon = config.icon;

  return (
    <Card className="w-full shadow-lg animate-in fade-in-50 duration-500">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">Analysis Report</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col sm:flex-row items-center gap-4 rounded-lg border p-4">
          <div className={cn('flex-shrink-0 rounded-full p-3', config.colorClasses)}>
            <Icon className="h-8 w-8" />
          </div>
          <div className="text-center sm:text-left">
            <p className="text-sm font-medium text-muted-foreground">Credibility Verdict</p>
            <p className="text-2xl font-bold text-foreground">{config.label}</p>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-primary" />
            Key Reasoning
          </h3>
          <ul className="space-y-3">
            {reasoning.map((point, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="flex-shrink-0 mt-1.5 h-2 w-2 rounded-full bg-accent" />
                <p className="text-foreground leading-relaxed">{point}</p>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
