"use client"

import { useState } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Stethoscope, 
  Search, 
  TestTube2, 
  ClipboardList, 
  Loader2, 
  AlertCircle,
  FileText
} from "lucide-react"
import { aiDiagnosticAssistant, AiDiagnosticAssistantOutput } from "@/ai/flows/ai-diagnostic-assistant-flow"

export default function ClinicianPage() {
  const [symptoms, setSymptoms] = useState("")
  const [history, setHistory] = useState("")
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<AiDiagnosticAssistantOutput | null>(null)

  const handleAnalyze = async () => {
    if (!symptoms.trim() || loading) return
    setLoading(true)
    try {
      const data = await aiDiagnosticAssistant({
        symptoms,
        medicalHistory: history
      })
      setResult(data)
    } catch (error) {
      console.error("Diagnostic assist error:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold font-headline text-foreground flex items-center gap-3">
              <Stethoscope className="h-8 w-8 text-primary" /> Clinician Diagnostic Support
            </h1>
            <p className="text-muted-foreground mt-1">AI-powered assistant for differential diagnoses and testing suggestions.</p>
          </div>
          <Badge variant="outline" className="text-xs py-1 px-3 border-primary/20 bg-primary/5 text-primary uppercase tracking-wider">
            Medical Professional Use Only
          </Badge>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-6">
            <Card className="shadow-sm border-primary/10">
              <CardHeader>
                <CardTitle className="text-lg">Patient Information</CardTitle>
                <CardDescription>Input symptoms and medical history for analysis.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Presenting Symptoms</label>
                  <Textarea 
                    placeholder="E.g. Persistent dry cough, fatigue, mild dyspnea on exertion..." 
                    className="min-h-[150px] resize-none border-primary/10 focus-visible:ring-primary"
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Medical History / Comorbidities</label>
                  <Textarea 
                    placeholder="E.g. Type 2 Diabetes, Smoker (10pk/yr), Hypertension..." 
                    className="min-h-[100px] resize-none border-primary/10 focus-visible:ring-primary"
                    value={history}
                    onChange={(e) => setHistory(e.target.value)}
                  />
                </div>
                <Button 
                  className="w-full h-11 text-base shadow-md" 
                  onClick={handleAnalyze} 
                  disabled={loading || !symptoms.trim()}
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Generating Insights...
                    </>
                  ) : (
                    <>
                      <Search className="mr-2 h-5 w-5" />
                      Run Clinical Analysis
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            <div className="p-4 rounded-xl bg-destructive/5 border border-destructive/10 flex gap-3 items-start">
              <AlertCircle className="h-5 w-5 text-destructive shrink-0" />
              <p className="text-xs text-destructive-foreground">
                This tool is for clinical support only and does not replace professional medical judgment. 
                Always verify AI findings with peer-reviewed literature and clinical standards.
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            {result ? (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <Card className="shadow-sm border-accent/20">
                  <CardHeader className="bg-accent/5">
                    <CardTitle className="text-lg flex items-center gap-2 text-accent">
                      <ClipboardList className="h-5 w-5" /> Differential Diagnoses
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <ul className="space-y-3">
                      {result.differentialDiagnoses.map((dx, i) => (
                        <li key={i} className="flex items-center gap-3 p-3 rounded-lg border bg-muted/20">
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/10 text-accent text-xs font-bold">{i + 1}</span>
                          <span className="font-medium">{dx}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <div className="grid gap-6 md:grid-cols-2">
                  <Card className="shadow-sm">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <TestTube2 className="h-5 w-5 text-primary" /> Suggested Tests
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {result.suggestedTests.map((test, i) => (
                          <li key={i} className="text-sm flex items-start gap-2">
                            <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                            {test}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="shadow-sm">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base flex items-center gap-2">
                        <FileText className="h-5 w-5 text-accent" /> Protocols
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {result.treatmentProtocols.map((protocol, i) => (
                          <li key={i} className="text-sm flex items-start gap-2">
                            <div className="h-1.5 w-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                            {protocol}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ) : (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-2xl bg-muted/5">
                <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
                  <ClipboardList className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-muted-foreground">No analysis generated yet</h3>
                <p className="text-sm text-muted-foreground max-w-xs mt-2">
                  Enter patient symptoms and history on the left to generate clinical insights.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  )
}