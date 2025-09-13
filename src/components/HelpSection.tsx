import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Phone, Mail, MessageCircle, HelpCircle, AlertTriangle } from "lucide-react";

export function HelpSection() {
  const faqs = [
    {
      question: "How long does it take to resolve issues?",
      answer: "Response times vary by priority. Urgent issues are addressed within 24 hours, while routine maintenance may take 3-5 business days."
    },
    {
      question: "Can I report anonymously?",
      answer: "Contact information is required for follow-up, but your identity will be kept confidential in public records."
    },
    {
      question: "What happens after I submit a report?",
      answer: "You'll receive a confirmation with a tracking number. Our team will review and prioritize your report."
    },
    {
      question: "How do I check my report status?",
      answer: "Use the Track tab with your report ID or email to see current status and updates."
    }
  ];

  return (
    <div className="p-4 space-y-4 pb-20">
      {/* Emergency Contacts */}
      <Card className="bg-destructive/5 border-destructive/20">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-6 w-6 text-destructive mt-0.5" />
            <div className="flex-1">
              <h3 className="font-semibold text-destructive mb-2">Emergency Services</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Police, Fire, Medical</span>
                  <Button size="sm" className="bg-destructive hover:bg-destructive/90">
                    <Phone className="h-4 w-4 mr-1" />
                    911
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Non-emergency City Services</span>
                  <Button size="sm" variant="secondary">
                    <Phone className="h-4 w-4 mr-1" />
                    311
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact Support */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5" />
            Contact Support
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button variant="outline" className="w-full justify-start h-12">
            <Phone className="h-4 w-4 mr-3" />
            Call Support: (555) 123-4567
          </Button>
          <Button variant="outline" className="w-full justify-start h-12">
            <Mail className="h-4 w-4 mr-3" />
            Email: support@cityportal.gov
          </Button>
          <Button variant="outline" className="w-full justify-start h-12">
            <MessageCircle className="h-4 w-4 mr-3" />
            Live Chat Support
          </Button>
        </CardContent>
      </Card>

      {/* Department Contacts */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle>Department Contacts</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            { dept: "Public Works", phone: "(555) 123-4567" },
            { dept: "Utilities", phone: "(555) 234-5678" },
            { dept: "Parks & Recreation", phone: "(555) 345-6789" },
            { dept: "Code Enforcement", phone: "(555) 456-7890" }
          ].map((contact, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <span className="font-medium">{contact.dept}</span>
              <Button size="sm" variant="secondary">
                <Phone className="h-3 w-3 mr-1" />
                {contact.phone}
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* FAQ Section */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5" />
            Frequently Asked Questions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {faqs.map((faq, index) => (
            <details key={index} className="bg-muted p-3 rounded-lg">
              <summary className="font-medium cursor-pointer text-sm">
                {faq.question}
              </summary>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                {faq.answer}
              </p>
            </details>
          ))}
        </CardContent>
      </Card>

      {/* App Info */}
      <Card>
        <CardContent className="p-4 text-center">
          <p className="text-xs text-muted-foreground">
            Civic Portal v2.0.1
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            © 2024 City Government. All rights reserved.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}