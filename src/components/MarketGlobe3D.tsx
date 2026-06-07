import React, { useEffect, useRef, useState } from 'react';
import { RotateCw, Globe, HelpCircle, Layers, Cpu, ArrowUpRight } from 'lucide-react';
import { FullMarketData } from '../types';

interface MarketGlobe3DProps {
  data: FullMarketData;
}

interface Node3D {
  name: string;
  lat: number;
  lng: number;
  x: number;
  y: number;
  z: number;
  size: number;
  color: string;
  val: number;
}

export default function MarketGlobe3D({ data }: MarketGlobe3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Interaction states
  const [rotation, setRotation] = useState({ x: 0.5, y: 0.8 });
  const [isRotating, setIsRotating] = useState(true);
  const [zoom, setZoom] = useState(1.1);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Toggle visualizer features
  const [showRings, setShowRings] = useState(true);
  const [showConnections, setShowConnections] = useState(true);
  const [showVolumeTowers, setShowVolumeTowers] = useState(true);

  // Drag state trackers
  const isDragging = useRef(false);
  const prevMousePos = useRef({ x: 0, y: 0 });

  // Spherical projection helper
  const projectTo3D = (lat: number, lng: number, radius: number) => {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lng + 180) * (Math.PI / 180);

    return {
      x: -(radius * Math.sin(phi) * Math.sin(theta)),
      y: radius * Math.cos(phi),
      z: radius * Math.sin(phi) * Math.cos(theta)
    };
  };

  // 3D Rotation matrices
  const rotateX = (x: number, y: number, z: number, angle: number) => {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return {
      x,
      y: y * cos - z * sin,
      z: y * sin + z * cos
    };
  };

  const rotateY = (x: number, y: number, z: number, angle: number) => {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return {
      x: x * cos + z * sin,
      y,
      z: -x * sin + z * cos
    };
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let sphereRotationAngle = 0;

    // Static coordinates for global trade terminals
    const worldTerminals: Node3D[] = [
      { name: 'New York (S&P/Nasdaq)', lat: 40.7128, lng: -74.0060, x: 0, y: 0, z: 0, size: 6, color: '#10b981', val: data.globalMarket.score },
      { name: 'London (FTSE)', lat: 51.5074, lng: -0.1278, x: 0, y: 0, z: 0, size: 5, color: '#10b981', val: 65 },
      { name: 'Mumbai (Nifty 50)', lat: 18.9750, lng: 72.8258, x: 0, y: 0, z: 0, size: 7, color: '#059669', val: data.indianMarket.confidence },
      { name: 'Tokyo (Nikkei)', lat: 35.6762, lng: 139.6503, x: 0, y: 0, z: 0, size: 5, color: '#34d399', val: 74 },
      { name: 'Sydney (ASX)', lat: -33.8688, lng: 151.2093, x: 0, y: 0, z: 0, size: 4, color: '#6ee7b7', val: 55 }
    ];

    // Connection pairs between terminals
    const flights = [
      { from: 'Mumbai (Nifty 50)', to: 'New York (S&P/Nasdaq)', percent: 0 },
      { from: 'Mumbai (Nifty 50)', to: 'London (FTSE)', percent: 0.3 },
      { from: 'New York (S&P/Nasdaq)', to: 'Tokyo (Nikkei)', percent: 0.6 },
      { from: 'Tokyo (Nikkei)', to: 'Sydney (ASX)', percent: 0.1 },
      { from: 'London (FTSE)', to: 'New York (S&P/Nasdaq)', percent: 0.45 }
    ];

    // Sector rotation rings items
    const sectorRings = data.sectors.slice(0, 5).map((s, idx) => ({
      name: s.sector,
      val: s.heatmapValue,
      speed: 0.005 + (idx * 0.003),
      radius: 120 + (idx * 16),
      angle: idx * 1.5,
      color: s.heatmapValue > 80 ? '#059669' : s.heatmapValue > 60 ? '#10b981' : '#71717a'
    }));

    // Particle background to look like a starry galactic matrix
    const stars = Array.from({ length: 120 }).map(() => {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 240 + Math.random() * 40;
      
      return {
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.sin(phi) * Math.sin(theta),
        z: r * Math.cos(phi),
        size: Math.random() * 1.2 + 0.4
      };
    });

    const resizeCanvas = () => {
      if (containerRef.current && canvas) {
        canvas.width = containerRef.current.clientWidth;
        canvas.height = containerRef.current.clientHeight;
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Frame Loop
    const draw = () => {
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const baseRadius = 85 * zoom;

      // Animate background / auto-rotation
      if (isRotating) {
        sphereRotationAngle += 0.003;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Paint background grid radial gradient glow
      const radialGlow = ctx.createRadialGradient(cx, cy, 10, cx, cy, baseRadius * 3);
      radialGlow.addColorStop(0, 'rgba(6, 78, 59, 0.12)');
      radialGlow.addColorStop(0.5, 'rgba(9, 9, 11, 0.95)');
      radialGlow.addColorStop(1, 'rgba(4, 4, 5, 1)');
      ctx.fillStyle = radialGlow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Total model angle projection includes dragging and auto-spin
      const angleY = rotation.y + (isRotating ? sphereRotationAngle : 0);
      const angleX = rotation.x;

      // 1. Draw Star Constellations
      stars.forEach(star => {
        // Apply Rotations
        let p = rotateY(star.x, star.y, star.z, angleY);
        p = rotateX(p.x, p.y, p.z, angleX);

        if (p.z > -100) { // Z-buffering clipping
          const scale = 400 / (400 + p.z);
          const drawX = cx + p.x * scale;
          const drawY = cy + p.y * scale;

          ctx.fillStyle = `rgba(113, 113, 122, ${Math.min(0.7, 0.35 + p.z / 200)})`;
          ctx.beginPath();
          ctx.arc(drawX, drawY, star.size * scale, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // 2. Draw Wireframe Globe (Latitude & Longitude parallels)
      ctx.strokeStyle = 'rgba(63, 63, 70, 0.4)';
      ctx.lineWidth = 0.8;

      // Draws Longitude Rings
      for (let j = 0; j < 6; j++) {
        const ringAngle = (j * Math.PI) / 6;
        ctx.beginPath();
        for (let i = 0; i <= 36; i++) {
          const pointAngle = (i * Math.PI) / 18;
          const px = baseRadius * Math.sin(pointAngle) * Math.cos(ringAngle);
          const py = baseRadius * Math.cos(pointAngle);
          const pz = baseRadius * Math.sin(pointAngle) * Math.sin(ringAngle);

          let rotated = rotateY(px, py, pz, angleY);
          rotated = rotateX(rotated.x, rotated.y, rotated.z, angleX);

          const scale = 400 / (400 + rotated.z);
          const screenX = cx + rotated.x * scale;
          const screenY = cy + rotated.y * scale;

          if (i === 0) ctx.moveTo(screenX, screenY);
          else ctx.lineTo(screenX, screenY);
        }
        ctx.stroke();
      }

      // Draws Latitude Rings
      for (let j = -4; j <= 4; j++) {
        const yCoord = (j * baseRadius) / 5;
        const ringRadius = Math.sqrt(Math.max(0, baseRadius * baseRadius - yCoord * yCoord));

        ctx.beginPath();
        for (let i = 0; i <= 36; i++) {
          const pointAngle = (i * Math.PI) / 18;
          const px = ringRadius * Math.cos(pointAngle);
          const pz = ringRadius * Math.sin(pointAngle);

          let rotated = rotateY(px, yCoord, pz, angleY);
          rotated = rotateX(rotated.x, rotated.y, rotated.z, angleX);

          const scale = 400 / (400 + rotated.z);
          const screenX = cx + rotated.x * scale;
          const screenY = cy + rotated.y * scale;

          if (i === 0) ctx.moveTo(screenX, screenY);
          else ctx.lineTo(screenX, screenY);
        }
        ctx.stroke();
      }

      // 3. Draw Fictional OI Pressure Wave (Glowing aura pulse)
      const waveRadius = baseRadius * (1 + 0.15 * Math.sin(Date.now() / 350));
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.08)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, waveRadius, 0, Math.PI * 2);
      ctx.stroke();

      // 4. Draw Sector Rotation Rings
      if (showRings) {
        sectorRings.forEach((ring, idx) => {
          ring.angle += ring.speed; // Spin each orbit
          
          ctx.strokeStyle = 'rgba(63, 63, 70, 0.2)';
          ctx.lineWidth = 1;
          
          // Draw orbital track line (flat layout on X-Z plane)
          ctx.beginPath();
          for (let i = 0; i <= 36; i++) {
            const rotAngle = (i * Math.PI) / 18;
            const px = ring.radius * zoom * Math.cos(rotAngle);
            const py = 0;
            const pz = ring.radius * zoom * Math.sin(rotAngle);

            let rotated = rotateY(px, py, pz, angleY);
            rotated = rotateX(rotated.x, rotated.y, rotated.z, angleX);
            const scale = 400 / (400 + rotated.z);

            if (i === 0) ctx.moveTo(cx + rotated.x * scale, cy + rotated.y * scale);
            else ctx.lineTo(cx + rotated.x * scale, cy + rotated.y * scale);
          }
          ctx.stroke();

          // Draw rotating sector satellite node
          const satX = ring.radius * zoom * Math.cos(ring.angle);
          const satZ = ring.radius * zoom * Math.sin(ring.angle);
          
          let satRot = rotateY(satX, 0, satZ, angleY);
          satRot = rotateX(satRot.x, satRot.y, satRot.z, angleX);

          const satScale = 400 / (400 + satRot.z);
          const satScrX = cx + satRot.x * satScale;
          const satScrY = cy + satRot.y * satScale;

          // Depth indicator
          if (satRot.z > -150) {
            // Draw satellite glow
            ctx.fillStyle = ring.color;
            ctx.beginPath();
            ctx.arc(satScrX, satScrY, 4.5 * satScale, 0, Math.PI * 2);
            ctx.fill();

            // Label sector text
            ctx.fillStyle = 'rgba(244, 244, 245, 0.6)';
            ctx.font = '8px monospace';
            ctx.fillText(`${ring.name} (${ring.val})`, satScrX + 7, satScrY + 3);
          }
        });
      }

      // Projected terminals list
      const projectedNodes = worldTerminals.map(node => {
        const coords = projectTo3D(node.lat, node.lng, baseRadius);
        
        let rot = rotateY(coords.x, coords.y, coords.z, angleY);
        rot = rotateX(rot.x, rot.y, rot.z, angleX);

        const scale = 400 / (400 + rot.z);
        return {
          ...node,
          projX: cx + rot.x * scale,
          projY: cy + rot.y * scale,
          projZ: rot.z,
          scale
        };
      });

      // 5. Draw Global Market Interconnections (Sweeping curves)
      if (showConnections) {
        flights.forEach(flight => {
          const fromNode = projectedNodes.find(n => n.name === flight.from);
          const toNode = projectedNodes.find(n => n.name === flight.to);

          if (fromNode && toNode && fromNode.projZ > -100 && toNode.projZ > -100) {
            // Bezier sweep route with curve bending based on terminal depth
            ctx.strokeStyle = 'rgba(52, 211, 153, 0.18)';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(fromNode.projX, fromNode.projY);
            
            // Curve control coordinates
            const midX = (fromNode.projX + toNode.projX) / 2;
            const midY = (fromNode.projY + toNode.projY) / 2 - 25; // bend curve upwards
            
            ctx.quadraticCurveTo(midX, midY, toNode.projX, toNode.projY);
            ctx.stroke();

            // Interstitial signaling signal particle
            flight.percent += 0.008;
            if (flight.percent > 1) flight.percent = 0;

            const t = flight.percent;
            // Quadratic Bezier interpolation
            const partX = (1 - t) * (1 - t) * fromNode.projX + 2 * (1 - t) * t * midX + t * t * toNode.projX;
            const partY = (1 - t) * (1 - t) * fromNode.projY + 2 * (1 - t) * t * midY + t * t * toNode.projY;

            ctx.fillStyle = '#6ee7b7';
            ctx.beginPath();
            ctx.arc(partX, partY, 2.5, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      }

      // 6. Draw terminals and dynamic volume towers
      projectedNodes.forEach(node => {
        if (node.projZ > -120) {
          // Inner core bubble
          ctx.fillStyle = node.color;
          ctx.beginPath();
          ctx.arc(node.projX, node.projY, node.size * node.scale, 0, Math.PI * 2);
          ctx.fill();

          // Outer ripple circle element
          ctx.strokeStyle = node.color;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(node.projX, node.projY, (node.size + 4 + 3 * Math.sin(Date.now() / 200)) * node.scale, 0, Math.PI * 2);
          ctx.stroke();

          // Draw Volume Prisms (Cylinder Towers rising outwards)
          if (showVolumeTowers) {
            const towerHeight = (node.val * 0.45) * node.scale;
            ctx.strokeStyle = 'rgba(16, 185, 129, 0.4)';
            ctx.lineWidth = 3.5 * node.scale;
            ctx.beginPath();
            // Extrude towers facing outwards from globe core
            ctx.moveTo(node.projX, node.projY);
            ctx.lineTo(node.projX, node.projY - towerHeight);
            ctx.stroke();

            // Solid head tip of column
            ctx.fillStyle = '#6ee7b7';
            ctx.beginPath();
            ctx.arc(node.projX, node.projY - towerHeight, 2.5 * node.scale, 0, Math.PI * 2);
            ctx.fill();
          }

          // Render Label texts
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 9px monospace';
          ctx.fillText(node.name.split(' (')[0], node.projX + 10, node.projY - 4);

          ctx.fillStyle = '#10b981';
          ctx.font = '8px monospace';
          ctx.fillText(`Mkt Score: ${node.val}%`, node.projX + 10, node.projY + 5);
        }
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [rotation, isRotating, zoom, showRings, showConnections, showVolumeTowers, data]);

  // Pointer move dragging handling
  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    prevMousePos.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    const dx = e.clientX - prevMousePos.current.x;
    const dy = e.clientY - prevMousePos.current.y;

    // Shift model rotation
    setRotation(prev => ({
      x: Math.max(-Math.PI / 3, Math.min(Math.PI / 3, prev.x + dy * 0.007)),
      y: prev.y + dx * 0.007
    }));

    prevMousePos.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUpOrLeave = () => {
    isDragging.current = false;
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full min-h-[300px] flex flex-col bg-zinc-950 border border-zinc-900 rounded-xl overflow-hidden select-none p-1"
      id="3d-visualizer"
    >
      {/* 3D Title Card Header overlay */}
      <div className="absolute top-3 left-4 z-10 pointer-events-none flex flex-col gap-1">
        <div className="flex items-center gap-1.5">
          <Globe className="w-4 h-4 text-emerald-400 animate-spin-slow" />
          <span className="text-[10px] font-bold text-emerald-400 tracking-wider uppercase leading-none">3D Interactive Market Globe</span>
        </div>
        <p className="text-[9px] text-zinc-500 font-mono tracking-widest uppercase">MONEY FLOW SATELLITES & VOL TOWERS</p>
      </div>

      {/* Floating Control buttons */}
      <div className="absolute top-3 right-4 z-10 flex gap-1 bg-zinc-900/90 border border-zinc-800/80 p-1 rounded-lg shadow-xl backdrop-blur-md">
        <button
          onClick={() => setIsRotating(!isRotating)}
          title="Toggle rotation spin"
          className={`p-1 rounded text-[10px] uppercase font-bold flex items-center gap-1 transition-all ${isRotating ? 'bg-emerald-950/40 text-emerald-400' : 'text-zinc-400 hover:bg-zinc-850'}`}
        >
          <RotateCw className={`w-3 h-3 ${isRotating ? 'animate-spin' : ''}`} />
          Auto
        </button>
        <button
          onClick={() => setShowRings(!showRings)}
          title="Toggle sector orbits"
          className={`p-1 rounded text-[10px] px-2 transition-all ${showRings ? 'bg-emerald-950/40 text-emerald-400' : 'text-zinc-400 hover:bg-zinc-850'}`}
        >
          Orbits
        </button>
        <button
          onClick={() => setShowConnections(!showConnections)}
          title="Toggle network links"
          className={`p-1 rounded text-[10px] px-2 transition-all ${showConnections ? 'bg-emerald-950/40 text-emerald-400' : 'text-zinc-400 hover:bg-zinc-850'}`}
        >
          Links
        </button>
      </div>

      <div className="absolute bottom-3 left-4 z-10 max-w-[200px] bg-zinc-900/60 border border-zinc-800/60 rounded-lg p-2 backdrop-blur-sm">
        <label className="text-[9px] font-mono uppercase tracking-widest text-zinc-400 flex justify-between mb-1">
          <span>Globe Zoom</span>
          <span className="text-emerald-400 font-bold">{Math.round(zoom * 100)}%</span>
        </label>
        <input 
          type="range" 
          min="0.5" 
          max="2.0" 
          step="0.05"
          value={zoom} 
          onChange={(e) => setZoom(parseFloat(e.target.value))}
          className="w-full accent-emerald-500 h-1 rounded-lg bg-zinc-800 cursor-pointer"
        />
      </div>

      <div className="absolute bottom-3 right-4 z-10 flex flex-col gap-1 text-[10px] text-right font-mono bg-zinc-900/60 border border-zinc-800/65 p-2 rounded-lg backdrop-blur-sm pointer-events-none">
        <div className="flex items-center gap-1 justify-end text-zinc-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>FII Capital Inflows</span>
        </div>
        <div className="text-[9px] text-zinc-500">60 FPS Render Pipeline</div>
      </div>

      {/* Main rendering Canvas */}
      <canvas
        ref={canvasRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        className="flex-1 w-full h-full cursor-grab active:cursor-grabbing border-none"
      />
    </div>
  );
}
