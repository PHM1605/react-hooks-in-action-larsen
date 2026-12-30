import { useUser } from "../Users/UserContext";
import Booking from "./Booking";
import { FaEdit } from "react-icons/fa";

export default function BookingDetails({booking, bookable}) {
  // to decide to show Edit Button or not
  const [user] = useUser();
  const isBooker = booking && user && (booking.bookerId === user.id); // is current selected User the owner of Booking?
  
  return (
    <div className="booking-details">
      <h2>
        Booking Details
        {/* Edit Button */}
        {isBooker && (
          <span className="controls">
            <button className="btn">
              <FaEdit />
            </button>
          </span>
        )}
      </h2>
      
      {booking ? (
        <Booking booking={booking} bookable={bookable} />
      ) : (
        <div className="booking-details-fields">
          <p>Select a booking or a booking slot.</p>
        </div>
      )}
    </div>
  )
}