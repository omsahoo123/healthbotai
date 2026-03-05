"use client"

import { useState } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  ShieldCheck, 
  FileText, 
  Download, 
  Eye, 
  Search, 
  Filter, 
  Lock,
  Activity,
  Plus
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { toast } from "@/hooks/use-toast"

const initialRecords = [
  {
    title: "Annual Physical Summary",
    date: "Sep 12, 2024",
    provider: "Dr. Sarah Jenkins",
    type: "Visit Summary",
    size: "1.2 MB"
  },
  {
    title: "Complete Blood Count (CBC)",
    date: "Aug 28, 2024",
    provider: "Metro General Lab",
    type: "Lab Result",
    size: "840 KB"
  },
  {
    title: "Chest X-Ray Report",
    date: "Jul 15, 2024",
    provider: "Radiology Center",
    type: "Imaging",
    size: "4.5 MB"
  },
  {
    title: "Diabetes Management Plan",
    date: "Jun 10, 2024",
    provider: "Dr. Michael Chen",
    type: "Care Plan",
    size: "1.8 MB"
  }
]

export default function RecordsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [records, setRecords] = useState(initialRecords)

  const filteredRecords = records.filter(record => 
    record.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    record.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
    record.type.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleDownload = (title: string) => {
    toast({
      title: "Download Started",
      description: `Preparing ${title} for download...`,
    })
  }

  const handleView = (title: string) => {
    toast({
      title: "Opening Record",
      description: `Viewing ${title} in secure viewer.`,
    })
  }

  const handleRequest = () => {
    toast({
      title: "Request Submitted",
      description: "Our team will contact your provider to retrieve these records.",
    })
  }

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline text-foreground flex items-center gap-3">
              <ShieldCheck className="h-8 w-8 text-accent" /> Health Records
            </h1>
            <p className="text-muted-foreground mt-1">Secure, encrypted access to your medical history.</p>
          </div>
          <div className="flex gap-2">
             <Button variant="outline" className="shadow-sm gap-2">
              <Filter className="h-4 w-4" /> Filter
            </Button>
            <Button className="shadow-sm gap-2" onClick={() => handleDownload("All Records")}>
              <Download className="h-4 w-4" /> Export All
            </Button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          <Card className="bg-accent/5 border-accent/20">
            <CardHeader className="pb-2">
              <p className="text-xs font-bold text-accent uppercase tracking-wider">Privacy Level</p>
              <CardTitle className="text-xl flex items-center gap-2">
                <Lock className="h-5 w-5" /> HIPAA Compliant
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">All records are end-to-end encrypted and only accessible by authorized providers.</p>
            </CardContent>
          </Card>
          <Card className="bg-primary/5 border-primary/20">
            <CardHeader className="pb-2">
              <p className="text-xs font-bold text-primary uppercase tracking-wider">Blood Type</p>
              <CardTitle className="text-xl">O Positive</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground">Updated: Jan 2024</p>
            </CardContent>
          </Card>
          <Card className="bg-muted/30">
            <CardHeader className="pb-2">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Allergies</p>
              <CardTitle className="text-xl">Penicillin</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground text-destructive font-semibold">High Severity</p>
            </CardContent>
          </Card>
          <Card className="bg-muted/30">
            <CardHeader className="pb-2">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Weight</p>
              <CardTitle className="text-xl">68 kg</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <Activity className="h-3 w-3 text-accent" /> -1.2kg last month
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search records, lab results, or provider notes..." 
              className="pl-10 h-12 bg-background shadow-sm border-primary/10" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="grid gap-4">
            {filteredRecords.map((record, i) => (
              <Card key={i} className="shadow-sm hover:border-primary/30 transition-colors group">
                <CardContent className="p-0">
                  <div className="flex flex-col sm:flex-row items-center p-4 gap-4">
                    <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center shrink-0">
                      <FileText className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-bold truncate">{record.title}</h4>
                        <Badge variant="outline" className="text-[10px] uppercase font-bold tracking-widest">{record.type}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">{record.provider} • {record.date}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon" className="h-10 w-10 p-0" onClick={() => handleView(record.title)}>
                        <Eye className="h-4 w-4" />
                        <span className="sr-only">View</span>
                      </Button>
                      <Button variant="ghost" size="icon" className="h-10 w-10 p-0" onClick={() => handleDownload(record.title)}>
                        <Download className="h-4 w-4" />
                        <span className="sr-only">Download</span>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            {filteredRecords.length === 0 && (
              <div className="text-center py-12 bg-muted/5 rounded-xl border-2 border-dashed">
                <p className="text-muted-foreground">No records matching your search.</p>
              </div>
            )}
          </div>
        </div>

        <Card className="shadow-none bg-muted/20 border-2 border-dashed">
          <CardContent className="flex flex-col items-center justify-center p-12 text-center">
            <div className="h-16 w-16 rounded-full bg-background shadow-sm flex items-center justify-center mb-4">
              <Plus className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-bold">Request Medical Records</h3>
            <p className="text-sm text-muted-foreground max-w-md mt-2">
              Missing something? We can help you request records from other healthcare institutions to centralize your health data.
            </p>
            <Button variant="outline" className="mt-6" onClick={handleRequest}>Submit Request</Button>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  )
}
