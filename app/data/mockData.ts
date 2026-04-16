export interface User {
  id: string;
  email: string;
  password: string;
  role: 'admin' | 'user';
  name: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  createdBy: string;
  createdByName: string;
  status: 'pending' | 'approved' | 'declined';
  declineReason?: string;
}

// Mock users (in a real app, this would be in a database)
export const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@event.com',
    password: 'admin123',
    role: 'admin',
    name: 'Admin User'
  },
  {
    id: '2',
    email: 'user@event.com',
    password: 'user123',
    role: 'user',
    name: 'John Doe'
  }
];

// Initialize events in localStorage if not exists
export const initializeStorage = () => {
  if (!localStorage.getItem('events')) {
    const initialEvents: Event[] = [
      {
        id: '1',
        title: 'Company Meeting',
        description: 'Monthly team meeting',
        date: '2026-05-15',
        time: '10:00',
        location: 'Conference Room A',
        createdBy: '2',
        createdByName: 'John Doe',
        status: 'approved'
      }
    ];
    localStorage.setItem('events', JSON.stringify(initialEvents));
  }
};
