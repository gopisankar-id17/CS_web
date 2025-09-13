import { useState } from "react";
import { GovHeader } from "./components/GovHeader";
import { ReportForm } from "./components/ReportForm";
import { QuickStats } from "./components/QuickStats";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Button } from "./components/ui/button";
import { PlusCircle, BarChart3, FileText, Settings } from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState("report");

  return (
    <div className="min-h-screen bg-background">
      <GovHeader />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-semibold mb-2">Welcome to the Civic Portal</h2>
          <p className="text-muted-foreground">
            Report civic problems, track their progress, and help improve your community.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:grid-cols-4">
            <TabsTrigger value="report" className="flex items-center gap-2">
              <PlusCircle className="h-4 w-4" />
              Report Problem
            </TabsTrigger>
            <TabsTrigger value="dashboard" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="track" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Track Reports
            </TabsTrigger>
            <TabsTrigger value="help" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Help & Info
            </TabsTrigger>
          </TabsList>

          <TabsContent value="report" className="space-y-6">
            <ReportForm />
          </TabsContent>

          <TabsContent value="dashboard" className="space-y-6">
            <QuickStats />
          </TabsContent>

          <TabsContent value="track" className="space-y-6">
            <div className="text-center py-12">
              <FileText className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Track Your Reports</h3>
              <p className="text-muted-foreground mb-6">
                Enter your report ID or email to check the status of your submissions.
              </p>
              <Button>Search Reports</Button>
            </div>
          </TabsContent>

          <TabsContent value="help" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Frequently Asked Questions</h3>
                <div className="space-y-2">
                  <details className="bg-muted p-4 rounded-lg">
                    <summary className="font-medium cursor-pointer">How long does it take to resolve issues?</summary>
                    <p className="text-sm text-muted-foreground mt-2">
                      Response times vary by priority level. Urgent issues are addressed within 24 hours, 
                      while routine maintenance may take 3-5 business days.
                    </p>
                  </details>
                  <details className="bg-muted p-4 rounded-lg">
                    <summary className="font-medium cursor-pointer">Can I report anonymously?</summary>
                    <p className="text-sm text-muted-foreground mt-2">
                      Contact information is required for follow-up purposes, but your identity 
                      will be kept confidential in public records.
                    </p>
                  </details>
                  <details className="bg-muted p-4 rounded-lg">
                    <summary className="font-medium cursor-pointer">What happens after I submit a report?</summary>
                    <p className="text-sm text-muted-foreground mt-2">
                      You'll receive a confirmation with a tracking number. Our team will review 
                      and prioritize your report, then assign it to the appropriate department.
                    </p>
                  </details>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Emergency Contacts</h3>
                <div className="bg-destructive/10 border border-destructive/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-destructive mb-2">Emergency Services</h4>
                  <p className="text-sm mb-1">Police, Fire, Medical: <strong>911</strong></p>
                  <p className="text-sm">Non-emergency City Services: <strong>311</strong></p>
                </div>
                <div className="bg-secondary/10 border border-secondary/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-secondary-foreground mb-2">Department Contacts</h4>
                  <p className="text-sm mb-1">Public Works: (555) 123-4567</p>
                  <p className="text-sm mb-1">Utilities: (555) 234-5678</p>
                  <p className="text-sm mb-1">Parks & Recreation: (555) 345-6789</p>
                  <p className="text-sm">Code Enforcement: (555) 456-7890</p>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      <footer className="bg-muted py-8 mt-12">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 City Government. All rights reserved. | Privacy Policy | Terms of Service</p>
          <p className="mt-2">This is an official government website. Information and services are provided for civic engagement purposes.</p>
        </div>
      </footer>
    </div>
  );
}