import { useEffect, useRef } from "react";
import { ArrowRight, ArrowLeft } from "lucide-react";

interface SimulationCanvasProps {
  cartPosition: number;
  poleAngle: number;
  earthquakeEnabled: boolean;
  windEnabled: boolean;
  windDirection: "left" | "right";
}

export function SimulationCanvas({
  cartPosition,
  poleAngle,
  earthquakeEnabled,
  windEnabled,
  windDirection,
}: SimulationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number>();
  const propsRef = useRef({ cartPosition, poleAngle, earthquakeEnabled, windEnabled, windDirection });

  useEffect(() => {
    propsRef.current = { cartPosition, poleAngle, earthquakeEnabled, windEnabled, windDirection };
  }, [cartPosition, poleAngle, earthquakeEnabled, windEnabled, windDirection]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const updateCanvasSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
    };

    updateCanvasSize();
    window.addEventListener("resize", updateCanvasSize);

    const render = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const { cartPosition: currentCartPos, poleAngle: currentPoleAngle, earthquakeEnabled: currentEarthquake, windEnabled: currentWind, windDirection: currentWindDir } = propsRef.current;

      const centerX = width / 2;
      const groundY = height - 100;
      const scale = 60;

      const isDark = document.documentElement.classList.contains("dark");
      const gridColor = isDark ? "rgba(255, 255, 255, 0.05)" : "rgba(0, 0, 0, 0.05)";
      const lineColor = isDark ? "rgba(255, 255, 255, 0.15)" : "rgba(0, 0, 0, 0.15)";
      const trackColor = isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)";
      const cartColor = isDark ? "#3b82f6" : "#2563eb";
      const poleColor = isDark ? "#ef4444" : "#dc2626";
      const centerLineColor = isDark ? "rgba(255, 255, 255, 0.2)" : "rgba(0, 0, 0, 0.2)";

      for (let x = 0; x < width; x += 40) {
        ctx.strokeStyle = gridColor;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += 40) {
        ctx.strokeStyle = gridColor;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      ctx.strokeStyle = centerLineColor;
      ctx.lineWidth = 2;
      ctx.setLineDash([10, 5]);
      ctx.beginPath();
      ctx.moveTo(centerX, 0);
      ctx.lineTo(centerX, height);
      ctx.stroke();
      ctx.setLineDash([]);

      let earthquakeOffset = 0;
      if (currentEarthquake) {
        earthquakeOffset = Math.sin(Date.now() / 200) * 3;
        
        for (let i = 0; i < 5; i++) {
          ctx.strokeStyle = lineColor;
          ctx.lineWidth = 1;
          ctx.beginPath();
          const y = groundY + 30 + i * 4;
          ctx.moveTo(centerX - 200, y + Math.sin(Date.now() / 200 + i) * 2);
          ctx.lineTo(centerX + 200, y + Math.sin(Date.now() / 200 + i + Math.PI) * 2);
          ctx.stroke();
        }
      }

      ctx.fillStyle = trackColor;
      ctx.fillRect(centerX - 200, groundY - 5 + earthquakeOffset, 400, 10);

      const cartX = centerX + currentCartPos * scale;
      const cartY = groundY + earthquakeOffset;
      const cartWidth = 80;
      const cartHeight = 40;

      ctx.fillStyle = cartColor;
      ctx.shadowColor = isDark ? "rgba(59, 130, 246, 0.5)" : "rgba(37, 99, 235, 0.3)";
      ctx.shadowBlur = 15;
      ctx.fillRect(
        cartX - cartWidth / 2,
        cartY - cartHeight,
        cartWidth,
        cartHeight
      );
      ctx.shadowBlur = 0;

      ctx.strokeStyle = isDark ? "#60a5fa" : "#1d4ed8";
      ctx.lineWidth = 2;
      ctx.strokeRect(
        cartX - cartWidth / 2,
        cartY - cartHeight,
        cartWidth,
        cartHeight
      );

      const wheelRadius = 8;
      const wheelY = cartY;
      [-20, 20].forEach(offset => {
        ctx.fillStyle = isDark ? "#1f2937" : "#374151";
        ctx.beginPath();
        ctx.arc(cartX + offset, wheelY, wheelRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = isDark ? "#4b5563" : "#6b7280";
        ctx.lineWidth = 2;
        ctx.stroke();
      });

      const poleLength = 100;
      const poleEndX = cartX + Math.sin(currentPoleAngle) * poleLength;
      const poleEndY = cartY - cartHeight - Math.cos(currentPoleAngle) * poleLength;

      ctx.strokeStyle = poleColor;
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      ctx.shadowColor = isDark ? "rgba(239, 68, 68, 0.5)" : "rgba(220, 38, 38, 0.3)";
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.moveTo(cartX, cartY - cartHeight);
      ctx.lineTo(poleEndX, poleEndY);
      ctx.stroke();
      ctx.shadowBlur = 0;

      ctx.fillStyle = isDark ? "#dc2626" : "#b91c1c";
      ctx.beginPath();
      ctx.arc(poleEndX, poleEndY, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = isDark ? "#ef4444" : "#dc2626";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = isDark ? "#3b82f6" : "#2563eb";
      ctx.beginPath();
      ctx.arc(cartX, cartY - cartHeight, 8, 0, Math.PI * 2);
      ctx.fill();
    };

    const animate = () => {
      render();
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", updateCanvasSize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <div className="relative" ref={containerRef}>
      <canvas
        ref={canvasRef}
        className="w-full rounded-md border bg-card"
        style={{ height: "500px" }}
        data-testid="canvas-simulation"
      />
      
      {windEnabled && (
        <div className="absolute left-4 top-4 flex items-center gap-2 rounded-md bg-background/80 px-3 py-2 backdrop-blur-sm" data-testid="indicator-wind">
          {windDirection === "left" ? (
            <>
              <ArrowLeft className="h-5 w-5 animate-pulse text-primary" />
              <span className="text-sm font-medium">Wind</span>
            </>
          ) : (
            <>
              <span className="text-sm font-medium">Wind</span>
              <ArrowRight className="h-5 w-5 animate-pulse text-primary" />
            </>
          )}
        </div>
      )}

      {earthquakeEnabled && (
        <div className="absolute right-4 top-4 flex items-center gap-2 rounded-md bg-background/80 px-3 py-2 backdrop-blur-sm" data-testid="indicator-earthquake">
          <Activity className="h-5 w-5 animate-pulse text-destructive" />
          <span className="text-sm font-medium">Earthquake</span>
        </div>
      )}
    </div>
  );
}

function Activity({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  );
}
