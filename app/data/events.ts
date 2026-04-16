export interface Event {
  id: string;
  title: string;
  description: string;
  category: 'Music' | 'Sports' | 'Conference' | 'Comedy' | 'Food' | 'Art' | 'Workshop' | 'Nightlife';
  date: string;
  time: string;
  venue: string;
  location: string;
  price: number;
  image: string;
  availableTickets: number;
  featured: boolean;
  organizer: string;
}

export const events: Event[] = [
  {
    id: '1',
    title: 'Summer Music Festival 2026',
    description: 'Join us for an unforgettable night of live music featuring top artists from around the world. Experience incredible performances, food trucks, and an amazing atmosphere under the stars.',
    category: 'Music',
    date: '2026-06-15',
    time: '18:00',
    venue: 'City Park Amphitheater',
    location: 'Los Angeles, CA',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1672841821756-fc04525771c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwY3Jvd2QlMjBtdXNpYyUyMGZlc3RpdmFsfGVufDF8fHx8MTc3NjMxODM2OXww&ixlib=rb-4.1.0&q=80&w=1080',
    availableTickets: 2500,
    featured: true,
    organizer: 'Music Events Inc.'
  },
  {
    id: '2',
    title: 'Tech Innovation Summit',
    description: 'Connect with industry leaders and discover the latest innovations in technology. Network with professionals and attend workshops on AI, blockchain, and more.',
    category: 'Conference',
    date: '2026-05-20',
    time: '09:00',
    venue: 'Convention Center',
    location: 'San Francisco, CA',
    price: 299.00,
    image: 'https://images.unsplash.com/photo-1762968269894-1d7e1ce8894e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNvbmZlcmVuY2UlMjBwcmVzZW50YXRpb258ZW58MXx8fHwxNzc2MjI0MjkwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    availableTickets: 500,
    featured: true,
    organizer: 'TechConf Global'
  },
  {
    id: '3',
    title: 'Championship Finals',
    description: 'Witness the ultimate showdown in this season\'s championship finals. Watch world-class athletes compete for the title in an electrifying atmosphere.',
    category: 'Sports',
    date: '2026-07-10',
    time: '19:30',
    venue: 'National Stadium',
    location: 'New York, NY',
    price: 150.00,
    image: 'https://images.unsplash.com/photo-1771344159298-3a6a5b704c97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBzdGFkaXVtJTIwZXZlbnR8ZW58MXx8fHwxNzc2MzEwNTgwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    availableTickets: 8000,
    featured: true,
    organizer: 'Sports League Official'
  },
  {
    id: '4',
    title: 'Comedy Night Live',
    description: 'Laugh until your sides hurt with some of the best comedians in the business. An evening of stand-up comedy you won\'t want to miss!',
    category: 'Comedy',
    date: '2026-05-05',
    time: '20:00',
    venue: 'The Laugh Factory',
    location: 'Chicago, IL',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1776022735598-f9f312d1d977?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21lZHklMjBzaG93JTIwdGhlYXRlcnxlbnwxfHx8fDE3NzYzMTgzNzF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    availableTickets: 300,
    featured: false,
    organizer: 'Comedy Central Events'
  },
  {
    id: '5',
    title: 'International Food Festival',
    description: 'Taste the world in one place! Sample cuisine from over 40 countries, watch cooking demonstrations, and enjoy live entertainment.',
    category: 'Food',
    date: '2026-06-01',
    time: '11:00',
    venue: 'Waterfront Plaza',
    location: 'Seattle, WA',
    price: 25.00,
    image: 'https://images.unsplash.com/photo-1760026759916-16e48b34cee5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZmVzdGl2YWwlMjBvdXRkb29yfGVufDF8fHx8MTc3NjMxODM3MXww&ixlib=rb-4.1.0&q=80&w=1080',
    availableTickets: 5000,
    featured: false,
    organizer: 'Culinary Adventures'
  },
  {
    id: '6',
    title: 'Modern Art Exhibition',
    description: 'Explore contemporary art from emerging and established artists. Interactive installations, guided tours, and artist talks included.',
    category: 'Art',
    date: '2026-05-15',
    time: '10:00',
    venue: 'Metropolitan Art Gallery',
    location: 'Boston, MA',
    price: 20.00,
    image: 'https://images.unsplash.com/photo-1719935115623-4857df23f3c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBnYWxsZXJ5JTIwZXhoaWJpdGlvbnxlbnwxfHx8fDE3NzYyODYwNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    availableTickets: 800,
    featured: false,
    organizer: 'Arts Council'
  },
  {
    id: '7',
    title: 'Digital Marketing Workshop',
    description: 'Learn cutting-edge digital marketing strategies from industry experts. Hands-on sessions covering SEO, social media, and content marketing.',
    category: 'Workshop',
    date: '2026-05-25',
    time: '09:30',
    venue: 'Business Innovation Hub',
    location: 'Austin, TX',
    price: 199.00,
    image: 'https://images.unsplash.com/photo-1759456629213-3db5a7bb53ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3Jrc2hvcCUyMHNlbWluYXIlMjBsZWFybmluZ3xlbnwxfHx8fDE3NzYzMTgzNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    availableTickets: 150,
    featured: false,
    organizer: 'Marketing Pro Academy'
  },
  {
    id: '8',
    title: 'Saturday Night Live DJ Session',
    description: 'Dance the night away with world-renowned DJs spinning the hottest tracks. VIP tables available with bottle service.',
    category: 'Nightlife',
    date: '2026-05-02',
    time: '22:00',
    venue: 'Club Neon',
    location: 'Miami, FL',
    price: 60.00,
    image: 'https://images.unsplash.com/photo-1709131407822-84a466b130c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuaWdodGNsdWIlMjBwYXJ0eSUyMGV2ZW50fGVufDF8fHx8MTc3NjMxODM3Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    availableTickets: 600,
    featured: false,
    organizer: 'Nightlife Productions'
  }
];

export interface Booking {
  id: string;
  eventId: string;
  eventTitle: string;
  eventDate: string;
  eventTime: string;
  venue: string;
  tickets: number;
  totalPrice: number;
  bookingDate: string;
  status: 'confirmed' | 'cancelled';
}
