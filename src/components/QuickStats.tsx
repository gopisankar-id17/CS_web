import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Clock, CheckCircle, AlertCircle, Users } from "lucide-react";

export function QuickStats() {
  const stats = [
    {
      title: "Total Reports This Month",
      value: "1,247",
      change: "+12%",
      icon: Users,
      color: "text-blue-600"
    },
    {
      title: "Resolved Issues",
      value: "1,089",
      change: "87%",
      icon: CheckCircle,
      color: "text-green-600"
    },
    {
      title: "In Progress",
      value: "134",
      change: "11%",
      icon: Clock,
      color: "text-yellow-600"
    },
    {
      title: "Pending Review",
      value: "24",
      change: "2%",
      icon: AlertCircle,
      color: "text-red-600"
    }
  ];

  const recentReports = [
    { id: "CPR-2024-1234", category: "Road & Transportation", status: "Resolved", time: "2 hours ago" },
    { id: "CPR-2024-1235", category: "Utilities", status: "In Progress", time: "4 hours ago" },
    { id: "CPR-2024-1236", category: "Sanitation", status: "Pending", time: "6 hours ago" },
  ];

  return (
    <div className="space-y-6">
      {/* Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-semibold">{stat.value}</p>
                  <Badge variant="secondary" className="mt-1">
                    {stat.change}
                  </Badge>
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* System Performance */}
      <Card>
        <CardHeader>
          <CardTitle>System Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Response Rate</span>
                <span>92%</span>
              </div>
              <Progress value={92} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Resolution Rate</span>
                <span>87%</span>
              </div>
              <Progress value={87} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Citizen Satisfaction</span>
                <span>94%</span>
              </div>
              <Progress value={94} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Reports */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Reports</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentReports.map((report) => (
              <div key={report.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <p className="font-medium">{report.id}</p>
                  <p className="text-sm text-muted-foreground">{report.category}</p>
                </div>
                <div className="text-right">
                  <Badge 
                    variant={report.status === "Resolved" ? "default" : 
                            report.status === "In Progress" ? "secondary" : "destructive"}
                  >
                    {report.status}
                  </Badge>
                  <p className="text-xs text-muted-foreground mt-1">{report.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}