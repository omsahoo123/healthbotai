
"use client"

import { useState, useEffect } from "react"
import { AppShell } from "@/components/layout/app-shell"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Pill, 
  Plus, 
  Info, 
  Bell, 
  ChevronRight,
  Clock,
  History,
  CheckCircle2,
  Archive,
  RefreshCcw,
  X,
  PlusCircle
} from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

type Medication = {
  id: number
  name: string
  type: string
  dose: string
  frequency: string
  reminders: string[]
  nextDose: string
  description: string
  status: 'current' | 'history'
}

const initialMeds: Medication[] = [
  {
    id: 1,
    name: "Lisinopril",
    type: "Blood Pressure",
    dose: "10mg",
    frequency: "Once daily, morning",
    reminders: ["08:00"],
    nextDose: "Tomorrow, 08:00 AM",
    description: "Used to treat high blood pressure and heart failure.",
    status: 'current'
  },
  {
    id: 2,
    name: "Metformin",
    type: "Diabetes",
    dose: "500mg",
    frequency: "Twice daily with meals",
    reminders: ["13:00", "19:00"],
    nextDose: "Today, 07:00 PM",
    description: "Helps control blood sugar levels in type 2 diabetes.",
    status: 'current'
  },
  {
    id: 3,
    name: "Atorvastatin",
    type: "Cholesterol",
    dose: "20mg",
    frequency: "Once daily, evening",
    reminders: ["21:00"],
    nextDose: "Today, 09:00 PM",
    description: "Lowers 'bad' cholesterol and fats in the blood.",
    status: 'current'
  }
]

