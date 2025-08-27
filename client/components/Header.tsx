import { Calendar } from "lucide-react";

export function Header() {
  return (
    <header className="bg-gradient-to-r from-primary to-orange-500 shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-center gap-3">
          <Calendar className="h-8 w-8 text-white" />
          <h1 className="text-2xl md:text-3xl font-bold text-white text-center">
            Panchang – Indian Calendar
          </h1>
        </div>
      </div>
    </header>
  );
}
