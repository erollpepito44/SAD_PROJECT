import { Link } from "react-router";
import { Search, TrendingUp, Shield, Zap } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { EventCard } from "../components/EventCard";
import { events } from "../data/events";

export default function Home() {
  const featuredEvents = events.filter((event) => event.featured);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-gradient-to-br from-primary/10 via-background to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Discover Amazing Events Near You
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Book tickets to concerts, sports, conferences, and more. Your next unforgettable experience awaits.
            </p>
            
            {/* Search Bar */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto mb-8">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search for events, artists, venues..."
                  className="pl-10 h-12"
                />
              </div>
              <Link to="/events">
                <Button size="lg" className="w-full sm:w-auto h-12 px-8">
                  Search Events
                </Button>
              </Link>
            </div>

            {/* Quick Categories */}
            <div className="flex flex-wrap justify-center gap-2">
              {['Music', 'Sports', 'Conference', 'Comedy', 'Food', 'Art'].map((category) => (
                <Link key={category} to={`/events?category=${category}`}>
                  <Button variant="outline" size="sm">
                    {category}
                  </Button>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">Featured Events</h2>
              <p className="text-muted-foreground">Don't miss out on these popular events</p>
            </div>
            <Link to="/events">
              <Button variant="outline">View All</Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-2">Why Choose EventHub?</h2>
            <p className="text-muted-foreground">The easiest way to discover and book events</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Easy Discovery</h3>
              <p className="text-sm text-muted-foreground">
                Find events that match your interests with our powerful search and filters
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Instant Booking</h3>
              <p className="text-sm text-muted-foreground">
                Book your tickets in seconds with our streamlined checkout process
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Secure & Safe</h3>
              <p className="text-sm text-muted-foreground">
                Your bookings and payment information are protected with industry-leading security
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-2">Browse by Category</h2>
            <p className="text-muted-foreground">Explore events that interest you</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {[
              { name: 'Music', icon: '🎵', count: events.filter(e => e.category === 'Music').length },
              { name: 'Sports', icon: '⚽', count: events.filter(e => e.category === 'Sports').length },
              { name: 'Conference', icon: '💼', count: events.filter(e => e.category === 'Conference').length },
              { name: 'Comedy', icon: '🎭', count: events.filter(e => e.category === 'Comedy').length },
              { name: 'Food', icon: '🍔', count: events.filter(e => e.category === 'Food').length },
              { name: 'Art', icon: '🎨', count: events.filter(e => e.category === 'Art').length },
              { name: 'Workshop', icon: '📚', count: events.filter(e => e.category === 'Workshop').length },
              { name: 'Nightlife', icon: '🌙', count: events.filter(e => e.category === 'Nightlife').length },
            ].map((category) => (
              <Link
                key={category.name}
                to={`/events?category=${category.name}`}
                className="border rounded-lg p-6 hover:shadow-md transition-shadow hover:border-primary"
              >
                <div className="text-4xl mb-2">{category.icon}</div>
                <h3 className="font-semibold mb-1">{category.name}</h3>
                <p className="text-sm text-muted-foreground">{category.count} events</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Experience Something Amazing?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of event-goers and start booking today
          </p>
          <Link to="/events">
            <Button size="lg" variant="secondary" className="h-12 px-8">
              <TrendingUp className="mr-2 h-5 w-5" />
              Explore All Events
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
