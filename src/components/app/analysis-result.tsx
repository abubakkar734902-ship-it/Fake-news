'use client';

import type { DetailedAnalysisReportOutput } from '@/ai/flows/detailed-analysis-report';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import {
  CheckCircle2,
  ShieldCheck,
  AlertTriangle,
  AlertOctagon,
  XCircle,
  HelpCircle,
  Lightbulb,
  Bookmark,
  Share2,
  Link as LinkIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';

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
  const { toast } = useToast();

  const handleSave = () => {
    toast({
      title: 'Coming Soon!',
      description: 'The ability to save and view past reports is on its way.',
    });
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      toast({
        title: 'Link Copied',
        description: 'A link to this page has been copied to your clipboard.',
      });
    });
  };

  const handleShareX = () => {
    const text = encodeURIComponent(`I just analyzed an article with VeritasCheck. Here's the verdict: ${config.label}`);
    const url = encodeURIComponent(window.location.href);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
  };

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
      <CardFooter className="flex justify-end gap-2 border-t px-6 py-4">
        <Button variant="outline" onClick={handleSave}>
          <Bookmark className="mr-2 h-4 w-4" />
          Save Report
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button>
              <Share2 className="mr-2 h-4 w-4" />
              Share
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={handleCopyLink}>
              <LinkIcon className="mr-2 h-4 w-4" />
              Copy Link
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleShareX}>
              <svg role="img" viewBox="0 0 24 24" className="mr-2 h-4 w-4 fill-current">
                <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 7.184L18.901 1.153zm-1.613 19.59h2.546L4.109 2.54h-2.64l15.824 18.203z"></path>
              </svg>
              Share on X
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardFooter>
    </Card>
  );
}
