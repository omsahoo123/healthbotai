
"use client"

import { useState, useEffect } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowUpRight, 
  Calendar as CalendarIcon, 
  Clock, 
  Heart, 
  Activity, 
  Pill, 
  CheckCircle2, 
  AlertCircle,
  MessageSquare
} from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

const initialMeds = [
  { id: 1, name: "Lisinopril", dose: "10mg", time: "8:00 AM", taken: true },
  { id: 2, name: "Metformin", dose: "500mg", time: "1:00 PM", taken: false },
  { id: 3, name: "Multivitamin", dose: " tablet", time: "8:00 PM", taken: false },
]

export default function Dashboard() {
  const [meds, setMeds] = useState(initialMeds)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('dashboard_meds')
    if (saved) {
      try {
        setMeds(JSON.parse(saved))
      } catch (e) {
        console.error("Error parsing dashboard meds", e)
      }
    }
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('dashboard_meds', JSON.stringify(meds))
    }
  }, [meds, isLoaded])

  const toggleMed = (id: number) => {
    setMeds(meds.map(m => m.id === id ? { ...m, taken: !m.taken } : m))
  }

  return (
    <AppShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold font-headline text-primary">Welcome back, Jane</h1>
          <p className="text-muted-foreground mt-1">Here is a quick overview of your health status and upcoming tasks.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="border-l-4 border-l-primary shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Heart Rate</CardTitle>
              <Heart className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">72 BPM</div>
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3 text-accent" /> Normal Range
              </p>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-accent shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Blood Glucose</CardTitle>
              <Activity className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">98 mg/dL</div>
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3 text-accent" /> Stable
              </p>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-primary shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Sleep Score</CardTitle>
              <Clock className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">84/100</div>
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <ArrowUpRight className="h-3 w-3 text-accent" /> +5% from last week
              </p>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-destructive shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Steps Today</CardTitle>
              <Activity className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4,120</div>
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <AlertCircle className="h-3 w-3 text-destructive" /> 58% of daily goal
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="shadow-sm border-none bg-primary text-primary-foreground overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <CalendarIcon className="h-32 w-32" />
            </div>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarIcon className="h-5 w-5" /> Next Appointment
              </CardTitle>
              <CardDescription className="text-primary-foreground/80">Scheduled Telehealth Consultation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-3xl font-bold">Tomorrow, 10:30 AM</div>
                  <div className="mt-2 font-medium">Dr. Sarah Jenkins (Cardiology)</div>
                </div>
                <Button variant="secondary" asChild className="mt-2">
                  <Link href="/appointments">Manage</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm border-none bg-accent text-accent-foreground overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <MessageSquare className="h-32 w-32" />
            </div>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" /> Feeling unwell?
              </CardTitle>
              <CardDescription className="text-accent-foreground/80">Our AI Symptom Checker is here to help.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4">
                <p className="text-sm opacity-90">Describe your symptoms to get an instant triage assessment and guidance on next steps.</p>
                <Button variant="secondary" asChild className="w-fit">
                  <Link href="/chat">Start Chatting</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-7">
          <Card className="md:col-span-4 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Medication Schedule</CardTitle>
                <CardDescription>Don't forget your doses today.</CardDescription>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link href="/medications">Full List</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {meds.map((med) => (
                  <div key={med.id} className="flex items-center justify-between p-4 rounded-lg border bg-muted/30">
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "h-10 w-10 rounded-full flex items-center justify-center",
                        med.taken ? "bg-accent/10 text-accent" : "bg-primary/10 text-primary"
                      )}>
                        <Pill className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="font-semibold">{med.name}</div>
                        <div className="text-xs text-muted-foreground">{med.dose} • {med.time}</div>
                      </div>
                    </div>
                    {med.taken ? (
                      <Badge variant="secondary" className="bg-accent/20 text-accent hover:bg-accent/20 cursor-pointer" onClick={() => toggleMed(med.id)}>Taken</Badge>
                    ) : (
                      <Button size="sm" variant="outline" onClick={() => toggleMed(med.id)}>Mark Taken</Button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-3 shadow-sm">
            <CardHeader>
              <CardTitle>Health Insights</CardTitle>
              <CardDescription>AI-generated tips for you.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-lg bg-primary/5 border border-primary/10">
                <h4 className="font-semibold text-primary text-sm mb-1">Stay Hydrated</h4>
                <p className="text-xs text-muted-foreground">Based on your activity levels today, you should drink 2 more glasses of water.</p>
              </div>
              <div className="p-4 rounded-lg bg-accent/5 border border-accent/10">
                <h4 className="font-semibold text-accent text-sm mb-1">Morning Walk</h4>
                <p className="text-xs text-muted-foreground">You usually hit your step goal when you walk before 9 AM. Try it tomorrow!</p>
              </div>
              <Button variant="ghost" size="sm" className="w-full text-xs text-primary">View all insights</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  )
}
