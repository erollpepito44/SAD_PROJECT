import { useState, useEffect } from "react";
import { Link } from "react-router";
import { Calendar, MapPin, Ticket, Download, Mail, CheckCircle, XCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import { Booking } from "../data/events";
import { toast } from "sonner";

export default function MyBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    const storedBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    setBookings(storedBookings);
  }, []);

  const handleCancelBooking = (bookingId: string) => {
    const updatedBookings = bookings.map((booking) =>
      booking.id === bookingId ? { ...booking, status: 'cancelled' as const } : booking
    );
    setBookings(updatedBookings);
    localStorage.setItem('bookings', JSON.stringify(updatedBookings));
    toast.success("Booking cancelled successfully");
  };

  const handleDownloadTicket = (booking: Booking) => {
    toast.success("Ticket download started");
    // In a real app, this would trigger a PDF download
  };

  const handleEmailTicket = (booking: Booking) => {
    toast.success("Ticket sent to your email");
    // In a real app, this would send an email
  };

  if (bookings.length === 0) {
    return (
      <div className="min-h-screen py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-md mx-auto text-center">
            <div className="text-6xl mb-4">🎫</div>
            <h2 className="text-2xl font-bold mb-2">No Bookings Yet</h2>
            <p className="text-muted-foreground mb-6">
              You haven't booked any events yet. Start exploring amazing events!
            </p>
            <Link to="/events">
              <Button size="lg">
                <Calendar className="mr-2 h-5 w-5" />
                Browse Events
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const upcomingBookings = bookings.filter(
    (b) => b.status === 'confirmed' && new Date(b.eventDate) >= new Date()
  );
  const pastBookings = bookings.filter(
    (b) => b.status === 'confirmed' && new Date(b.eventDate) < new Date()
  );
  const cancelledBookings = bookings.filter((b) => b.status === 'cancelled');

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">My Bookings</h1>
          <p className="text-muted-foreground">
            Manage your event bookings and tickets
          </p>
        </div>

        {/* Upcoming Bookings */}
        {upcomingBookings.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Upcoming Events</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {upcomingBookings.map((booking) => {
                const eventDate = new Date(booking.eventDate);
                const formattedDate = eventDate.toLocaleDateString('en-US', {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                });

                return (
                  <Card key={booking.id}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg mb-1 line-clamp-2">
                            {booking.eventTitle}
                          </h3>
                          <Badge variant="secondary" className="bg-green-100 text-green-800">
                            <CheckCircle className="mr-1 h-3 w-3" />
                            Confirmed
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2 text-sm">
                        <div className="flex items-start gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground mt-0.5" />
                          <div>
                            <p className="text-muted-foreground">
                              {formattedDate} • {booking.eventTime}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                          <p className="text-muted-foreground">{booking.venue}</p>
                        </div>
                        <div className="flex items-start gap-2">
                          <Ticket className="h-4 w-4 text-muted-foreground mt-0.5" />
                          <p className="text-muted-foreground">
                            {booking.tickets} {booking.tickets === 1 ? 'ticket' : 'tickets'}
                          </p>
                        </div>
                      </div>

                      <Separator />

                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-sm text-muted-foreground">Total Paid</p>
                          <p className="text-xl font-bold">${booking.totalPrice.toFixed(2)}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-muted-foreground">Booking ID</p>
                          <p className="text-xs font-mono">{booking.id}</p>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="flex flex-col gap-2">
                      <div className="flex gap-2 w-full">
                        <Button
                          variant="outline"
                          className="flex-1"
                          onClick={() => handleDownloadTicket(booking)}
                        >
                          <Download className="mr-2 h-4 w-4" />
                          Download
                        </Button>
                        <Button
                          variant="outline"
                          className="flex-1"
                          onClick={() => handleEmailTicket(booking)}
                        >
                          <Mail className="mr-2 h-4 w-4" />
                          Email
                        </Button>
                      </div>
                      <Button
                        variant="ghost"
                        className="w-full text-destructive hover:text-destructive"
                        onClick={() => handleCancelBooking(booking.id)}
                      >
                        Cancel Booking
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          </section>
        )}

        {/* Past Bookings */}
        {pastBookings.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Past Events</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {pastBookings.map((booking) => {
                const eventDate = new Date(booking.eventDate);
                const formattedDate = eventDate.toLocaleDateString('en-US', {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                });

                return (
                  <Card key={booking.id} className="opacity-75">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg mb-1 line-clamp-2">
                            {booking.eventTitle}
                          </h3>
                          <Badge variant="secondary">Completed</Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2 text-sm">
                        <div className="flex items-start gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground mt-0.5" />
                          <p className="text-muted-foreground">
                            {formattedDate} • {booking.eventTime}
                          </p>
                        </div>
                        <div className="flex items-start gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                          <p className="text-muted-foreground">{booking.venue}</p>
                        </div>
                        <div className="flex items-start gap-2">
                          <Ticket className="h-4 w-4 text-muted-foreground mt-0.5" />
                          <p className="text-muted-foreground">
                            {booking.tickets} {booking.tickets === 1 ? 'ticket' : 'tickets'}
                          </p>
                        </div>
                      </div>

                      <Separator />

                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-sm text-muted-foreground">Total Paid</p>
                          <p className="text-xl font-bold">${booking.totalPrice.toFixed(2)}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>
        )}

        {/* Cancelled Bookings */}
        {cancelledBookings.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold mb-6">Cancelled Bookings</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {cancelledBookings.map((booking) => {
                const eventDate = new Date(booking.eventDate);
                const formattedDate = eventDate.toLocaleDateString('en-US', {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                });

                return (
                  <Card key={booking.id} className="opacity-60">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg mb-1 line-clamp-2">
                            {booking.eventTitle}
                          </h3>
                          <Badge variant="secondary" className="bg-red-100 text-red-800">
                            <XCircle className="mr-1 h-3 w-3" />
                            Cancelled
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2 text-sm">
                        <div className="flex items-start gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground mt-0.5" />
                          <p className="text-muted-foreground">
                            {formattedDate} • {booking.eventTime}
                          </p>
                        </div>
                        <div className="flex items-start gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                          <p className="text-muted-foreground">{booking.venue}</p>
                        </div>
                      </div>

                      <Separator />

                      <div className="bg-muted p-3 rounded-lg text-sm">
                        <p className="text-muted-foreground">
                          Refund of ${booking.totalPrice.toFixed(2)} will be processed within 5-7 business days
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
