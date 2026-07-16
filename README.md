# FIFA 2026 GenAI Stadium Assistant

A premium, GenAI-enabled stadium operations and fan engagement web application designed for the FIFA World Cup 2026. This application provides real-time, multilingual assistance for fans and operational intelligence for stadium staff, featuring a state-of-the-art dark mode UI built with React and Tailwind CSS.

## Features

- **Fan Assistant Mode**: 
  - AI-powered chat interface acting as a personal concierge.
  - Multilingual support for navigating the stadium, finding food, and getting transport info.
  - Premium dark UI with responsive chat bubbles and quick-action cards.
  
- **Staff Operations Dashboard**:
  - Real-time KPI tracking for attendance, crowd flow, and sustainability.
  - Live interactive stadium heatmap showing traffic density.
  - GenAI-driven insights analyzing current stadium data to alert staff of potential bottlenecks or issues.
  
## Tech Stack

- **Frontend**: React, Vite
- **Styling**: Tailwind CSS v4 (Premium Dark Mode)
- **Icons**: Lucide React
- **AI Integration**: Google Gemini AI (`@google/genai`)

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Google Gemini API Key

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Siddharthshetty02/Stadium_management.git
   cd Stadium_management
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Variables:
   Create a `.env` file in the root directory and add your API key:
   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

### Building for Production

To build the application for production, run:
```bash
npm run build
```

This will generate a `dist` directory with optimized, minified assets.

## Architecture

- `src/pages/FanAssistant.jsx`: The fan-facing AI concierge UI.
- `src/pages/StaffDashboard.jsx`: The operations control center.
- `src/services/gemini.js`: Integration layer for the Gemini API, handling both Fan and Staff prompt generation.
- `src/index.css`: Tailwind v4 configuration and custom CSS properties.

## Design Aesthetic
The application uses a sophisticated dark theme (`#0d0d12` background, `#222228` elevated cards) with vibrant accents (Purple `#5c4dff`, Coral `#ff4d6d`), strictly adhering to modern premium SaaS design standards.
