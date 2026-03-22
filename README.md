# DopamineDetox

**"See the manipulation. Choose clarity."**

DopamineDetox uses AI to expose the manipulation techniques hidden in your social media feed and shows you what your content looks like without the tricks.

Built for the [Pioneering Minds AI: Grayscale Hackathon 2026](https://luma.com/h6g357th) — **Attention Track**.

## The Problem

Social media apps weaponize dopamine through slot-machine mechanics — variable reward schedules, like counts, follower notifications, FOMO triggers, outrage bait — to create addiction loops. These manipulation techniques are invisible by design.

## The Solution

DopamineDetox makes the invisible visible:

- **Feed Analyzer** — AI scans a social media feed and classifies every manipulation technique (FOMO, Social Proof, Outrage Bait, Vanity Metrics, Urgency, Emotional Manipulation, Engagement Bait, Fear Appeal)
- **Split-Screen View** — Side-by-side comparison of your manipulated feed vs. a "detoxed" version stripped of psychological tricks
- **Dopamine Hijack Score** — Each post gets a 0–100 score showing how aggressively it exploits your reward system
- **Toxicity Dashboard** — Aggregate stats with technique breakdown bars showing manipulation patterns across your feed
- **Paste Your Own** — Paste any real tweet, caption, or post for instant AI analysis

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 + Framer Motion |
| AI Engine | Google Gemini (via Vercel AI SDK) |
| Icons | Lucide React |
| Deployment | Vercel |

## Getting Started

### Prerequisites

- Node.js 20+
- A free Google AI API key from [aistudio.google.com/apikey](https://aistudio.google.com/apikey)

### Setup

```bash
git clone https://github.com/panforrest/DopamineDetox.git
cd DopamineDetox
npm install
```

Create a `.env` file:

```
GOOGLE_GENERATIVE_AI_API_KEY=your_api_key_here
```

Run the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page — explains the concept with animated visuals |
| `/analyze` | Feed Analyzer — split-screen demo with mock social media posts |
| `/paste` | Paste Your Own — analyze any real social media content |

## How It Works

1. A simulated social media feed is displayed with realistic manipulative posts
2. AI (Google Gemini) analyzes each post and identifies manipulation techniques
3. Each technique gets a confidence score and specific explanation
4. Posts are rewritten neutrally, stripped of all manipulation
5. A side-by-side comparison reveals the difference
6. Aggregate dashboard shows overall feed toxicity

## Hackathon Details

- **Event**: Pioneering Minds AI: Grayscale Hackathon 2026
- **Track**: Attention
- **Date**: March 22, 2026
- **Location**: Fordham Gabelli School of Business, NYC

## Live Demo

**[dopamine-detox-one.vercel.app](https://dopamine-detox-one.vercel.app)**

## Team

- **Forrest Pan** — [@panforrest](https://github.com/panforrest) | [LinkedIn](https://www.linkedin.com/in/forrest-pan-153733232/)
- **Frank Yu**
- **Jin Thakur**
