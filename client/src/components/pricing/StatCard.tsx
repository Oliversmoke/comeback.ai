'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  icon: LucideIcon;
  value: number;
  suffix: string;
  label: string;
  decimal?: boolean;
}

export function StatCard({ icon: Icon, value, suffix, label, decimal }: StatCardProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const counted = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || counted.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !counted.current) {
          counted.current = true;
          const duration = 2000;
          const startTime = performance.now();
          const tick = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(decimal ? parseFloat((value * eased).toFixed(1)) : Math.round(value * eased));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value, decimal]);

  return (
    <div ref={ref} className="text-center p-5 rounded-2xl bg-gradient-to-b from-red-950/30 to-black/30 border border-red-900/20 backdrop-blur-sm">
      <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-red-700/30 to-red-900/30 border border-red-700/20 mb-3">
        <Icon className="w-5 h-5 text-red-400" />
      </div>
      <div className="text-2xl lg:text-3xl font-black text-white mb-1">
        {count}{suffix}
      </div>
      <div className="text-xs text-red-300/50 font-medium uppercase tracking-wider">{label}</div>
    </div>
  );
}
