import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Zap } from "lucide-react";

interface TrainingMetricsProps {
  epoch: number;
  correctionRound: number;
  isBalanced: boolean;
}

export function TrainingMetrics({
  epoch,
  correctionRound,
  isBalanced,
}: TrainingMetricsProps) {
  const epochsInCurrentRound = epoch % 50;
  const progressPercentage = (epochsInCurrentRound / 50) * 100;

  return (
    <Card className="p-6">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold">Training Metrics</h3>
        <Zap className="h-5 w-5 text-primary" />
      </div>

      <div className="space-y-4">
        <div>
          <div className="mb-2 flex items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">Current Epoch</p>
            <Badge variant="secondary" data-testid="badge-epoch">
              {epoch}
            </Badge>
          </div>
          <p className="font-mono text-3xl font-bold" data-testid="text-epoch">
            {epoch.toLocaleString()}
          </p>
        </div>

        <div className="rounded-md border bg-muted/30 p-4">
          <div className="mb-2 flex items-center justify-between gap-4">
            <p className="text-sm font-medium">Correction Round</p>
            <span className="font-mono text-sm text-muted-foreground" data-testid="text-round-progress">
              {epochsInCurrentRound}/50
            </span>
          </div>
          <Progress value={progressPercentage} className="h-2" data-testid="progress-round" />
          <p className="mt-2 text-xs text-muted-foreground">
            Round {correctionRound}
          </p>
        </div>

        <div className="rounded-md border bg-muted/30 p-4">
          <p className="text-sm text-muted-foreground">System Status</p>
          <div className="mt-2 flex items-center gap-2">
            <div
              className={`h-2 w-2 rounded-full ${
                isBalanced ? "bg-green-500" : "bg-yellow-500"
              }`}
              data-testid="indicator-status"
            />
            <p className="font-medium" data-testid="text-status">
              {isBalanced ? "Balanced - Learning" : "Correcting..."}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
