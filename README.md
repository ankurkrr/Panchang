# Panchang Calendar

## Description
Panchang Calendar is an Indian calendar tool that displays Hindu calendar information for any selected date, including Tithi (lunar day), Nakshatra (star constellation), and major festivals. The app is built as a modern, responsive single-page application (SPA).

## Features
- Select any date to view Panchang details
- Shows Tithi, Nakshatra, and Festivals for the selected date
- Clean, modular, and commented codebase
- Modern UI with TailwindCSS and Radix UI components

## Tech Stack
- **Frontend:** React 18, TypeScript, Vite
- **Styling:** TailwindCSS 3, Radix UI, Lucide React icons
- **State Management:** React hooks
- **Testing:** Vitest
- **Build Tool:** Vite
- **Package Manager:** npm

## Folder Structure
```
client/         # Frontend source code
  components/   # UI components (DatePicker, ResultCard, etc.)
  pages/        # Main pages (Index.tsx)
  hooks/        # Custom React hooks
  lib/          # Utility functions
public/         # Static assets
server/         # Express backend (if needed)
shared/         # Shared types and API contracts
```

## How to Run
1. **Install dependencies:**
   ```cmd
   npm install
   ```
2. **Start the development server:**
   ```cmd
   npm run dev
   ```
   The app will be available at `http://localhost:8080`.
3. **Build for production:**
   ```cmd
   npm run build
   ```
4. **Run tests:**
   ```cmd
   npm test
   ```

## API Integration
Currently, the app uses mock data for Panchang details. To fully meet assignment requirements, you can integrate a free Panchang or Calendarific API in `client/pages/Index.tsx`.

## Environment Variables
- You can configure API keys and other secrets in the `.env` file.

## Troubleshooting
- If you encounter errors related to `lucide-react` or antivirus warnings, update/remove the package or exclude problematic icons from your codebase.
- Delete `node_modules` and reinstall dependencies if you see dependency errors.

## License
MIT
