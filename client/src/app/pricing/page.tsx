'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from 'framer-motion';
import {
  Crown, Zap, Users, Target, Bot, Trophy, BarChart3, Image, Shield, MessageSquare,
  Star, Check, X, Sparkles, ChevronDown, Flame, Gem, Quote,
  ArrowRight, Clock, Heart, Moon, Droplets
} from 'lucide-react';
import { AnimatedPage, FadeIn } from '@/components/animations/MotionComponents';
import Link from 'next/link';

interface Feature {
  text: string;
  included: boolean;
}

const plans = {
  free: {
    name: 'Free',
    icon: Star,
    price: 0,
    period: 'forever',
    description: 'Start your comeback journey with essential tools.',
    color: 'from-red-900/40 to-black/40',
    glowColor: 'rgba(220, 38, 38, 0.15)',
    features: [
      { text: 'Set & track up to 5 goals', included: true },
      { text: 'Daily task management', included: true },
      { text: 'Basic AI coaching (10 sessions/mo)', included: true },
      { text: 'Join public accountability groups', included: true },
      { text: 'Community leaderboard access', included: true },
      { text: 'Unlimited chat messaging', included: true },
      { text: 'Advanced analytics & insights', included: false },
      { text: 'Custom branding', included: false },
      { text: 'Priority support', included: false },
      { text: 'AI memory & adaptation', included: false },
    ],
    cta: 'Get Started Free',
    ctaLink: '/auth/register',
  },
  paid: {
    name: 'Eternal',
    icon: Crown,
    price: 12,
    period: '/month',
    description: 'Unleash your full potential with bloodhound AI power.',
    color: 'from-red-700/40 via-red-900/30 to-black/40',
    glowColor: 'rgba(220, 38, 38, 0.3)',
    features: [
      { text: 'Unlimited goals & tasks', included: true },
      { text: 'Priority daily task management', included: true },
      { text: 'Unlimited AI coaching sessions', included: true },
      { text: 'Create private accountability groups', included: true },
      { text: 'Advanced leaderboard & analytics', included: true },
      { text: 'Unlimited chat messaging', included: true },
      { text: 'Deep analytics & AI insights', included: true },
      { text: 'Custom branding (logo + background)', included: true },
      { text: 'Priority 24/7 support', included: true },
      { text: 'Full AI memory & adaptive coaching', included: true },
    ],
    cta: 'Ascend Now',
    ctaLink: '/auth/register?plan=paid',
    popular: true,
  },
};

const stats = [
  { icon: Users, value: 12470, suffix: '+', label: 'Active Warriors' },
  { icon: Flame, value: 89200, suffix: '+', label: 'Tasks Slayed' },
  { icon: Trophy, value: 99, suffix: '%', label: 'Uptime' },
  { icon: Heart, value: 4.9, suffix: '', label: 'Rating', decimal: true },
];

const faqs = [
  { q: 'What happens after my 14-day blood oath?', a: 'You keep full access until the trial ends. After that, you\'ll be gently reminded to choose your path. No fangs, no pressure.' },
  { q: 'Can I switch between plans?', a: 'Instantly. Upgrade to Eternal and back anytime. Your data, goals, and progress are forever preserved.' },
  { q: 'Is my data safe in the crypt?', a: 'End-to-end encrypted. We guard your data like ancient relics. No third-party eyes, ever.' },
  { q: 'What does "unlimited AI coaching" mean?', a: 'Unlimited voice & text sessions with your adaptive AI coach. It learns your patterns, pushes your limits, and never sleeps.' },
];

const bloodDrops = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  size: Math.random() * 3 + 1.5,
  delay: Math.random() * 6,
  duration: Math.random() * 4 + 4,
  drift: (Math.random() - 0.5) * 40,
}));

const sparklePositions = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  angle: (i / 8) * 360,
  distance: 20 + Math.random() * 20,
}));

