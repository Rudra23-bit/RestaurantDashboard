import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Upload, FileText, CheckCircle, AlertCircle, Sparkles } from "lucide-react";
import { useState } from "react";

const sampleExtraction = {
  vendor: "Sysco Foods Inc.",
  receiptNumber: "REC-48291",
  date: "03/14/2026",
  category: "Food & Beverage",
  items: "24 line items",
  subtotal: "$4,520.00",
  tax: "$300.08",
  total: "$4,820.08",
  paymentTerms: "Net 30",
  confidence: 96,
};

export default function ReceiptScanning() {
  const [uploaded, setUploaded] = useState(false);

  return (
    <DashboardLayout>
      <div className="space-y-4">
        <div>
          <h1 className="text-xl font-bold text-foreground">Receipt Scanning</h1>
          <p className="text-sm text-muted-foreground">AI-powered receipt & invoice extraction</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-[600px]">
          <div className="kpi-card flex flex-col">
            <h3 className="text-sm font-semibold text-foreground mb-3">Upload Receipt</h3>
            {!uploaded ? (
              <div
                onClick={() => setUploaded(true)}
                className="flex-1 border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-primary/50 hover:bg-muted/30 transition-colors"
              >
                <Upload className="w-10 h-10 text-muted-foreground" />
                <div className="text-center">
                  <p className="text-sm font-medium text-foreground">Drop receipt or invoice here</p>
                  <p className="text-xs text-muted-foreground mt-1">Supports PDF, JPG, PNG · Max 10MB</p>
                </div>
                <Button variant="outline" size="sm">Browse Files</Button>
              </div>
            ) : (
              <div className="flex-1 bg-muted/30 rounded-xl flex flex-col items-center justify-center gap-4 relative">
                <FileText className="w-16 h-16 text-primary/40" />
                <p className="text-sm font-mono text-muted-foreground">sysco-invoice-48291.pdf</p>
                <div className="flex items-center gap-2 text-success text-sm font-medium">
                  <CheckCircle className="w-4 h-4" />
                  <span>Receipt processed</span>
                </div>
                <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-primary/10 text-primary px-2.5 py-1 rounded-full text-xs font-semibold">
                  <Sparkles className="w-3 h-3" />
                  AI Extracted
                </div>
              </div>
            )}
          </div>

          <div className="kpi-card flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-foreground">Extracted Data</h3>
              {uploaded && (
                <span className="text-xs bg-success/10 text-success px-2 py-0.5 rounded-full font-medium">
                  {sampleExtraction.confidence}% confidence
                </span>
              )}
            </div>

            {!uploaded ? (
              <div className="flex-1 flex items-center justify-center text-muted-foreground text-sm">
                Upload a receipt to begin extraction
              </div>
            ) : (
              <div className="flex-1 space-y-3">
                {Object.entries(sampleExtraction).filter(([k]) => k !== "confidence").map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {key.replace(/([A-Z])/g, " $1").trim()}
                    </label>
                    <input
                      defaultValue={String(value)}
                      className="text-sm font-mono text-right bg-transparent border-0 focus:outline-none focus:bg-muted/50 px-2 py-1 rounded-lg w-48"
                    />
                  </div>
                ))}

                <div className="flex gap-2 pt-3">
                  <Button className="flex-1">Create Expense Entry</Button>
                  <Button variant="outline">Edit Fields</Button>
                </div>

                <div className="flex items-start gap-2 p-3 rounded-lg bg-muted/50 text-xs text-muted-foreground">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>AI-extracted fields may need verification. Review before creating the expense entry.</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
