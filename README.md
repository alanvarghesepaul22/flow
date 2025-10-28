# Flow - Advanced Interval Workout Timer & Fitness Tracker

[![Flow Workout App](https://img.shields.io/badge/Flow-Workout%20Timer-blue)](https://www.flow.theavp.in)
[![PWA](https://img.shields.io/badge/PWA-Installable-green)](https://www.flow.theavp.in)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue)](https://www.typescriptlang.org/)

**Flow** is a professional, modern interval workout timer and fitness tracking app designed for athletes, fitness enthusiasts, and gym-goers. Create custom HIIT, Tabata, and circuit training routines with precision timing, drag-and-drop exercise management, and comprehensive progress tracking.

🌐 **Live App**: [www.flow.theavp.in](https://www.flow.theavp.in)

## ✨ Key Features

### 🏃‍♂️ **Advanced Workout Management**
- **Drag & Drop Exercise Builder**: Reorder exercises with intuitive touch/mouse gestures
- **Custom Interval Timers**: Set precise work/rest durations for each exercise
- **Multiple Sets Support**: Configure set counts for comprehensive routines
- **Real-time Progress Tracking**: Visual progress bars and time remaining displays

### 🎯 **Professional Training Modes**
- **HIIT Training**: High-Intensity Interval Training with customizable intervals
- **Tabata Protocol**: 20-second work / 10-second rest cycles
- **Circuit Training**: Seamless transitions between exercises
- **Custom Routines**: Build personalized workout flows

### 📊 **Comprehensive Analytics**
- **Session History**: Automatic logging of all completed workouts
- **Performance Metrics**: Track duration, exercises completed, and progress
- **Achievement Tracking**: Monitor fitness goals and milestones
- **Data Persistence**: Local storage ensures your data is always available

### 📱 **PWA Experience**
- **Installable App**: Add to home screen on mobile devices
- **Offline Functionality**: Works without internet connection
- **Native App Feel**: Smooth animations and responsive design
- **Cross-Platform**: Optimized for iOS, Android, and desktop

### 🎨 **Modern UI/UX**
- **Dark Theme**: Easy on the eyes with professional aesthetics
- **Accessibility First**: WCAG compliant with screen reader support
- **Touch Optimized**: Large touch targets for mobile users
- **Responsive Design**: Perfect experience on all screen sizes

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/alanvarghesepaul22/flow.git
   cd flow
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

### Build for Production

```bash
npm run build
npm start
```

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI)
- **State Management**: Zustand
- **Drag & Drop**: @dnd-kit
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Data Persistence**: LocalStorage

## 📁 Project Structure

```
flow-workout-timer/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Main routines page
│   ├── history/           # Workout history page
│   └── workout/           # Active workout session
├── components/            # Reusable UI components
│   ├── ui/               # shadcn/ui components
│   ├── ExerciseCard.tsx  # Individual exercise display
│   ├── ExerciseList.tsx  # Exercise management with drag-drop
│   ├── PageHeader.tsx    # Consistent page headers
│   └── EmptyState.tsx    # Empty state components
├── lib/                  # Utility functions
│   ├── formatters.ts     # Date/time formatting
│   └── utils.ts          # General utilities
├── stores/               # Zustand state management
│   ├── useExercisesStore.ts
│   ├── useWorkoutStore.ts
│   └── useHistoryStore.ts
├── types/                # TypeScript definitions
└── public/               # Static assets
    ├── manifest.json     # PWA manifest
    └── icon.svg          # App icons
```

## 🎯 Usage Guide

### Creating Your First Routine

1. **Add Exercises**: Click "Add Exercise" to create workout movements
2. **Set Timers**: Configure work/rest durations and set counts
3. **Reorder**: Drag exercises to customize your flow
4. **Start Flow**: Begin your interval training session

### During Workout

- **Audio Cues**: Automatic sound notifications for phase changes
- **Visual Feedback**: Clear countdown timers and progress indicators
- **Pause/Resume**: Control your workout pacing
- **End Early**: Exit anytime with progress saving

### Tracking Progress

- **Automatic Logging**: All sessions saved to history
- **Performance Metrics**: Duration and exercise completion tracking
- **Trend Analysis**: Monitor improvement over time

## 🔍 SEO & Performance

- **Meta Tags**: Comprehensive Open Graph and Twitter Card support
- **Structured Data**: Fitness app schema markup
- **Performance**: Optimized bundle size and loading times
- **Accessibility**: WCAG 2.1 AA compliant
- **Mobile-First**: Responsive design with touch optimization

## 🤝 Contributing

We welcome contributions! Please see our contributing guidelines:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons by [Lucide](https://lucide.dev/)
- Drag & drop powered by [@dnd-kit](https://dndkit.com/)

---

**Flow** - Where Fitness Meets Technology. Transform your workouts with precision timing and intelligent tracking.

🌐 [www.flow.theavp.in](https://www.flow.theavp.in)