function AnimatedNumber({ value, prefix = '$', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
  const [displayed, setDisplayed] = useState(value);
  const prev = useRef(value);

  useEffect(() => {
    const start = prev.current;
    const diff = value - start;
    if (diff === 0) return;
    const duration = 800;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayed(Math.round(start + diff * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    prev.current = value;
  }, [value]);

  return <>{prefix}{displayed}{suffix}</>;
}

function useMousePosition() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const handleMouse = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  }, [x, y]);

  return { ref, x, y, handleMouse };
}

function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const { ref, x, y, handleMouse } = useMousePosition();
  const rotateX = useSpring(useTransform(y, [0, 1], [4, -4]), { stiffness: 200, damping: 30 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-4, 4]), { stiffness: 200, damping: 30 });
  const glowX = useTransform(x, [0, 1], [0, 100]);
  const glowY = useTransform(y, [0, 1], [0, 100]);

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={() => { x.set(0.5); y.set(0.5); }}
      style={{ rotateX, rotateY, perspective: 1000 }}
      className={className}
    >
      <motion.div
        className="absolute -inset-[1px] rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(600px circle at ${glowX}% ${glowY}%, rgba(220,38,38,0.12), transparent 40%)`,
        }}
      />
      {children}
    </motion.div>
  );
}

