"use client"

import { useState } from "react"
import Link from "next/link"
import { AppShell } from "@/components/layout/app-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar as CalendarUI } from "@/components/ui/calendar"
import { 
  Calendar, 
  Clock, 
  Video, 
  MapPin, 
  User, 
  Plus, 
  ChevronRight, 
  AlertCircle,
  MoreVertical,
  Phone,
  X
} from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const initialAppointments = [
  {
    id: 1,
    doctor: "Dr. Sarah Jenkins",
    specialty: "Cardiology",
    date: "Tomorrow, Oct 24",
    time: "10:30 AM",
    type: "Telehealth",
    status: "Confirmed",
    image: "https://picsum.photos/seed/doc1/100/100"
  },
  {
    id: 2,
    doctor: "Dr. Michael Chen",
    specialty: "Endocrinology",
    date: "Nov 2, 2024",
    time: "2:15 PM",
    type: "In-Person",
    status: "Confirmed",
    image: "https://picsum.photos/seed/doc2/100/100"
  }
]

export default function AppointmentsPage() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [appointments, setAppointments] = useState(initialAppointments)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [newAppt, setNewAppt] = useState({
    doctor: "",
    specialty: "",
    type: "Telehealth",
    time: ""
  })

  const handleSchedule = () => {
    if (!newAppt.doctor || !newAppt.time || !date) return

    const appt = {
      id: appointments.length + 1,
      doctor: newAppt.doctor,
      specialty: newAppt.specialty || "General Medicine",
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: newAppt.time,
      type: newAppt.type,
      status: "Confirmed",
      image: `https://picsum.photos/seed/${appointments.length + 5}/100/100`
    }

    setAppointments([appt, ...appointments])
    setIsDialogOpen(false)
    setNewAppt({ doctor: "", specialty: "", type: "Telehealth", time: "" })
  }

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline text-foreground">Appointments</h1>
            <p className="text-muted-foreground mt-1">Manage your telehealth and in-person visits.</p>
          </div>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="w-full sm:w-auto shadow-sm gap-2 bg-accent hover:bg-accent/90">
                <Plus className="h-4 w-4" /> Schedule Visit
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Schedule a New Visit</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="doctor">Doctor Name</Label>
                  <Input 
                    id="doctor" 
                    value={newAppt.doctor} 
                    onChange={(e) => setNewAppt({...newAppt, doctor: e.target.value})}
                    placeholder="e.g. Dr. Alice Smith" 
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="specialty">Specialty</Label>
                  <Input 
                    id="specialty" 
                    value={newAppt.specialty} 
                    onChange={(e) => setNewAppt({...newAppt, specialty: e.target.value})}
                    placeholder="e.g. Pediatrics" 
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label>Visit Type</Label>
                    <Select value={newAppt.type} onValueChange={(v) => setNewAppt({...newAppt, type: v})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Telehealth">Telehealth</SelectItem>
                        <SelectItem value="In-Person">In-Person</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="time">Time</Label>
                    <Input 
                      id="time" 
                      value={newAppt.time} 
                      onChange={(e) => setNewAppt({...newAppt, time: e.target.value})}
                      placeholder="e.g. 09:00 AM" 
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleSchedule}>Confirm Appointment</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" /> Upcoming Visits
            </h2>
            <div className="space-y-4">
              {appointments.map((appt) => (
                <Card key={appt.id} className="shadow-sm border-primary/5 hover:shadow-md transition-shadow">
                  <CardContent className="p-0">
                    <div className="flex flex-col sm:flex-row">
                      <div className="flex items-center gap-4 p-6 sm:border-r border-border min-w-[280px]">
                        <div className="relative">
                          <img src={appt.image} alt={appt.doctor} className="h-16 w-16 rounded-full border-2 border-primary/10 object-cover" />
                          <div className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full bg-accent border-2 border-background flex items-center justify-center text-white">
                            {appt.type === "Telehealth" ? <Video className="h-3 w-3" /> : <MapPin className="h-3 w-3" />}
                          </div>
                        </div>
                        <div>
                          <h3 className="font-bold text-lg leading-tight">{appt.doctor}</h3>
                          <p className="text-sm text-muted-foreground">{appt.specialty}</p>
                          <Badge variant="secondary" className="mt-2 text-[10px] uppercase font-bold tracking-widest bg-primary/10 text-primary">{appt.status}</Badge>
                        </div>
                      </div>
                      <div className="flex-1 p-6 flex flex-col justify-between">
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-6">
                            <div className="space-y-0.5">
                              <p className="text-xs text-muted-foreground uppercase font-semibold">Date</p>
                              <p className="font-medium">{appt.date}</p>
                            </div>
                            <div className="space-y-0.5">
                              <p className="text-xs text-muted-foreground uppercase font-semibold">Time</p>
                              <p className="font-medium">{appt.time}</p>
                            </div>
                          </div>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </div>
                        <div className="flex items-center gap-2 mt-6">
                          {appt.type === "Telehealth" ? (
                            <Button className="flex-1 gap-2">
                              <Video className="h-4 w-4" /> Join Call
                            </Button>
                          ) : (
                            <Button variant="outline" className="flex-1 gap-2">
                              <MapPin className="h-4 w-4" /> Get Directions
                            </Button>
                          )}
                          <Button variant="outline" className="flex-1">Reschedule</Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
              {appointments.length === 0 && (
                <div className="text-center py-12 border-2 border-dashed rounded-xl">
                  <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-20" />
                  <p className="text-muted-foreground">No appointments scheduled.</p>
                </div>
              )}
            </div>

            <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 flex gap-4 items-center">
              <div className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <AlertCircle className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold text-primary">Need urgent care?</h4>
                <p className="text-sm text-muted-foreground">Use our AI Symptom Checker for instant triage assessment or call our 24/7 nurse line.</p>
                <div className="flex gap-4 mt-3">
                  <Button variant="link" asChild className="p-0 h-auto text-primary text-sm font-bold flex items-center gap-1">
                    <Link href="/chat">Start AI Triage <ChevronRight className="h-4 w-4" /></Link>
                  </Button>
                  <Button variant="link" className="p-0 h-auto text-primary text-sm font-bold flex items-center gap-1">
                    Call Nurse <Phone className="h-3 w-3 ml-1" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Calendar View</h2>
            <Card className="shadow-sm p-4">
              <CalendarUI
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md border-none"
              />
            </Card>
            
            <Card className="shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { title: "Lab Results Ready", date: "Oct 20, 2024", type: "Result" },
                  { title: "Consultation Completed", date: "Oct 15, 2024", type: "Visit" },
                  { title: "Prescription Renewed", date: "Oct 12, 2024", type: "Med" },
                ].map((act, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="h-2 w-2 rounded-full bg-accent mt-2 shrink-0" />
                    <div>
                      <p className="text-sm font-medium">{act.title}</p>
                      <p className="text-xs text-muted-foreground">{act.date}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
