# 🎮 Rock Paper Scissors Game

A modern, interactive Rock Paper Scissors game built with React, TypeScript, and TailwindCSS. Features smooth animations, two game modes (Classic and Bonus), score tracking, and a beautiful UI.

![React](https://img.shields.io/badge/React-19.0.0-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5.4-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-6.0.3-646CFF?logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4.17-38B2AC?logo=tailwind-css)

## 🎮 Live Demo

<a href="https://zaforabdullah.github.io/Rock-Paper-Scissors/" style="color: #0066cc; font-weight: bold;">Try the game live →</a>

## ✨ Features

- 🎯 **Two Game Modes**
  - **Classic Mode**: Traditional Rock, Paper, Scissors
  - **Bonus Mode**: Extended version with Rock, Paper, Scissors, Lizard, Spock

- 🎨 **Modern UI/UX**
  - Beautiful gradient backgrounds
  - Smooth animations powered by Framer Motion
  - Responsive design for all screen sizes
  - Interactive choice buttons with hover effects

- 📊 **Score Tracking**
  - Persistent score using localStorage
  - Score resets when switching game modes

- 🎭 **Game Features**
  - Rules modal for both game modes
  - Animated game results
  - Play again functionality
  - Visual feedback for wins, losses, and draws

- 🧪 **Quality Assurance**
  - Comprehensive unit tests with Vitest
  - End-to-end tests with Cypress
  - TypeScript for type safety
  - ESLint and Prettier for code quality

## 📸 Screenshots

### Game Flow

#### Step 1: Game Board

![Step 1 - Game Board](assets/original/desktop-step-1.jpg)

#### Step 2: Choices Selected

![Step 2 - Choices Selected](assets/original/desktop-step-2.jpg)

#### Step 3: Result Animation

![Step 3 - Result Animation](assets/original/desktop-step-3.jpg)

#### Step 4: Win Result

![Step 4 - Win Result](assets/original/desktop-step-4-win.jpg)

#### Step 4: Lose Result

![Step 4 - Lose Result](assets/original/desktop-step-4-lose.jpg)

### Rules Modal

![Rules Modal](assets/original/desktop-rules-modal.jpg)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Git

### Installation

1. Clone the repository:

```bash
git clone https://github.com/ZaforAbdullah/rock-paper-scissors.git
cd rock-paper-scissors
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 📜 Available Scripts

### Development

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Testing

- `npm run test` - Run tests in watch mode
- `npm run test:unit` - Run unit tests once
- `npm run test:coverage` - Run tests with coverage report
- `npm run test:ui` - Open Vitest UI
- `npm run e2e` - Run Cypress E2E tests
- `npm run e2e:open` - Open Cypress test runner

### Code Quality

- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run type-check` - Run TypeScript type checking

## 🏗️ Tech Stack

### Core

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server

### Styling

- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Animation library

### UI Components

- **Radix UI** - Component primitives
- **Lucide React** - Icon library

### Testing

- **Vitest** - Unit testing framework
- **Cypress** - E2E testing framework
- **Testing Library** - React component testing utilities

### Code Quality

- **ESLint** - Linting
- **Prettier** - Code formatting
- **TypeScript ESLint** - TypeScript-specific linting

## 📁 Project Structure

```
react/
├── src/
│   ├── components/
│   │   ├── game/          # Game-specific components
│   │   └── ui/            # Reusable UI components
│   ├── hooks/             # Custom React hooks
│   ├── lib/               # Utility functions and game logic
│   ├── types/             # TypeScript type definitions
│   ├── icon/              # SVG icons and assets
│   └── App.tsx            # Main application component
├── assets/
│   └── original/          # Design reference images
├── cypress/               # E2E tests
└── dist/                  # Production build output
```

## 🎯 Game Rules

### Classic Mode

- Rock beats Scissors
- Paper beats Rock
- Scissors beat Paper

### Bonus Mode (Rock Paper Scissors Lizard Spock)

- Rock beats Scissors and Lizard
- Paper beats Rock and Spock
- Scissors beat Paper and Lizard
- Lizard beats Spock and Paper
- Spock beats Scissors and Rock

## 🐳 Docker Support

The project includes Docker configuration for easy deployment:

```bash
# Build and run with Docker Compose
docker-compose up

# Or build and run with Docker
docker build -t rock-paper-scissors .
docker run -p 4173:4173 rock-paper-scissors
```

## 🧪 Testing

The project has comprehensive test coverage:

- **Unit Tests**: Component and utility function tests
- **E2E Tests**: Full game flow testing with Cypress

Run all tests:

```bash
npm run test:unit
npm run e2e
```

## 📝 License

This project is open source and available under the MIT License.

## 👤 Author

**Zafor Abdullah**

- GitHub: [@ZaforAbdullah](https://github.com/ZaforAbdullah)

---

Made with ❤️ using React, TypeScript, and TailwindCSS
