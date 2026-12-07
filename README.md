# E-commerce Gamification Growth Experiment

An interactive web prototype exploring how reward mechanics can influence engagement in an e-commerce campaign. The project demonstrates product thinking, growth marketing, A/B test design, and AI-assisted rapid prototyping with Codex.

## Project Overview

The prototype models a daily check-in campaign that rewards users with shopping coupons. It is built around one business question:

> Can randomised rewards improve user engagement and coupon redemption compared with fixed rewards?

The experience provides two campaign variants so that their user journeys and intended measurement approach can be compared.

## Key Features

- Daily check-in flow that unlocks a reward
- Interactive card-flipping experience for randomised coupons
- Direct coupon distribution for the fixed-reward variant
- Strategy switch for comparing both campaign experiences
- Simulated analytics dashboard showing participation, completion, and coupon redemption
- Responsive layout for desktop and mobile screens

## A/B Testing Design

**Variant A — Randomised rewards:** After checking in, users select a card and receive either a 10% off coupon, a 5% off coupon, or a free-shipping coupon.

**Variant B — Fixed rewards:** After checking in, users receive a 10% off coupon directly without the card-flipping step.

The hypothesis is that the anticipation and interaction created by a random reward may increase campaign participation and task completion. The fixed-reward journey acts as a simpler comparison experience. A real experiment would require random assignment, comparable audience groups, sufficient sample size, and production event tracking.

## Key Performance Metrics

- **Participation:** The number of users who begin the campaign or complete a check-in.
- **Task completion rate:** The percentage of participating users who complete the reward journey.
- **Coupon redemption rate:** The percentage of coupon recipients who use their coupon in a purchase.

## Screenshots & Live Demo

<!-- Add screenshots after uploading them to the repository. -->

_Screenshots: To be added._

_Live demo: Not currently deployed._

## Tech Stack

- React 19
- TypeScript
- Vinext
- Vite
- Tailwind CSS 4 and custom CSS
- Cloudflare Vite plugin

## AI-Assisted Development

Codex was used as a development partner through a vibe-coding workflow. The product concept, campaign logic, experiment variants, and measurement approach were described in natural language, then translated into a functional prototype. The output was reviewed and iterated—for example, Variant B was changed from an unnecessary card-selection flow to direct coupon delivery so that it represented a clearer control experience.

## Limitations & Future Improvements

- Dashboard values are simulated and are included only to demonstrate a possible reporting view.
- No real users have participated, and no actual A/B test has been conducted.
- Different coupon values may affect user behaviour independently of the reward mechanic, creating a potential confounding variable.
- A future version could add event tracking, persistent campaign data, random user assignment, funnel analysis, and statistical significance testing.
- Reward values should be normalised before a real experiment so that the comparison isolates the effect of gamification more effectively.

## Getting Started

### Prerequisites

- Node.js 22.13.0 or later
- npm

### Run locally

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal, typically [http://localhost:3000](http://localhost:3000).

To create a production build:

```bash
npm run build
```
