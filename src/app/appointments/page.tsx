
"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { AppShell } from "@/components/layout/app-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Video, 
  MapPin, 
  Plus, 
  ChevronRight, 
  AlertCircle,
  MoreVertical,
  Phone
} from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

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
  const [appointments, setAppointments] = useState(initialAppointments)
  const [isLoaded, setIsLoaded] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [newAppt, setNewAppt] = useState({
    doctor: "",
    specialty: "",
    type: "Telehealth" as "Telehealth" | "In-Person",
    time: "",
  })

  useEffect(() => {
    const saved = localStorage.getItem('appointments')
    if (saved) {
      try {
        setAppointments(JSON.parse(saved))
      } catch (e) {
        console.error("Error parsing appointments", e)
      }
    }
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('appointments', JSON.stringify(appointments))
    }
  }, [appointments, isLoaded])

  const handleSchedule = () => {
    if (!newAppt.doctor || !newAppt.time || !selectedDate) return

    const appt = {
      id: Date.now(),
      doctor: newAppt.doctor,
      specialty: newAppt.specialty || "General Medicine",
      date: format(selectedDate, "PPP"),
      time: newAppt.time,
      type: newAppt.type,
      status: "Confirmed",
      image: `https://picsum.photos/seed/${appointments.length + 5}/100/100`
    }

    setAppointments([appt, ...appointments])
    setIsDialogOpen(false)
    setNewAppt({ doctor: "", specialty: "", type: "Telehealth", time: "" })
    setSelectedDate(undefined)
  }

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto space-y-8">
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
                <div className="grid gap-2">
                  <Label>Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !selectedDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {selectedDate ? format(selectedDate, "PPP") : null}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label>Visit Type</Label>
                    <Select value={newAppt.type} onValueChange={(v: "Telehealth" | "In-Person") => setNewAppt({...newAppt, type: v})}>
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
                <Button onClick={handleSchedule} disabled={!selectedDate || !newAppt.doctor || !newAppt.time}>Confirm Appointment</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <CalendarIcon className="h-5 w-5 text-primary" /> Upcoming Visits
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
              <div className="text-center p-12 border-2 border-dashed rounded-xl bg-muted/5">
                <p className="text-muted-foreground">No upcoming appointments scheduled.</p>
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
      </div>
    </AppShell>
  )
}
