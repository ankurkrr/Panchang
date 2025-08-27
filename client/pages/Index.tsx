import { useState } from "react";
import { Header } from "@/components/Header";
import { DatePicker } from "@/components/DatePicker";
import { ResultCard, PanchangData } from "@/components/ResultCard";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Search } from "lucide-react";

// Mock data for different dates
const mockPanchangData: { [key: string]: PanchangData } = {
  default: {
    tithi: "Pratipada",
    nakshatra: "Ashwini",
    festivals: ["Ganesh Chaturthi", "Hartalika Teej"]
  },
  "2024-01-01": {
    tithi: "Ashtami",
    nakshatra: "Rohini",
    festivals: ["New Year's Day"]
  },
  "2024-01-15": {
    tithi: "Purnima",
    nakshatra: "Pushya",
    festivals: ["Makar Sankranti", "Pongal"]
  },
  "2024-03-08": {
    tithi: "Amavasya",
    nakshatra: "Uttara Phalguni",
    festivals: ["Maha Shivratri"]
  },
  "2024-08-19": {
    tithi: "Purnima",
    nakshatra: "Shravana",
    festivals: ["Raksha Bandhan"]
  },
  "2024-10-02": {
    tithi: "Amavasya",
    nakshatra: "Hasta",
    festivals: ["Gandhi Jayanti"]
  }
};

export default function Index() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [panchangData, setPanchangData] = useState<PanchangData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const fetchPanchangData = async () => {
    if (!selectedDate) {
      return;
    }

    setIsLoading(true);
    setHasSearched(true);

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Use mock data based on selected date
    const dateKey = selectedDate.toISOString().split('T')[0];
    const data = mockPanchangData[dateKey] || mockPanchangData.default;
    
    setPanchangData(data);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/20">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Date Selection Card */}
        <Card className="mb-8 shadow-lg border-0 bg-card/80 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
              <DatePicker 
                date={selectedDate} 
                onDateChange={setSelectedDate} 
              />
              
              <Button 
                onClick={fetchPanchangData}
                disabled={!selectedDate || isLoading}
                className="h-12 text-base font-medium gap-2 shadow-md hover:shadow-lg transition-all"
                size="lg"
              >
                <Search className="h-4 w-4" />
                {isLoading ? "Fetching..." : "Get Panchang Details"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results Section */}
        <div className="space-y-6">
          {isLoading && (
            <Card className="shadow-lg border-0 bg-card/80 backdrop-blur-sm">
              <CardContent className="p-8">
                <LoadingSpinner 
                  message="Fetching Panchang details..."
                  size="lg"
                />
              </CardContent>
            </Card>
          )}

          {!isLoading && panchangData && selectedDate && (
            <Card className="shadow-lg border-0 bg-card/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <ResultCard 
                  data={panchangData} 
                  selectedDate={selectedDate}
                />
              </CardContent>
            </Card>
          )}

          {!isLoading && !panchangData && hasSearched && (
            <Card className="shadow-lg border-0 bg-card/80 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="text-center space-y-2">
                  <p className="text-muted-foreground">
                    No data found for the selected date.
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Please try selecting a different date.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {!hasSearched && (
            <Card className="shadow-lg border-0 bg-card/80 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <Search className="h-8 w-8 text-primary" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-medium">Welcome to Panchang Calendar</h3>
                    <p className="text-muted-foreground">
                      Select a date and click "Get Panchang Details" to view Hindu calendar information including Tithi, Nakshatra, and Festivals.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Information Section */}
        <Card className="mt-8 shadow-lg border-0 bg-card/80 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="text-center space-y-2">
              <h3 className="text-lg font-medium">About Panchang</h3>
              <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
                Panchang is a Hindu calendar and almanac which follows traditional Indian astronomy. 
                It provides important astronomical data including Tithi (lunar day), Nakshatra (constellation), 
                and lists of significant festivals and auspicious timings.
              </p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
