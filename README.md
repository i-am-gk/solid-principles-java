# SOLID Principles — Interactive Java OOP Guide

An interactive educational website explaining the five **SOLID Principles of Object-Oriented Programming** with beginner-friendly explanations, real-world analogies, interactive concept visualizers, and syntax-highlighted Java examples.

**Live Website:** [https://solidprinciples.vercel.app](https://solidprinciples.vercel.app)

---

## Overview

Object-Oriented Programming becomes difficult to maintain when classes take on too many responsibilities, tightly couple to concrete implementations, or break inheritance expectations. This interactive teaching resource introduces the five SOLID design principles cleanly and concisely for Java OOP learners.

## The Five SOLID Principles

| Letter | Principle | Core Idea |
| :---: | :--- | :--- |
| **S** | **Single Responsibility Principle** | One class, one responsibility — keep each class focused on a single job or reason to change. |
| **O** | **Open/Closed Principle** | Extend without modifying existing code — add new functionality through interfaces and extensions. |
| **L** | **Liskov Substitution Principle** | Child classes should be substitutable — subclasses must honor the behavior promised by their parent class. |
| **I** | **Interface Segregation Principle** | Small, focused interfaces — avoid forcing classes to implement methods they do not need. |
| **D** | **Dependency Inversion Principle** | Depend on abstractions — high-level and low-level modules should both depend on interfaces. |

---

## Features

- **Animated Hero & Interactive Acronym Tiles**: Interactive `S`, `O`, `L`, `I`, `D` tiles with live previews and smooth scrolling.
- **Color-Coded Principle Cards**: Distinct visual identity for each principle in the overview and deep-dive sections.
- **Dedicated Teaching Sections**: Each principle presents its definition, simple explanation, real-world analogy, Java example, and key takeaway.
- **Java Syntax Highlighting & Output Preview**: Line-numbered IDE-style Java code blocks with copy-to-clipboard and interactive sample execution output.
- **Interactive Concept Visualizers**: Hands-on widgets illustrating class separation (`S`), interface extension (`O`), safe substitution (`L`), capability segregation (`I`), and dependency injection (`D`).
- **Light & Dark Theme Support**: Instant theme toggle suitable for both classroom projection and personal study.
- **Responsive Design**: Clean layout across desktop, tablet, and mobile viewports.

---

## Technologies Used

- **React 19** — Component-based UI architecture
- **Vite 6** — Fast development server and production bundler
- **Tailwind CSS v4** — Utility-first styling and responsive design
- **Framer Motion** — Smooth scroll-reveal animations and interactive transitions
- **Lucide React** — Crisp UI iconography

---

## Local Development

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation & Running Locally

```bash
# 1. Clone the repository
git clone https://github.com/i-am-gk/solid-principles-java.git
cd solid-principles-java

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open the local URL displayed in your terminal (by default `http://localhost:5173`).

---

## Build & Deployment

### Production Build

```bash
npm run build
```

This generates the optimized static bundle inside the `dist/` directory. You can preview the production bundle locally with:

```bash
npm run preview
```

### Deploying to Vercel

1. Push the repository to GitHub.
2. Import the repository into [Vercel](https://vercel.com).
3. Configure the build settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Deploy to publish live.

---

**Made by Ghani Khan**  
*For BCS 2A, BCS 2B & BCS 2C*
