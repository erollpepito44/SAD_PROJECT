import { Outlet, Link, useLocation, useNavigate } from "react-router";
import { Calendar, LogOut, Shield, Plus } from "lucide-react";
import { Button } from "../components/ui/button";
import { useAuth } from "../context/AuthContext";
import { useEffect } from "react";

export default function Root() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, isAdmin } = useAuth();

  useEffect(() => {
    // Redirect to login if not authenticated and not on login page
    if (!user && location.pathname !== '/') {
      navigate('/');
    }
  }, [user, location.pathname, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      {user && (
        <header className="border-b sticky top-0 bg-background z-50">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <Link to="/dashboard" className="flex items-center gap-2">
                <div className="bg-primary rounded-lg p-2">
                  <Calendar className="h-6 w-6 text-primary-foreground" />
                </div>
                <span className="font-semibold text-xl">Event Manager</span>
              </Link>

              {/* Navigation */}
              <nav className="flex items-center gap-4">
                <Link to="/dashboard">
                  <Button variant={location.pathname === '/dashboard' ? 'default' : 'ghost'}>
                    My Events
                  </Button>
                </Link>
                <Link to="/create-event">
                  <Button variant={location.pathname === '/create-event' ? 'default' : 'ghost'}>
                    <Plus className="mr-2 h-4 w-4" />
                    Create Event
                  </Button>
                </Link>
                {isAdmin && (
                  <Link to="/admin">
                    <Button variant={location.pathname === '/admin' ? 'default' : 'ghost'}>
                      <Shield className="mr-2 h-4 w-4" />
                      Admin Panel
                    </Button>
                  </Link>
                )}
              </nav>

              {/* User Info & Logout */}
              <div className="flex items-center gap-4">
                <div className="text-right hidden md:block">
                  <p className="text-sm font-medium">{user.name}</p>
                  <p className="text-xs text-muted-foreground">{user.role}</p>
                </div>
                <Button variant="outline" onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </Button>
              </div>
            </div>
          </div>
        </header>
      )}

      {/* Main Content */}
      <main>
        <Outlet />
      </main>
    </div>
  );
}
