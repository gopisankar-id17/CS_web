import { PlusCircle, BarChart3, FileText, Settings } from "lucide-react";

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const navItems = [
    { id: "report", label: "Report", icon: PlusCircle },
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "track", label: "Track", icon: FileText },
    { id: "help", label: "Help", icon: Settings },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background border-t border-border z-50">
      <div className="grid grid-cols-4">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={`flex flex-col items-center gap-1 py-3 px-2 transition-colors ${
              activeTab === item.id
                ? "text-primary bg-primary/5"
                : "text-muted-foreground"
            }`}
          >
            <item.icon className="h-5 w-5" />
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}