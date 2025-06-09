import { useQuery } from "@tanstack/react-query";
import BottomNavigation from "../components/bottom-navigation";
import BeeLogoButton from "../components/bee-logo-button";
import Marquee from "../components/marquee";
import { spacesApi } from "../lib/api";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Clock, Users, MessageSquare } from "lucide-react";
import { Link } from "wouter";

interface BookingWithSpace {
  id: number;
  spaceId: number;
  date: string;
  startTime: string;
  endTime: string;
  numberOfPeople: number;
  description: string;
  personalMessage?: string;
  status: string;
  createdAt: string;
  space: {
    id: number;
    name: string;
    address: string;
  };
}

export default function Bookings() {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();

  const { data: bookings = [], isLoading } = useQuery<BookingWithSpace[]>({
    queryKey: ["/api/bookings/user"],
    enabled: isAuthenticated,
  });

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pb-20">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pb-20">
        <Card className="w-full max-w-md mx-4">
          <CardHeader className="text-center">
            <CardTitle>Sign In Required</CardTitle>
            <CardDescription>You need to sign in to view your bookings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button asChild className="w-full">
              <a href="/api/login">Sign In</a>
            </Button>
            <Button variant="outline" asChild className="w-full">
              <Link href="/">Browse Spaces</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 pb-20">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-2xl font-bold mb-6">My Bookings</h1>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                  <div className="h-3 bg-gray-200 rounded w-full"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Marquee />
      <div className="container mx-auto px-4 py-8" style={{paddingTop: '40px'}}>
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">My Bookings</h1>
            <Button asChild>
              <Link href="/">Book New Space</Link>
            </Button>
          </div>

          {!bookings || bookings.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <CardTitle className="text-xl mb-2">No Bookings Yet</CardTitle>
                <CardDescription className="mb-6">
                  You haven't made any bookings yet. Start exploring spaces to make your first booking!
                </CardDescription>
                <Button asChild>
                  <Link href="/">Browse Spaces</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {bookings.map((booking) => (
                <Card key={booking.id} className="overflow-hidden">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{booking.space.name}</CardTitle>
                        <CardDescription className="flex items-center mt-1">
                          <MapPin className="w-4 h-4 mr-1" />
                          {booking.space.address}
                        </CardDescription>
                      </div>
                      <Badge className={getStatusColor(booking.status)}>
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-2 text-gray-500" />
                        <span>{formatDate(booking.date)}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-2 text-gray-500" />
                        <span>{booking.startTime} - {booking.endTime}</span>
                      </div>
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-2 text-gray-500" />
                        <span>{booking.numberOfPeople} people</span>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-1">Event Description</h4>
                      <p className="text-gray-600 text-sm">{booking.description}</p>
                    </div>

                    {booking.personalMessage && (
                      <div>
                        <h4 className="font-medium mb-1 flex items-center">
                          <MessageSquare className="w-4 h-4 mr-1" />
                          Message to Host
                        </h4>
                        <p className="text-gray-600 text-sm">{booking.personalMessage}</p>
                      </div>
                    )}

                    <div className="flex justify-between items-center pt-4 border-t">
                      <p className="text-xs text-gray-500">
                        Booked on {new Date(booking.createdAt).toLocaleDateString()}
                      </p>
                      <div className="space-x-2">
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/space/${booking.spaceId}`}>View Space</Link>
                        </Button>
                        {booking.status === 'pending' && (
                          <Button variant="destructive" size="sm">
                            Cancel
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      <BottomNavigation />
      <BeeLogoButton />
    </div>
  );
}