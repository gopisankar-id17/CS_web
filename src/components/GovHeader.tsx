import { Badge } from "./ui/badge";
import { Building2, Phone, Mail } from "lucide-react";

export function GovHeader() {
  return (
    <header className="bg-primary text-primary-foreground border-b border-border">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-secondary p-2 rounded-lg">
                <Building2 className="h-8 w-8 text-secondary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-semibold">City Government</h1>
                <p className="text-sm opacity-90">Civic Problem Reporting System</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <span>311</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <span>support@cityportal.gov</span>
            </div>
            <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
              Official Portal
            </Badge>
          </div>
        </div>
      </div>
    </header>
  );
}