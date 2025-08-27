import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Moon, Calendar as CalendarIcon } from "lucide-react";

export interface PanchangData {
  tithi: string;
  nakshatra: string;
  festivals: string[];
}

interface ResultCardProps {
  data: PanchangData;
  selectedDate: Date;
}

export function ResultCard({ data, selectedDate }: ResultCardProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-center mb-6">
        Panchang Details for {selectedDate.toLocaleDateString('en-IN', { 
          weekday: 'long', 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        })}
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Tithi Card */}
        <Card className="border-l-4 border-l-primary">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Moon className="h-5 w-5 text-primary" />
              Tithi
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold text-primary">{data.tithi}</p>
            <p className="text-sm text-muted-foreground mt-1">Hindu Lunar Day</p>
          </CardContent>
        </Card>

        {/* Nakshatra Card */}
        <Card className="border-l-4 border-l-accent">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Star className="h-5 w-5 text-accent-foreground" />
              Nakshatra
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold text-accent-foreground">{data.nakshatra}</p>
            <p className="text-sm text-muted-foreground mt-1">Star Constellation</p>
          </CardContent>
        </Card>

        {/* Festivals Card */}
        <Card className="border-l-4 border-l-secondary md:col-span-2 lg:col-span-1">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <CalendarIcon className="h-5 w-5 text-secondary-foreground" />
              Festivals
            </CardTitle>
          </CardHeader>
          <CardContent>
            {data.festivals.length > 0 ? (
              <div className="space-y-2">
                {data.festivals.map((festival, index) => (
                  <Badge 
                    key={index} 
                    variant="secondary" 
                    className="mr-2 mb-2 text-xs"
                  >
                    {festival}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">No festivals today</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