function StatCard({ icon: Icon, value, suffix, label, decimal }: typeof stats[0]) {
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
          const start = 0;
          const diff = value;
          const duration = 2000;
          const startTime = performance.now();
          const tick = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(decimal ? parseFloat((start + diff * eased).toFixed(1)) : Math.round(start + diff * eased));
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

export default function PricingPage() {
  const [activeTab, setActiveTab] = useState<'free' | 'paid'>('free');
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [badgeSparkle, setBadgeSparkle] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setBadgeSparkle((p) => !p);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* ========== VAMPIRE AMBIENT BG ========== */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0000] via-[#1a0000] to-[#000000]" />

        {/* Drifting background orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-red-700/5 blur-[120px]"
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -30, 20, 0],
            scale: [1, 1.1, 0.9, 1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' as const }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-red-900/8 blur-[150px]"
          animate={{
            x: [0, -40, 20, 0],
            y: [0, 30, -20, 0],
            scale: [1, 0.9, 1.1, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' as const }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-red-950/15 blur-[180px]"
          animate={{
            scale: [1, 1.15, 0.95, 1],
            opacity: [0.5, 0.8, 0.4, 0.5],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' as const }}
        />

        {/* Floating blood drops */}
        {bloodDrops.map((d) => (
          <motion.div
            key={d.id}
            className="absolute rounded-full bg-gradient-to-b from-red-600/30 to-red-800/10"
            style={{
              left: `${d.x}%`,
              width: d.size,
              height: d.size * 1.4,
              borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
            }}
            initial={{ top: '-5%', opacity: 0 }}
            animate={{
              top: '105%',
              opacity: [0, 0.5, 0.3, 0.6, 0],
              x: [0, d.drift, -d.drift * 0.5, d.drift * 0.3, 0],
            }}
            transition={{
              duration: d.duration,
              repeat: Infinity,
              delay: d.delay,
              ease: 'linear' as const,
            }}
          />
        ))}

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/50" />
      </div>

      {/* ========== MAIN CONTENT ========== */}
      <AnimatedPage className="relative z-10">
        <div className="max-w-5xl mx-auto px-4 py-8 lg:py-16">

          {/* ===== HEADER ===== */}
          <FadeIn>
            <div className="text-center mb-10 lg:mb-14">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 12 }}
                className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-red-700/40 to-red-900/40 border border-red-700/30 mb-5 shadow-lg shadow-red-900/30 relative overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-red-500/20 to-transparent"
                  animate={{ opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <Crown className="w-8 h-8 text-red-400 relative z-10" />
              </motion.div>

              <motion.h1
                className="text-4xl lg:text-6xl font-black tracking-tight mb-3"
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' as const }}
              >
                <span className="bg-gradient-to-r from-red-400 via-red-300 to-red-500 bg-clip-text text-transparent">
                  Choose Your Path
                </span>
              </motion.h1>

              <motion.p
                className="text-red-200/60 text-base lg:text-lg max-w-lg mx-auto"
                animate={{ opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                Rise from the ashes. Forge your comeback with power that&apos;s earned.
              </motion.p>
            </div>
          </FadeIn>

          {/* ===== TAB SWITCHER WITH GLOW ===== */}
          <FadeIn delay={0.1}>
            <div className="flex justify-center mb-10">
              <motion.div
                className="relative inline-flex p-1 rounded-2xl bg-black/60 border border-red-900/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]"
                whileHover={{ borderColor: 'rgba(220,38,38,0.5)' }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="absolute -inset-[2px] rounded-2xl opacity-30 pointer-events-none"
                  animate={{
                    background: [
                      'linear-gradient(45deg, rgba(220,38,38,0.3), transparent, rgba(220,38,38,0.1))',
                      'linear-gradient(45deg, rgba(220,38,38,0.1), rgba(220,38,38,0.3), transparent)',
                      'linear-gradient(45deg, transparent, rgba(220,38,38,0.1), rgba(220,38,38,0.3))',
                      'linear-gradient(45deg, rgba(220,38,38,0.3), transparent, rgba(220,38,38,0.1))',
                    ],
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' as const }}
                />
                {(['free', 'paid'] as const).map((tab) => (
                  <motion.button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    whileHover={{ scale: activeTab !== tab ? 1.05 : 1 }}
                    whileTap={{ scale: 0.95 }}
                    className={`relative px-8 py-3 rounded-xl text-sm font-semibold transition-colors z-10 ${
                      activeTab === tab
                        ? 'text-white'
                        : 'text-red-300/50 hover:text-red-300/80'
                    }`}
                  >
                    {activeTab === tab && (
                      <motion.div
                        layoutId="pricingTab"
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-red-700 to-red-800 shadow-lg shadow-red-900/40 border border-red-600/30"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      >
                        <motion.div
                          className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-white/8 to-transparent"
                          animate={{ x: ['-100%', '100%'] }}
                          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' as const }}
                        />
                      </motion.div>
                    )}
                    <span className="relative z-10 flex items-center gap-2">
                      {tab === 'free' ? (
                        <motion.div
                          animate={{ rotate: [0, 360] }}
                          transition={{ duration: 20, repeat: Infinity, ease: 'linear' as const }}
                        >
                          <Star className="w-4 h-4" />
                        </motion.div>
                      ) : (
                        <Crown className="w-4 h-4" />
                      )}
                      {tab === 'free' ? 'Free' : 'Eternal'}
                    </span>
                  </motion.button>
                ))}
              </motion.div>
            </div>
          </FadeIn>

          {/* ===== PLAN CARD WITH 3D TILT ===== */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              variants={{
                hidden: { opacity: 0, y: 30, scale: 0.95 },
                visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] } },
                exit: { opacity: 0, y: -20, scale: 0.95, transition: { duration: 0.3 } },
              }}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="group"
            >
              <TiltCard>
                <div className={`relative rounded-3xl border ${
                  activeTab === 'paid'
                    ? 'border-red-700/40 bg-gradient-to-br from-red-950/30 via-black/60 to-red-950/20 shadow-[0_0_60px_rgba(220,38,38,0.08)]'
                    : 'border-red-900/30 bg-black/40'
                } backdrop-blur-xl overflow-hidden`}>
                  {/* Animated rotating border glow */}
                  <motion.div
                    className="absolute -inset-[1px] rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background: `conic-gradient(from var(--angle, 0deg), rgba(220,38,38,0.3), transparent 30%, transparent 70%, rgba(220,38,38,0.3))`,
                    }}
                    animate={{ '--angle': ['0deg', '360deg'] } as any}
                    transition={{ duration: 3, repeat: Infinity, ease: 'linear' as const }}
                  />

                  {/* Top pulsing line */}
                  <motion.div
                    className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${
                      activeTab === 'paid'
                        ? 'from-red-600/60 via-red-400/40 to-red-600/60'
                        : 'from-red-800/40 via-red-600/20 to-red-800/40'
                    }`}
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />

                  {/* Popular badge with sparkle burst */}
                  {activeTab === 'paid' && (
                    <motion.div
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="absolute top-5 right-5 z-20"
                    >
                      <motion.span
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-red-700/80 to-red-800/80 border border-red-500/40 text-xs font-bold text-red-200 shadow-lg shadow-red-900/30 relative overflow-hidden"
                        whileHover={{ scale: 1.05 }}
                      >
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                          animate={{ x: ['-100%', '100%'] }}
                          transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' as const }}
                        />
                        <motion.span
                          animate={badgeSparkle ? { rotate: 0, scale: [1, 1.3, 1] } : {}}
                          transition={{ duration: 0.3 }}
                        >
                          <Sparkles className="w-3 h-3 relative z-10" />
                        </motion.span>
                        <span className="relative z-10">MOST POWERFUL</span>
                      </motion.span>

                      {/* Sparkle particles around badge */}
                      {sparklePositions.map((s) => (
                        <motion.div
                          key={s.id}
                          className="absolute w-1 h-1 rounded-full bg-red-400"
                          style={{
                            top: '50%',
                            left: '50%',
                          }}
                          animate={{
                            x: [0, Math.cos((s.angle * Math.PI) / 180) * s.distance],
                            y: [0, Math.sin((s.angle * Math.PI) / 180) * s.distance],
                            opacity: [0, 1, 0],
                            scale: [0, 1, 0],
                          }}
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            delay: s.id * 0.15,
                            ease: 'easeOut' as const,
                          }}
                        />
                      ))}
                    </motion.div>
                  )}

                  <div className="p-8 lg:p-10">
                    {/* Plan header */}
                    <div className="flex items-start justify-between mb-8">
                      <div>
                        <div className="flex items-center gap-3 mb-3">
                          <motion.div
                            className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                              activeTab === 'paid'
                                ? 'bg-gradient-to-br from-red-700/50 to-red-900/50 border border-red-600/30'
                                : 'bg-gradient-to-br from-red-900/40 to-black/40 border border-red-800/20'
                            }`}
                            whileHover={{ scale: 1.1, rotate: 10 }}
                          >
                            {activeTab === 'free' ? (
                              <motion.div
                                animate={{ rotate: [0, 360] }}
                                transition={{ duration: 20, repeat: Infinity, ease: 'linear' as const }}
                              >
                                <Star className="w-6 h-6 text-red-400" />
                              </motion.div>
                            ) : (
                              <motion.div
                                animate={{ y: [0, -2, 0] }}
                                transition={{ duration: 2, repeat: Infinity }}
                              >
                                <Crown className="w-6 h-6 text-red-300" />
                              </motion.div>
                            )}
                          </motion.div>
                          <div>
                            <h2 className="text-2xl font-black text-white">
                              {plans[activeTab].name}
                            </h2>
                            <p className="text-sm text-red-300/50">{plans[activeTab].description}</p>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-baseline gap-1">
                          <motion.span
            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl lg:text-5xl font-black text-white tabular-nums"
                          >
                            <AnimatedNumber value={plans[activeTab].price} />
                          </motion.span>
                          <span className="text-sm text-red-300/50">{plans[activeTab].period}</span>
                        </div>
                      </div>
                    </div>

                    {/* CTA with pulse */}
                    <div className="relative mb-8">
                      {activeTab === 'paid' && (
                        <motion.div
                          className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-red-600/20 via-red-500/10 to-red-600/20 blur-xl"
                          animate={{ opacity: [0.3, 0.7, 0.3] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      )}
                      <Link
                        href={plans[activeTab].ctaLink}
                        className={`group relative w-full flex items-center justify-center gap-2 px-6 py-4 rounded-2xl font-bold text-base overflow-hidden transition-all duration-300 ${
                          activeTab === 'paid'
                            ? 'bg-gradient-to-r from-red-700 to-red-800 text-white shadow-lg shadow-red-900/40 hover:shadow-red-800/50 hover:from-red-600 hover:to-red-700'
                            : 'bg-gradient-to-r from-red-900/60 to-red-950/60 text-red-200 border border-red-800/30 hover:from-red-800/60 hover:to-red-900/60 hover:border-red-700/40'
                        }`}
                      >
                        <motion.span
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"
                        />
                        {activeTab === 'paid' && (
                          <motion.span
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/8 to-transparent"
                            animate={{ x: ['-100%', '200%'] }}
                            transition={{ duration: 2, repeat: Infinity, ease: 'linear' as const, repeatDelay: 1 }}
                          />
                        )}
                        <span className="relative z-10 flex items-center gap-2">
                          {plans[activeTab].cta}
                          <motion.div
                            animate={{ x: [0, 4, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          >
                            <ArrowRight className={`w-4 h-4 ${
                              activeTab === 'paid' ? 'text-red-200' : 'text-red-400'
                            }`} />
                          </motion.div>
                        </span>
                      </Link>
                    </div>

                    {/* Features grid */}
                    <motion.div
                      initial="hidden"
                      animate="visible"
                      className="grid grid-cols-1 md:grid-cols-2 gap-2"
                    >
                      {plans[activeTab].features.map((feature, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -15 }}
                          animate={{
                            opacity: 1,
                            x: 0,
                            transition: { delay: 0.3 + i * 0.04, duration: 0.3, ease: 'easeOut' as const },
                          }}
                          onMouseEnter={() => setHoveredFeature(i)}
                          onMouseLeave={() => setHoveredFeature(null)}
                          className={`relative flex items-center gap-3 px-4 py-3 rounded-xl cursor-default transition-all duration-200 ${
                            feature.included
                              ? 'text-red-200/80'
                              : 'text-red-400/30'
                          } ${hoveredFeature === i ? (feature.included ? 'bg-red-950/30 scale-[1.02]' : '') : ''}`}
                        >
                          {hoveredFeature === i && feature.included && (
                            <motion.div
                              layoutId="featureGlow"
                              className="absolute inset-0 rounded-xl bg-gradient-to-r from-red-700/10 to-transparent"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.2 }}
                            />
                          )}
                          <motion.div
                            className={`relative flex-shrink-0 w-6 h-6 rounded-lg flex items-center justify-center ${
                              feature.included
                                ? 'bg-red-700/30 text-red-400'
                                : 'bg-red-900/20 text-red-800/40'
                            }`}
                            animate={hoveredFeature === i && feature.included ? {
                              scale: [1, 1.15, 1],
                              backgroundColor: ['rgba(220,38,38,0.3)', 'rgba(220,38,38,0.5)', 'rgba(220,38,38,0.3)'],
                            } : {}}
                            transition={{ duration: 0.3 }}
                          >
                            {feature.included ? (
                              <Check className="w-3.5 h-3.5" />
                            ) : (
                              <X className="w-3.5 h-3.5" />
                            )}
                          </motion.div>
                          <span className="relative text-sm font-medium z-10">{feature.text}</span>
                          {hoveredFeature === i && feature.included && (
                            <motion.span
                              className="absolute right-3 text-[10px] text-red-400/60 font-semibold uppercase tracking-wider"
                              initial={{ opacity: 0, x: -5 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0 }}
                            >
                              Included
                            </motion.span>
                          )}
                        </motion.div>
                      ))}
                    </motion.div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          </AnimatePresence>

          {/* ===== STATS ROW ===== */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="mt-16 mb-16"
          >
            <div className="text-center mb-8">
              <motion.h2
                className="text-xl lg:text-2xl font-black text-white/80"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                The <span className="text-red-400">Crypt</span> by the Numbers
              </motion.h2>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                >
                  <StatCard {...stat} />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ===== COMPARISON TABLE ===== */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <div className="text-center mb-8">
              <motion.h2
                className="text-xl lg:text-2xl font-black text-white/80"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                Side by <span className="text-red-400">Side</span>
              </motion.h2>
            </div>

            <div className="rounded-2xl border border-red-900/30 bg-black/40 backdrop-blur-sm overflow-hidden">
              {/* Table header */}
              <div className="grid grid-cols-3 gap-px bg-red-900/20">
                <div className="p-4 bg-black/50" />
                <div className="p-4 bg-black/50 text-center">
                  <span className="text-sm font-bold text-red-400/70 flex items-center justify-center gap-1.5">
                    <Star className="w-3.5 h-3.5" /> Free
                  </span>
                </div>
                <div className="p-4 bg-gradient-to-r from-red-950/50 to-black/50 text-center">
                  <span className="text-sm font-bold text-red-300 flex items-center justify-center gap-1.5">
                    <Crown className="w-3.5 h-3.5" /> Eternal
                  </span>
                </div>
              </div>

              {/* Table rows */}
              {[
                { label: 'Goals & Tasks', free: '5 goals', paid: 'Unlimited' },
                { label: 'AI Coaching', free: '10 sessions/mo', paid: 'Unlimited' },
                { label: 'Groups', free: 'Public only', paid: 'Public + Private' },
                { label: 'Analytics', free: 'Basic', paid: 'Advanced AI' },
                { label: 'Custom Branding', free: <X className="w-3.5 h-3.5 inline" />, paid: <Check className="w-3.5 h-3.5 inline" /> },
                { label: 'Priority Support', free: <X className="w-3.5 h-3.5 inline" />, paid: <Check className="w-3.5 h-3.5 inline" /> },
                { label: 'AI Memory', free: <X className="w-3.5 h-3.5 inline" />, paid: <Check className="w-3.5 h-3.5 inline" /> },
              ].map((row, i) => (
                <motion.div
                  key={row.label}
                  className="grid grid-cols-3 gap-px bg-red-900/10"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ backgroundColor: 'rgba(220,38,38,0.03)' }}
                >
                  <div className="p-4 bg-black/30 flex items-center">
                    <span className="text-sm text-red-300/70 font-medium">{row.label}</span>
                  </div>
                  <div className="p-4 bg-black/30 flex items-center justify-center">
                    <span className="text-sm text-red-400/50">{row.free}</span>
                  </div>
                  <div className="p-4 bg-gradient-to-r from-red-950/20 to-black/30 flex items-center justify-center">
                    <motion.span
                      className="text-sm text-red-200/80 font-medium"
                      whileHover={{ scale: 1.05, color: 'rgba(248,113,113,1)' }}
                    >
                      {row.paid}
                    </motion.span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ===== FAQ ===== */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <div className="text-center mb-8">
              <motion.h2
                className="text-xl lg:text-2xl font-black text-white/80"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                Ancient <span className="text-red-400">Wisdom</span>
              </motion.h2>
            </div>

            <div className="space-y-3 max-w-2xl mx-auto">
              {faqs.map((faq, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="rounded-2xl border border-red-900/30 bg-gradient-to-r from-black/50 to-red-950/20 backdrop-blur-sm overflow-hidden"
                >
                  <motion.button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left"
                    whileHover={{ backgroundColor: 'rgba(220,38,38,0.03)' }}
                  >
                    <span className="text-sm font-semibold text-red-200/80 pr-4">{faq.q}</span>
                    <motion.div
                      animate={{ rotate: openFaq === i ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex-shrink-0"
                    >
                      <ChevronDown className="w-4 h-4 text-red-400/60" />
                    </motion.div>
                  </motion.button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' as const }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-0">
                          <div className="w-full h-px bg-gradient-to-r from-red-700/30 via-red-500/20 to-transparent mb-4" />
                          <p className="text-sm text-red-300/60 leading-relaxed">{faq.a}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ===== BOTTOM CTA ===== */}
          <FadeIn delay={0.3}>
            <motion.div
              className="text-center"
              animate={{ opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <p className="text-red-300/40 text-sm flex items-center justify-center gap-2">
                <Droplets className="w-3.5 h-3.5" />
                All plans include a 14-day blood oath — no questions asked.
                <Droplets className="w-3.5 h-3.5" />
              </p>
            </motion.div>
          </FadeIn>
        </div>
      </AnimatedPage>
    </div>
  );
}
