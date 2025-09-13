import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { FileText, Search, Clock, CheckCircle, AlertCircle } from "lucide-react";

export function TrackReports() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    // Simulate API call
    setTimeout(() => {
      setSearchResults([
        {
          id: "CPR-2024-1234",
          title: "Pothole on Main Street",
          status: "In Progress",
          category: "Road & Transportation",
          date: "Jan 15, 2024",
          priority: "Medium",
          description: "Large pothole causing vehicle damage"
        },
        {
          id: "CPR-2024-0987",
          title: "Broken streetlight",
          status: "Resolved",
          category: "Utilities",
          date: "Jan 10, 2024",
          priority: "Low",
          description: "Street light not working on Oak Avenue"
        }
      ]);
      setIsSearching(false);
    }, 1000);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Resolved":
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "In Progress":
        return <Clock className="h-4 w-4 text-yellow-600" />;
      default:
        return <AlertCircle className="h-4 w-4 text-red-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Resolved":
        return "default";
      case "In Progress":
        return "secondary";
      default:
        return "destructive";
    }
  };

  return (
    <div className="p-4 space-y-4 pb-20">
      {/* Search Header */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-start gap-3 mb-4">
            <FileText className="h-6 w-6 text-primary mt-0.5" />
            <div>
              <h2 className="font-semibold mb-1">Track Your Reports</h2>
              <p className="text-sm text-muted-foreground">
                Enter your report ID or email to check status
              </p>
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="search">Report ID or Email</Label>
              <Input
                id="search"
                placeholder="CPR-2024-1234 or your.email@example.com"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-12"
              />
            </div>
            <Button 
              onClick={handleSearch}
              disabled={isSearching || !searchQuery.trim()}
              className="w-full h-12"
              size="lg"
            >
              <Search className="h-4 w-4 mr-2" />
              {isSearching ? "Searching..." : "Search Reports"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Search Results */}
      {searchResults.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-semibold px-1">Search Results</h3>
          {searchResults.map((report) => (
            <Card key={report.id}>
              <CardContent className="p-4">
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold text-sm">{report.id}</p>
                        {getStatusIcon(report.status)}
                      </div>
                      <p className="font-medium">{report.title}</p>
                      <p className="text-sm text-muted-foreground">{report.description}</p>
                    </div>
                    <Badge variant={getStatusColor(report.status) as any} className="ml-3">
                      {report.status}
                    </Badge>
                  </div>
                  
                  <div className="bg-muted p-3 rounded-lg space-y-2">
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="text-muted-foreground">Category:</span>
                        <p className="font-medium">{report.category}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Priority:</span>
                        <p className="font-medium">{report.priority}</p>
                      </div>
                      <div className="col-span-2">
                        <span className="text-muted-foreground">Submitted:</span>
                        <p className="font-medium">{report.date}</p>
                      </div>
                    </div>
                  </div>
                  
                  <Button variant="outline" className="w-full">
                    View Full Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Empty State */}
      {searchResults.length === 0 && !isSearching && (
        <Card className="border-dashed">
          <CardContent className="p-8 text-center">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-semibold mb-2">No Reports Found</h3>
            <p className="text-sm text-muted-foreground">
              Search above to find your submitted reports
            </p>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button variant="outline" className="w-full justify-start h-12">
            <FileText className="h-4 w-4 mr-3" />
            View All My Reports
          </Button>
          <Button variant="outline" className="w-full justify-start h-12">
            <Clock className="h-4 w-4 mr-3" />
            Check Status Updates
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}