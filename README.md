<div align="center">
  <img src="assets/images/logo.png" alt="MovieApp Logo" width="120" height="120" />

  <h1>MovieApp</h1>

  <p>A React Native (Expo) movie browsing app with search, saved items, and detailed views.</p>

  <div>
    <img src="https://img.shields.io/badge/React%20Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React Native" />
    <img src="https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white" alt="Expo" />
    <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/NativeWind-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="NativeWind" />
  </div>
</div>

## Table of Contents

1. [Overview](#overview)
2. [Features](#features)
3. [Tech Stack](#tech-stack)
4. [Project Structure](#project-structure)
5. [Getting Started](#getting-started)
6. [Scripts](#scripts)
7. [Configuration](#configuration)
8. [Contributing](#contributing)
9. [License](#license)

## Overview

MovieApp is a clean, tab-based movie browsing experience built with Expo Router. It focuses on fast navigation, reusable UI components, and a modern mobile layout.

## Features

- Home, Search, Saved, and Profile tabs.
- Detailed movie screen per item.
- Reusable cards and search components.
- Styled with NativeWind for consistent UI.

## Tech Stack

- React Native
- Expo + Expo Router
- TypeScript
- NativeWind (Tailwind CSS for React Native)
- React Navigation

## Project Structure

- `app/` - Expo Router screens and layouts.
- `components/` - Reusable UI components.
- `constants/` - Static asset mappings for icons and images.
- `assets/` - Images, icons, and fonts.
- `interfaces/` - TypeScript type definitions.

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- Expo CLI (`npm i -g expo-cli`)

### Install

```bash
npm install
```

### Run

```bash
npm run start
```

### Running on Devices

- iOS Simulator: press `i` in the Metro terminal.
- Android Emulator: press `a` in the Metro terminal.
- Physical device: scan the QR code in Expo Go.

## Scripts

- `npm run start` - Start Expo dev server.
- `npm run android` - Open on Android emulator.
- `npm run ios` - Open on iOS simulator.
- `npm run web` - Open in the browser.
- `npm run lint` - Run linting.

## Configuration

No environment variables are required by default. If you add API keys, store them in a local `.env` file and avoid committing it.

## Contributing

1. Fork the repo.
2. Create a feature branch.
3. Commit your changes.
4. Open a pull request.

## License

MIT
