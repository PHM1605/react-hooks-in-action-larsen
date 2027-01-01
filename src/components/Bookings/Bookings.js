import { useState, useEffect } from "react"
import weekReducer from "./weekReducer";
import { getWeek, shortISO } from "../../utils/date-wrangler";
import WeekPicker from "./WeekPicker";
import BookingsGrid from "./BookingsGrid";
import BookingDetails from "./BookingDetails";
import { useBookings, useBookingsParams } from "./bookingHooks";

export default function Bookings({bookable}) {
  const [booking, setBooking] = useState(null);
  const {date} = useBookingsParams();
  const week = getWeek(date);
  const weekStart = shortISO(week.start);

  const {bookings} = useBookings(bookable?.id, week.start, week.end);
  const selectedBooking = bookings?.[booking?.session]?.[booking.date];

  // When User navigates => erase Booking
  useEffect(() => {
    setBooking(null);
  }, [bookable, weekStart])
    
  return (
    <div className="bookings">
      {/* Week Picker and Bookings Grid on left side */}
      <div>
        <WeekPicker />
        <BookingsGrid week={week} bookable={bookable} booking={booking} setBooking={setBooking} />
      </div>
      {/* Booking Details on right side */}
      <BookingDetails booking={selectedBooking} bookable={bookable} />
    </div>
  )
}