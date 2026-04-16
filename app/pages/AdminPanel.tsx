import { useState, useEffect } from "react";
import { Calendar, MapPin, Clock, Check, X, User } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router";
import { Event } from "../data/mockData";
import { toast } from "sonner";

export default function AdminPanel() {
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const [events, setEvents] = useState<Event[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [declineReason, setDeclineReason] = useState("");
  const [isDeclineDialogOpen, setIsDeclineDialogOpen] = useState(false);

  useEffect(() => {
    if (!isAdmin) {
      navigate('/dashboard');
      return;
    }
    loadEvents();
  }, [isAdmin, navigate]);

  const loadEvents = () => {
    const storedEvents = JSON.parse(localStorage.getItem('events') || '[]');
    setEvents(storedEvents);
  };

  const checkDateConflict = (eventDate: string): boolean => {
    const approvedEvents = events.filter(e => e.status === 'approved');
    return approvedEvents.some(e => e.date === eventDate);
  };

  const handleApprove = (event: Event) => {
    // Check if date is already taken
    if (checkDateConflict(event.date)) {
      toast.error("Cannot approve: This date is already taken by another event");
      return;
    }

    const storedEvents = JSON.parse(localStorage.getItem('events') || '[]');
    const updatedEvents = storedEvents.map((e: Event) =>
      e.id === event.id ? { ...e, status: 'approved' as const } : e
    );
    localStorage.setItem('events', JSON.stringify(updatedEvents));
    setEvents(updatedEvents);
    toast.success("Event approved successfully!");
  };

  const handleDeclineClick = (event: Event) => {
    setSelectedEvent(event);
    setDeclineReason("");
    setIsDeclineDialogOpen(true);
  };

  const handleDeclineConfirm = () => {
    if (!selectedEvent) return;

    const storedEvents = JSON.parse(localStorage.getItem('events') || '[]');
    const updatedEvents = storedEvents.map((e: Event) =>
      e.id === selectedEvent.id 
        ? { ...e, status: 'declined' as const, declineReason } 
        : e
    );
    localStorage.setItem('events', JSON.stringify(updatedEvents));
    setEvents(updatedEvents);
    setIsDeclineDialogOpen(false);
    setSelectedEvent(null);
    toast.success("Event declined");
  };

  const pendingEvents = events.filter(e => e.status === 'pending');
  const approvedEvents = events.filter(e => e.status === 'approved');
  const declinedEvents = events.filter(e => e.status === 'declined');

  if (!isAdmin) return null;

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Admin Panel</h1>
          <p className="text-muted-foreground">Review and manage all event submissions</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Events</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{events.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Review</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-yellow-600">{pendingEvents.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Approved</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-green-600">{approvedEvents.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Declined</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-red-600">{declinedEvents.length}</p>
            </CardContent>
          </Card>
        </div>

        {/* Pending Events */}
        {pendingEvents.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Pending Review</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {pendingEvents.map((event) => {
                const hasConflict = checkDateConflict(event.date);
                
                return (
                  <Card key={event.id} className={hasConflict ? "border-yellow-500" : ""}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="line-clamp-2 mb-2">{event.title}</CardTitle>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <User className="h-4 w-4" />
                            <span>{event.createdByName}</span>
                          </div>
                        </div>
                        <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                          Pending
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {event.description}
                      </p>

                      <Separator />

                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span>
                            {new Date(event.date).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span className="line-clamp-1">{event.location}</span>
                        </div>
                      </div>

                      {hasConflict && (
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                          <p className="text-sm font-medium text-yellow-900">
                            ⚠️ Date Conflict: This date is already taken by an approved event
                          </p>
                        </div>
                      )}

                      <div className="flex gap-2 pt-2">
                        <Button
                          className="flex-1"
                          onClick={() => handleApprove(event)}
                          disabled={hasConflict}
                        >
                          <Check className="mr-2 h-4 w-4" />
                          Approve
                        </Button>
                        <Button
                          variant="destructive"
                          className="flex-1"
                          onClick={() => handleDeclineClick(event)}
                        >
                          <X className="mr-2 h-4 w-4" />
                          Decline
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>
        )}

        {/* Approved Events */}
        {approvedEvents.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Approved Events</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {approvedEvents.map((event) => (
                <Card key={event.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <CardTitle className="line-clamp-2 text-base">{event.title}</CardTitle>
                      <Badge className="bg-green-100 text-green-800">
                        Approved
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{event.createdByName}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>
                          {new Date(event.date).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>{event.time}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Declined Events */}
        {declinedEvents.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold mb-6">Declined Events</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {declinedEvents.map((event) => (
                <Card key={event.id} className="opacity-75">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <CardTitle className="line-clamp-2 text-base">{event.title}</CardTitle>
                      <Badge className="bg-red-100 text-red-800">
                        Declined
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{event.createdByName}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>
                          {new Date(event.date).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                    </div>
                    {event.declineReason && (
                      <div className="bg-red-50 p-2 rounded text-xs">
                        <p className="font-medium text-red-900">Reason:</p>
                        <p className="text-red-700">{event.declineReason}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* No Events */}
        {events.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <Calendar className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">No events to review</h3>
              <p className="text-muted-foreground">
                All submitted events have been processed
              </p>
            </CardContent>
          </Card>
        )}

        {/* Decline Dialog */}
        <Dialog open={isDeclineDialogOpen} onOpenChange={setIsDeclineDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Decline Event</DialogTitle>
              <DialogDescription>
                Please provide a reason for declining this event. This will be visible to the user.
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <Label htmlFor="reason">Decline Reason *</Label>
              <Input
                id="reason"
                placeholder="e.g., Date already taken by another event"
                value={declineReason}
                onChange={(e) => setDeclineReason(e.target.value)}
                className="mt-2"
              />
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsDeclineDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={handleDeclineConfirm}
                disabled={!declineReason.trim()}
              >
                Decline Event
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
