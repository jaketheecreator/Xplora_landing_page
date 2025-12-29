# XPLORA Landing Page

A high-performance, dark-themed landing page for the XPLORA app, built with Next.js and Tailwind CSS.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- Yarn (recommended) or npm

### Installation

1.  **Install dependencies:**
    ```bash
    yarn install
    # or
    npm install
    ```

2.  **Run the development server:**
    ```bash
    yarn dev
    # or
    npm run dev
    ```

3.  **Open the project:**
    Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🛠️ Tech Stack

-   **Framework:** [Next.js 14](https://nextjs.org/)
-   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
-   **Icons:** [Lucide React](https://lucide.dev/)
-   **Animation:** [Framer Motion](https://www.framer.com/motion/)

## 📂 Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles & Tailwind directives
│   ├── layout.js        # Root layout
│   └── page.js          # Main landing page assembly
├── components/
│   ├── ui/              # Reusable UI components
│   ├── Hero.jsx         # Hero section
│   ├── Features.jsx     # Features grid
│   ├── InterfaceDeepDive.jsx # Detailed feature breakdown
│   ├── TransparencySection.jsx # Trust & Transparency section
│   ├── FAQ.jsx          # Accordion FAQ
│   └── FinalCTA.jsx     # App store download links
```

## 🎨 Design System

-   **Background:** Rich Black (`#0a0a0a`)
-   **Accent:** Metallic Gold (`#D4AF37`)
-   **Typography:** Inter (via Next/Font)