export default function MedicationsPage() {
  const [meds, setMeds] = useState<Medication[]>(initialMeds)
  const [isLoaded, setIsLoaded] = useState(false)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [isReminderDialogOpen, setIsReminderDialogOpen] = useState(false)
  const [selectedMedForReminder, setSelectedMedForReminder] = useState<Medication | null>(null)
  const [newReminderTime, setNewReminderTime] = useState("")
  
  const [newMed, setNewMed] = useState({ 
    name: "", 
    dose: "", 
    type: "", 
    frequency: "" 
  })

  useEffect(() => {
    const saved = localStorage.getItem('detailed_meds')
    if (saved) {
      try {
        setMeds(JSON.parse(saved))
      } catch (e) {
        console.error("Error parsing detailed meds", e)
      }
    }
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('detailed_meds', JSON.stringify(meds))
    }
  }, [meds, isLoaded])

  const formatTime = (time: string) => {
    if (!time) return "";
    if (time.includes('AM') || time.includes('PM')) return time;
    
    const [h, m] = time.split(':');
    if (!h || !m) return time;
    
    const hours = parseInt(h);
    const suffix = hours >= 12 ? 'PM' : 'AM';
    const hours12 = hours % 12 || 12;
    return `${hours12}:${m} ${suffix}`;
  };

  const handleAddMed = () => {
    if (!newMed.name || !newMed.dose) return
    const med: Medication = {
      id: Date.now(),
      name: newMed.name,
      dose: newMed.dose,
      type: newMed.type || "General",
      frequency: newMed.frequency || "As needed",
      reminders: [],
      nextDose: "Check back later",
      description: "Added by patient.",
      status: 'current'
    }
    setMeds([...meds, med])
    setIsAddDialogOpen(false)
    setNewMed({ name: "", dose: "", type: "", frequency: "" })
    toast({
      title: "Medication Added",
      description: `${newMed.name} has been added to your list.`,
    })
  }

  const toggleStatus = (id: number) => {
    const med = meds.find(m => m.id === id);
    if (!med) return;

    const newStatus = med.status === 'current' ? 'history' : 'current';
    const title = newStatus === 'current' ? "Restored to Current" : "Moved to History";

    setMeds(prev => prev.map(m => m.id === id ? { ...m, status: newStatus } : m));

    // Side effect handled outside of state update to avoid Toaster warnings
    setTimeout(() => {
      toast({
        title,
        description: `${med.name} has been updated.`,
      });
    }, 0);
  }

  const handleLogDose = (name: string) => {
    toast({
      title: "Dose Logged",
      description: `You've successfully logged your dose for ${name}.`,
    })
  }

  const openReminderDialog = (med: Medication) => {
    setSelectedMedForReminder(med)
    setIsReminderDialogOpen(true)
  }

  const addReminder = () => {
    if (!selectedMedForReminder || !newReminderTime) return
    
    const updatedMeds = meds.map(m => {
      if (m.id === selectedMedForReminder.id) {
        const updatedReminders = [...m.reminders, newReminderTime].sort();
        return { ...m, reminders: updatedReminders }
      }
      return m
    });

    setMeds(updatedMeds);

    // Update the local dialog state as well
    setSelectedMedForReminder(prev => prev ? { 
      ...prev, 
      reminders: [...prev.reminders, newReminderTime].sort() 
    } : null)

    setNewReminderTime("")
  }

  const removeReminder = (medId: number, time: string) => {
    const updatedMeds = meds.map(m => {
      if (m.id === medId) {
        return { ...m, reminders: m.reminders.filter(r => r !== time) }
      }
      return m
    });

    setMeds(updatedMeds);

    // Update the local dialog state as well
    setSelectedMedForReminder(prev => prev ? { 
      ...prev, 
      reminders: prev.reminders.filter(r => r !== time) 
    } : null)
  }

  const currentMeds = meds.filter(m => m.status === 'current')
  const historyMeds = meds.filter(m => m.status === 'history')

  return (
    <AppShell>
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline text-foreground">Medications</h1>
            <p className="text-muted-foreground mt-1">Manage your prescriptions and daily adherence.</p>
          </div>
          
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="w-full sm:w-auto shadow-sm gap-2 bg-primary hover:bg-primary/90">
                <Plus className="h-4 w-4" /> Add Medication
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Medication</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Medication Name</Label>
                  <Input id="name" value={newMed.name} onChange={(e) => setNewMed({...newMed, name: e.target.value})} placeholder="e.g. Ibuprofen" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="dose">Dosage</Label>
                  <Input id="dose" value={newMed.dose} onChange={(e) => setNewMed({...newMed, dose: e.target.value})} placeholder="e.g. 10mg" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="type">Condition</Label>
                  <Input id="type" value={newMed.type} onChange={(e) => setNewMed({...newMed, type: e.target.value})} placeholder="e.g. Pain relief" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="freq">Frequency</Label>
                  <Input id="freq" value={newMed.frequency} onChange={(e) => setNewMed({...newMed, frequency: e.target.value})} placeholder="e.g. Once daily" />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleAddMed}>Add to List</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <Tabs defaultValue="current" className="space-y-6">
          <TabsList className="bg-muted/50 p-1">
            <TabsTrigger value="current" className="px-6">Current</TabsTrigger>
            <TabsTrigger value="history" className="px-6">History</TabsTrigger>
            <TabsTrigger value="reminders" className="px-6">Reminders</TabsTrigger>
          </TabsList>

          <TabsContent value="current" className="space-y-6">
            {currentMeds.length > 0 ? (
              <div className="grid gap-4">
                {currentMeds.map((med) => (
                  <Card key={med.id} className="shadow-sm border-primary/10 hover:border-primary/30 transition-colors overflow-hidden">
                    <div className="flex flex-col md:flex-row">
                      <div className="md:w-64 p-6 bg-primary/5 flex flex-col justify-center border-b md:border-b-0 md:border-r border-primary/10">
                        <div className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
                          <Pill className="h-6 w-6" />
                        </div>
                        <h3 className="text-lg font-bold text-primary">{med.name}</h3>
                        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mt-1">{med.type}</p>
                      </div>
                      <div className="flex-1 p-6 space-y-4">
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                          <div className="space-y-1">
                            <p className="text-xs text-muted-foreground uppercase font-semibold">Dosage</p>
                            <p className="text-sm font-medium">{med.dose}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-xs text-muted-foreground uppercase font-semibold">Frequency</p>
                            <p className="text-sm font-medium">{med.frequency}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-xs text-muted-foreground uppercase font-semibold">Next Dose</p>
                            <Badge variant="outline" className="text-xs border-accent/20 bg-accent/5 text-accent flex w-fit items-center gap-1">
                              <Clock className="h-3 w-3" /> {med.nextDose}
                            </Badge>
                          </div>
                        </div>
                        
                        <div className="pt-4 border-t flex flex-col sm:flex-row items-center justify-between gap-4">
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm" className="text-xs gap-1.5" onClick={() => toast({ title: "Education Portal", description: `Loading medical info for ${med.name}...` })}>
                              <Info className="h-3.5 w-3.5" /> Info
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="text-xs gap-1.5"
                              onClick={() => openReminderDialog(med)}
                            >
                              <Bell className="h-3.5 w-3.5" /> Set Reminders
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="text-xs gap-1.5 text-muted-foreground hover:text-destructive"
                              onClick={() => toggleStatus(med.id)}
                            >
                              <Archive className="h-3.5 w-3.5" /> Move to History
                            </Button>
                          </div>
                          <div className="flex gap-2 w-full sm:w-auto">
                             <Button variant="outline" size="sm" className="flex-1 text-xs" onClick={() => handleLogDose(med.name)}>
                              <CheckCircle2 className="h-3.5 w-3.5 mr-1.5" /> Log Dose
                            </Button>
                            <Button variant="outline" size="sm" className="flex-1 text-xs group">
                              Details <ChevronRight className="h-3.5 w-3.5 ml-1 transition-transform group-hover:translate-x-1" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center p-12 bg-muted/10 rounded-2xl border-2 border-dashed">
                <Pill className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-20" />
                <h3 className="font-semibold text-muted-foreground">No current medications</h3>
                <p className="text-sm text-muted-foreground mt-1">Add a new prescription using the button above.</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            {historyMeds.length > 0 ? (
              <div className="grid gap-4">
                {historyMeds.map((med) => (
                  <Card key={med.id} className="shadow-sm border-dashed border-muted-foreground/30 opacity-70">
                    <CardContent className="p-6 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                          <History className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div>
                          <h3 className="font-bold">{med.name}</h3>
                          <p className="text-xs text-muted-foreground">{med.type} • {med.dose}</p>
                        </div>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="gap-2"
                        onClick={() => toggleStatus(med.id)}
                      >
                        <RefreshCcw className="h-3.5 w-3.5" /> Restore
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center p-12 bg-muted/10 rounded-2xl border-2 border-dashed">
                <History className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-20" />
                <h3 className="font-semibold text-muted-foreground">No medication history found</h3>
                <p className="text-sm text-muted-foreground mt-1">Previous prescriptions will appear here.</p>
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="reminders" className="space-y-6">
             <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Bell className="h-5 w-5 text-primary" /> Daily Schedule
                </CardTitle>
                <CardDescription>Automatic reminders are sent to your phone for each medication.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {meds.filter(m => m.status === 'current' && m.reminders.length > 0).length > 0 ? (
                  meds
                    .filter(m => m.status === 'current')
                    .flatMap(m => m.reminders.map(r => ({ time: r, med: m.name, medId: m.id })))
                    .sort((a, b) => a.time.localeCompare(b.time))
                    .map((reminder, i) => (
                      <div key={i} className="flex items-center justify-between p-4 rounded-lg border bg-muted/20">
                        <div className="flex items-center gap-4">
                          <span className="text-sm font-bold text-muted-foreground">{formatTime(reminder.time)}</span>
                          <div className="h-1 w-1 rounded-full bg-border" />
                          <span className="font-medium">{reminder.med}</span>
                        </div>
                        <Badge variant="outline" className="bg-accent/10 text-accent">
                          Upcoming
                        </Badge>
                      </div>
                    ))
                ) : (
                  <div className="text-center py-8 text-muted-foreground text-sm">
                    No active reminders set. Click "Set Reminders" on a medication card.
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <Dialog open={isReminderDialogOpen} onOpenChange={setIsReminderDialogOpen}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Manage Reminders: {selectedMedForReminder?.name}</DialogTitle>
              <DialogDescription>
                Add or remove daily notification times for this medication.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="flex items-end gap-2">
                <div className="grid gap-2 flex-1">
                  <Label htmlFor="time">Add Reminder Time</Label>
                  <Input 
                    id="time" 
                    type="time" 
                    value={newReminderTime} 
                    onChange={(e) => setNewReminderTime(e.target.value)} 
                  />
                </div>
                <Button onClick={addReminder} disabled={!newReminderTime}>
                  <PlusCircle className="h-4 w-4 mr-2" /> Add
                </Button>
              </div>

              <div className="space-y-2">
                <Label>Current Reminders</Label>
                <div className="flex flex-wrap gap-2">
                  {selectedMedForReminder?.reminders.map((time, idx) => (
                    <Badge key={idx} variant="secondary" className="px-3 py-1 flex items-center gap-2">
                      {formatTime(time)}
                      <button 
                        onClick={() => removeReminder(selectedMedForReminder.id, time)}
                        className="hover:text-destructive"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                  {(!selectedMedForReminder?.reminders || selectedMedForReminder.reminders.length === 0) && (
                    <p className="text-xs text-muted-foreground">No reminders set.</p>
                  )}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button onClick={() => setIsReminderDialogOpen(false)}>Done</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AppShell>
  )
}
