import { Card } from "@/components/ui/card";

interface PhysicsMetricsProps {
  cartPosition: number;
  poleAngle: number;
  cartVelocity: number;
  poleAngularVelocity: number;
}

export function PhysicsMetrics({
  cartPosition,
  poleAngle,
  cartVelocity,
  poleAngularVelocity,
}: PhysicsMetricsProps) {
  const metrics = [
    {
      label: "Cart Position",
      value: cartPosition.toFixed(3),
      unit: "m",
      testId: "text-cart-position",
    },
    {
      label: "Pole Angle",
      value: (poleAngle * (180 / Math.PI)).toFixed(2),
      unit: "°",
      testId: "text-pole-angle",
    },
    {
      label: "Cart Velocity",
      value: cartVelocity.toFixed(3),
      unit: "m/s",
      testId: "text-cart-velocity",
    },
    {
      label: "Angular Velocity",
      value: poleAngularVelocity.toFixed(3),
      unit: "rad/s",
      testId: "text-angular-velocity",
    },
  ];

  return (
    <Card className="p-6">
      <h3 className="mb-4 text-lg font-semibold">Physics Data</h3>
      <div className="grid grid-cols-2 gap-4">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-md border bg-muted/30 p-3"
          >
            <p className="text-xs text-muted-foreground">{metric.label}</p>
            <p className="mt-1 font-mono text-lg font-semibold" data-testid={metric.testId}>
              {metric.value}
              <span className="ml-1 text-sm text-muted-foreground">{metric.unit}</span>
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
}
