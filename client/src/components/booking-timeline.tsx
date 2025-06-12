import { format, parseISO, isPast, isFuture } from "date-fns";
import { Clock, MapPin, Users, CheckCircle, XCircle, AlertCircle } from "lucide-react";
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
  equipment?: string;
  status: string;
  totalPrice?: string;
  createdAt: string;
  updatedAt: string;
  space: {
    id: number;
    name: string;
    address: string;
    pricePerHour: string;
  };
}

interface BookingTimelineProps {
  bookings: BookingWithSpace[];
}

export default function BookingTimeline({ bookings }: BookingTimelineProps) {
  // Sort bookings by date and time, most recent first
  const sortedBookings = [...bookings].sort((a, b) => {
    const dateA = new Date(`${a.date}T${a.startTime}`);
    const dateB = new Date(`${b.date}T${b.startTime}`);
    return dateB.getTime() - dateA.getTime();
  });

  // Group bookings into past and upcoming
  const upcomingBookings = sortedBookings.filter(booking => {
    const bookingDate = new Date(`${booking.date}T${booking.startTime}`);
    return isFuture(bookingDate);
  });

  const pastBookings = sortedBookings.filter(booking => {
    const bookingDate = new Date(`${booking.date}T${booking.startTime}`);
    return isPast(bookingDate);
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case "pending":
        return <AlertCircle className="w-5 h-5 text-yellow-600" />;
      case "cancelled":
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return <AlertCircle className="w-5 h-5 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "border-green-500 bg-green-50 dark:bg-green-900/20";
      case "pending":
        return "border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20";
      case "cancelled":
        return "border-red-500 bg-red-50 dark:bg-red-900/20";
      default:
        return "border-gray-500 bg-gray-50 dark:bg-gray-900/20";
    }
  };

  const formatBookingDate = (date: string, startTime: string, endTime: string) => {
    try {
      const bookingDate = parseISO(date);
      return {
        date: format(bookingDate, "MMM dd, yyyy"),
        day: format(bookingDate, "EEEE"),
        time: `${startTime} - ${endTime}`
      };
    } catch (error) {
      return {
        date: date,
        day: "",
        time: `${startTime} - ${endTime}`
      };
    }
  };

  const BookingCard = ({ booking, isUpcoming }: { booking: BookingWithSpace; isUpcoming: boolean }) => {
    const { date, day, time } = formatBookingDate(booking.date, booking.startTime, booking.endTime);
    const statusColor = getStatusColor(booking.status);

    return (
      <div className={`border-2 ${statusColor} p-4 mb-4 relative`}>
        {/* Status indicator */}
        <div className="absolute top-4 right-4 flex items-center gap-2">
          {getStatusIcon(booking.status)}
          <span className="text-sm font-medium capitalize">{booking.status}</span>
        </div>

        {/* Main content */}
        <div className="pr-24">
          {isUpcoming ? (
            <Link href={`/current-booking/${booking.id}`}>
              <h3 className="text-lg font-medium text-black dark:text-white hover:underline cursor-pointer">
                {booking.space.name}
              </h3>
            </Link>
          ) : (
            <Link href={`/space/${booking.spaceId}`}>
              <h3 className="text-lg font-medium text-black dark:text-white hover:underline cursor-pointer">
                {booking.space.name}
              </h3>
            </Link>
          )}
          
          <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400 mt-1">
            <MapPin className="w-4 h-4" />
            <span>{booking.space.address}</span>
          </div>

          {/* Date and time */}
          <div className="mt-3 space-y-1">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-gray-600 dark:text-gray-400" />
              <span className="font-medium">{date}</span>
              <span className="text-gray-600 dark:text-gray-400">({day})</span>
            </div>
            <div className="ml-6 text-sm text-gray-600 dark:text-gray-400">
              {time}
            </div>
          </div>

          {/* People count */}
          <div className="flex items-center gap-2 mt-2">
            <Users className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            <span className="text-sm">{booking.numberOfPeople} people</span>
          </div>

          {/* Description */}
          <div className="mt-3">
            <p className="text-sm text-gray-700 dark:text-gray-300">{booking.description}</p>
          </div>

          {/* Equipment if specified */}
          {booking.equipment && (
            <div className="mt-2">
              <span className="text-xs text-gray-600 dark:text-gray-400">Equipment: </span>
              <span className="text-xs">{booking.equipment}</span>
            </div>
          )}

          {/* Personal message if specified */}
          {booking.personalMessage && (
            <div className="mt-2">
              <span className="text-xs text-gray-600 dark:text-gray-400">Message: </span>
              <span className="text-xs italic">{booking.personalMessage}</span>
            </div>
          )}

          {/* Price */}
          {booking.totalPrice && (
            <div className="mt-3 pt-2 border-t border-gray-200 dark:border-gray-700">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Total Price:</span>
                <span className="font-medium">€{parseFloat(booking.totalPrice).toFixed(2)}</span>
              </div>
            </div>
          )}

          {/* Booking created date */}
          <div className="mt-2 text-xs text-gray-500 dark:text-gray-500">
            Booked on {format(parseISO(booking.createdAt), "MMM dd, yyyy 'at' HH:mm")}
          </div>
        </div>
      </div>
    );
  };

  if (bookings.length === 0) {
    return (
      <div className="text-center py-12">
        <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-600 dark:text-gray-400 mb-2">No bookings yet</h3>
        <p className="text-sm text-gray-500 dark:text-gray-500">
          Start exploring spaces and make your first booking!
        </p>
        <Link href="/">
          <button className="citybee-button px-6 py-2 mt-4">Browse Spaces</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Upcoming bookings */}
      {upcomingBookings.length > 0 && (
        <div>
          <h2 className="text-xl font-medium text-black dark:text-white mb-4 border-b border-black dark:border-white pb-2">
            Upcoming Bookings ({upcomingBookings.length})
          </h2>
          {upcomingBookings.map(booking => (
            <BookingCard key={booking.id} booking={booking} isUpcoming={true} />
          ))}
        </div>
      )}

      {/* Past bookings */}
      {pastBookings.length > 0 && (
        <div>
          <h2 className="text-xl font-medium text-black dark:text-white mb-4 border-b border-black dark:border-white pb-2">
            Past Bookings ({pastBookings.length})
          </h2>
          {pastBookings.map(booking => (
            <BookingCard key={booking.id} booking={booking} isUpcoming={false} />
          ))}
        </div>
      )}
    </div>
  );
}