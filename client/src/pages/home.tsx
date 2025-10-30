import { useState, useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  ArrowRight, 
  Wind, 
  Activity,
  Zap,
  RotateCw
} from "lucide-react";
import { SimulationCanvas } from "@/components/simulation-canvas";
import { PhysicsMetrics } from "@/components/physics-metrics";
import { TrainingMetrics } from "@/components/training-metrics";
import { ModeToggle } from "@/components/mode-toggle";
import { QLearningAgent } from "@/lib/q-learning";

export default function Home() {
  const [mode, setMode] = useState<"manual" | "auto">("manual");
  const [earthquakeEnabled, setEarthquakeEnabled] = useState(false);
  const [windEnabled, setWindEnabled] = useState(false);
  const [isRunning, setIsRunning] = useState(true);
  
  const [cartPosition, setCartPosition] = useState(0);
  const [poleAngle, setPoleAngle] = useState(0.1);
  const [cartVelocity, setCartVelocity] = useState(0);
  const [poleAngularVelocity, setPoleAngularVelocity] = useState(0);
  const [epoch, setEpoch] = useState(0);
  const [correctionRound, setCorrectionRound] = useState(1);
  const [isBalanced, setIsBalanced] = useState(false);
  const [windDirection, setWindDirection] = useState<"left" | "right">("right");

  const animationFrameRef = useRef<number>();
  const lastTimeRef = useRef<number>(Date.now());
  const manualForceRef = useRef<number>(0);
  const qAgentRef = useRef<QLearningAgent>(new QLearningAgent());
  const prevStateRef = useRef<{ cartPos: number; cartVel: number; poleAngle: number; poleAngVel: number } | null>(null);
  const lastActionRef = useRef<number>(0);

  const physicsConfig = {
    gravity: 9.81,
    cartMass: 1.0,
    poleMass: 0.1,
    poleLength: 1.0,
    damping: 0.1,
    maxForce: 10,
    dt: 0.02,
  };

  const applyManualForce = (direction: "left" | "right") => {
    manualForceRef.current = direction === "left" ? -physicsConfig.maxForce : physicsConfig.maxForce;
    setTimeout(() => {
      manualForceRef.current = 0;
    }, 100);
  };

  const resetSimulation = () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    
    setIsRunning(false);
    
    setTimeout(() => {
      setCartPosition(0);
      setPoleAngle(0.1);
      setCartVelocity(0);
      setPoleAngularVelocity(0);
      setEpoch(0);
      setCorrectionRound(1);
      setIsBalanced(false);
      manualForceRef.current = 0;
      qAgentRef.current = new QLearningAgent();
      prevStateRef.current = null;
      lastActionRef.current = 0;
      
      setIsRunning(true);
    }, 50);
  };

  useEffect(() => {
    if (!isRunning) return;

    const simulate = () => {
      const now = Date.now();
      const dt = physicsConfig.dt;

      let force = 0;

      if (mode === "manual") {
        force = manualForceRef.current;
      } else {
        const agent = qAgentRef.current;
        
        if (prevStateRef.current) {
          const reward = agent.calculateReward(poleAngle, cartPosition);
          agent.learn(
            prevStateRef.current.cartPos,
            prevStateRef.current.cartVel,
            prevStateRef.current.poleAngle,
            prevStateRef.current.poleAngVel,
            lastActionRef.current,
            reward,
            cartPosition,
            cartVelocity,
            poleAngle,
            poleAngularVelocity
          );
          setEpoch(prev => prev + 1);
          if ((epoch + 1) % 50 === 0) {
            setCorrectionRound(prev => prev + 1);
          }
        }

        force = agent.selectAction(cartPosition, cartVelocity, poleAngle, poleAngularVelocity);
        lastActionRef.current = force;
        
        prevStateRef.current = {
          cartPos: cartPosition,
          cartVel: cartVelocity,
          poleAngle: poleAngle,
          poleAngVel: poleAngularVelocity
        };
        
        if (Math.abs(poleAngle) < 0.05 && Math.abs(poleAngularVelocity) < 0.1) {
          setIsBalanced(true);
        } else {
          setIsBalanced(false);
        }
      }

      let environmentalForce = 0;
      if (earthquakeEnabled) {
        environmentalForce += Math.sin(now / 200) * 2;
      }
      if (windEnabled) {
        environmentalForce += (windDirection === "right" ? 1 : -1) * 1.5;
      }
      force += environmentalForce;

      const { gravity, cartMass, poleMass, poleLength, damping } = physicsConfig;
      const totalMass = cartMass + poleMass;
      const poleMomentOfInertia = poleMass * poleLength * poleLength / 3;

      const sinTheta = Math.sin(poleAngle);
      const cosTheta = Math.cos(poleAngle);

      const temp = (force + poleMass * poleLength * poleAngularVelocity * poleAngularVelocity * sinTheta) / totalMass;
      const angularAccel = (gravity * sinTheta - cosTheta * temp) / 
                          (poleLength * (4/3 - (poleMass * cosTheta * cosTheta) / totalMass));
      const cartAccel = temp - (poleMass * poleLength * angularAccel * cosTheta) / totalMass;

      const newAngularVel = poleAngularVelocity + angularAccel * dt - poleAngularVelocity * damping * dt;
      const newAngle = poleAngle + newAngularVel * dt;
      const newCartVel = cartVelocity + cartAccel * dt - cartVelocity * damping * 0.5 * dt;
      const newCartPos = cartPosition + newCartVel * dt;

      const maxPos = 3;
      if (Math.abs(newCartPos) > maxPos) {
        setCartPosition(Math.sign(newCartPos) * maxPos);
        setCartVelocity(-newCartVel * 0.5);
      } else {
        setCartPosition(newCartPos);
        setCartVelocity(newCartVel);
      }

      setPoleAngle(newAngle);
      setPoleAngularVelocity(newAngularVel);

      lastTimeRef.current = now;
      animationFrameRef.current = requestAnimationFrame(simulate);
    };

    animationFrameRef.current = requestAnimationFrame(simulate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isRunning, mode, earthquakeEnabled, windEnabled, windDirection, cartPosition, poleAngle, cartVelocity, poleAngularVelocity, epoch, isBalanced]);

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-[1800px]">
        <header className="border-b px-6 py-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Inverted Cart Pendulum</h1>
              <p className="text-sm text-muted-foreground">Reinforcement Learning Simulation</p>
            </div>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="icon"
                onClick={resetSimulation}
                data-testid="button-reset"
              >
                <RotateCw className="h-4 w-4" />
              </Button>
              <ModeToggle />
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-[1fr_380px]">
          <div className="space-y-6">
            <Card className="p-6">
              <div className="mb-4 flex items-center justify-between gap-4">
                <h2 className="text-lg font-semibold">Simulation</h2>
                <div className="flex items-center gap-2">
                  <Badge variant={mode === "manual" ? "secondary" : "default"} data-testid="badge-mode">
                    {mode === "manual" ? "Manual Control" : "Auto (RL)"}
                  </Badge>
                  <Badge 
                    variant={isBalanced ? "default" : "secondary"}
                    className={isBalanced ? "bg-green-600 hover:bg-green-700" : ""}
                    data-testid="badge-balance-status"
                  >
                    {isBalanced ? "Balanced" : "Unstable"}
                  </Badge>
                </div>
              </div>

              <SimulationCanvas
                cartPosition={cartPosition}
                poleAngle={poleAngle}
                earthquakeEnabled={earthquakeEnabled}
                windEnabled={windEnabled}
                windDirection={windDirection}
              />
            </Card>

            <Card className="p-6">
              <h3 className="mb-4 text-lg font-semibold">Control Mode</h3>
              <div className="grid grid-cols-2 gap-4">
                <Button
                  variant={mode === "manual" ? "default" : "outline"}
                  size="lg"
                  onClick={() => setMode("manual")}
                  data-testid="button-mode-manual"
                >
                  Manual Control
                </Button>
                <Button
                  variant={mode === "auto" ? "default" : "outline"}
                  size="lg"
                  onClick={() => setMode("auto")}
                  data-testid="button-mode-auto"
                >
                  Auto (RL)
                </Button>
              </div>

              {mode === "manual" && (
                <div className="mt-6">
                  <h4 className="mb-3 text-sm font-medium text-muted-foreground">Directional Control</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <Button
                      size="lg"
                      variant="secondary"
                      onClick={() => applyManualForce("left")}
                      data-testid="button-move-left"
                    >
                      <ArrowLeft className="mr-2 h-5 w-5" />
                      Move Left
                    </Button>
                    <Button
                      size="lg"
                      variant="secondary"
                      onClick={() => applyManualForce("right")}
                      data-testid="button-move-right"
                    >
                      Move Right
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="mb-4 text-lg font-semibold">Environmental Effects</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Activity className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">Earthquake</p>
                      <p className="text-xs text-muted-foreground">Base shaking</p>
                    </div>
                  </div>
                  <Switch
                    checked={earthquakeEnabled}
                    onCheckedChange={setEarthquakeEnabled}
                    data-testid="switch-earthquake"
                  />
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Wind className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">Wind</p>
                      <p className="text-xs text-muted-foreground">Directional force</p>
                    </div>
                  </div>
                  <Switch
                    checked={windEnabled}
                    onCheckedChange={setWindEnabled}
                    data-testid="switch-wind"
                  />
                </div>

                {windEnabled && (
                  <div className="ml-8 mt-2 flex gap-2">
                    <Button
                      size="sm"
                      variant={windDirection === "left" ? "default" : "outline"}
                      onClick={() => setWindDirection("left")}
                      data-testid="button-wind-left"
                    >
                      <ArrowLeft className="mr-1 h-3 w-3" />
                      Left
                    </Button>
                    <Button
                      size="sm"
                      variant={windDirection === "right" ? "default" : "outline"}
                      onClick={() => setWindDirection("right")}
                      data-testid="button-wind-right"
                    >
                      Right
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </Button>
                  </div>
                )}
              </div>
            </Card>

            {mode === "auto" && (
              <TrainingMetrics
                epoch={epoch}
                correctionRound={correctionRound}
                isBalanced={isBalanced}
              />
            )}

            <PhysicsMetrics
              cartPosition={cartPosition}
              poleAngle={poleAngle}
              cartVelocity={cartVelocity}
              poleAngularVelocity={poleAngularVelocity}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
