import { useReducer, useState } from "react"
import weekReducer from "./weekReducer";
import { getWeek } from "../../utils/date-wrangler";
import WeekPicker from "./WeekPicker";
import BookingsGrid from "./BookingsGrid";
import BookingDetails from "./BookingDetails";

export default function Bookings({bookable}) {
  // getWeek(new Date()): get Week Object from today
  const [week, dispatch] = useReducer(weekReducer, new Date(), getWeek);
  const [booking, setBooking] = useState(null);
  
  return (
    <div className="bookings">
      {/* Week Picker and Bookings Grid on left side */}
      <div>
        <WeekPicker dispatch={dispatch} />
        <BookingsGrid week={week} bookable={bookable} booking={booking} setBooking={setBooking} />
      </div>
      {/* Booking Details on right side */}
      <BookingDetails booking={booking} bookable={bookable} />
    </div>
  )
}