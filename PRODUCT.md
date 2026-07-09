# Product

## Register

product

## Platform

web

## Users

Two overlapping audiences, unified by social accountability:

- **Individuals** using AI coaching, streaks, and XP to stay consistent on personal goals (fitness, learning, habits, work).
- **Groups / cohorts / teams** who compete and grow together via accountability groups and leaderboards.

Context: users are on web + responsive mobile web (Capacitor-wrapped), often checking in daily, mid-task, on the go. The primary job is "keep my momentum going" — log progress, get a nudge, feel the win.

## Product Purpose

comeback.ai is an AI-powered social productivity platform. It combines goal/task tracking, an AI coach, real-time chat, and gamified social accountability (streaks, XP, leaderboards) so people actually follow through on what they set out to do. Success looks like daily active streaks, completed goals, and groups that pull each other forward.

## Brand Personality

Confident, Lively, Trustworthy.

The interface should feel energized and motivating (neon, motion, rewards) without ever tipping into "toy-like" or unserious. Streaks and XP are a confidence signal, not a gimmick.

## Anti-references

- **Toy-like / childish** UIs — gamification must read as motivating, not cartoonish.
- Generic, lifeless corporate SaaS dashboards (no energy, no identity).
- Over-cluttered or confusing gamification (chaos kills trust).

## Design Principles

1. **Make progress visible and worth celebrating.** Streaks, XP, and completions are front-and-center; a win should feel earned.
2. **Social accountability is the engine.** Groups, leaderboards, and presence are first-class, not buried settings.
3. **Energy without chaos.** High-energy motion and neon are deliberate accents, used to direct attention — never decoration that competes with the task.
4. **Confidence through clarity.** Layout, hierarchy, and copy stay legible and credible; the spectacle supports the goal, not the other way around.
5. **Meet users where they are.** One cohesive system serves both solo focus and group competition; mobile and desktop share the same calm, on-brand logic.

## Accessibility & Inclusion

- **Keyboard navigation + visible focus rings** are a priority: every interactive element (nav, tasks, chat, coach) must be reachable and show a clear focus state. The neon aesthetic must not hide focus.
- Maintain WCAG AA contrast for body and muted text against the dark surfaces (audit the `--color-text-muted` / tinted-near-white traps).
- Respect `prefers-reduced-motion`: heavy float/glow/grid animations must have a calm crossfade or static fallback so the UI stays usable for motion-sensitive users.
