'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Target, Bot, Users, Trophy, Sparkles, ArrowRight, Crown } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/animations/MotionComponents';

const features = [
  { icon: Target, label: 'Goals & Tasks', desc: 'Set ambitious goals, track daily tasks, earn XP' },
  { icon: Bot, label: 'AI Coach', desc: 'Personalized coaching, insights, and task generation' },
  { icon: Users, label: 'Accountability Groups', desc: 'Compete and grow with your peers' },
  { icon: Trophy, label: 'Leaderboards', desc: 'Climb the ranks with streaks and XP' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-dark-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent-500/5 rounded-full blur-3xl animate-float-slow" />

      <div className="relative z-10">
        <header className="flex items-center justify-between px-6 py-5 max-w-6xl mx-auto">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <Target className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold gradient-text">comeback.AI</span>
          </Link>
          <nav className="flex items-center gap-4">
            <Link href="/pricing" className="text-dark-300 hover:text-dark-100 transition-colors text-sm font-medium">
              Pricing
            </Link>
            <Link
              href="/auth/login"
              className="px-4 py-2 text-sm font-medium text-dark-100 bg-dark-700/50 hover:bg-dark-700 border border-dark-600 rounded-xl transition-all"
            >
              Sign In
            </Link>
            <Link
              href="/auth/register"
              className="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-primary-600 to-primary-500 rounded-xl hover:from-primary-500 hover:to-primary-400 transition-all shadow-lg shadow-primary-500/20"
            >
              Get Started
            </Link>
          </nav>
        </header>

        <main className="max-w-6xl mx-auto px-6 pt-16 lg:pt-24 pb-24">
          <FadeIn>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.15, type: 'spring', stiffness: 200 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-300 text-xs font-medium mb-6"
              >
                <Sparkles className="w-3 h-3" />
                AI-Powered Social Productivity
              </motion.div>

              <h1 className="text-4xl lg:text-6xl font-black tracking-tight mb-4">
                Your{' '}
                <span className="gradient-text">comeback</span>
                {' '}starts now
              </h1>
              <p className="text-dark-400 text-lg max-w-xl mx-auto mb-8">
                Set goals, crush tasks, and level up with AI coaching and social accountability.
              </p>

              <div className="flex items-center justify-center gap-3">
                <Link
                  href="/auth/register"
                  className="btn-primary inline-flex items-center gap-2"
                >
                  Start Free <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/pricing"
                  className="btn-secondary inline-flex items-center gap-2"
                >
                  <Crown className="w-4 h-4" /> View Plans
                </Link>
              </div>
            </div>
          </FadeIn>

          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 max-w-4xl mx-auto">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <StaggerItem key={f.label}>
                  <div className="glass-card-hover p-6 text-center">
                    <div className="w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-6 h-6 text-primary-400" />
                    </div>
                    <h3 className="font-semibold mb-1">{f.label}</h3>
                    <p className="text-sm text-dark-400">{f.desc}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </main>
      </div>
    </div>
  );
}
