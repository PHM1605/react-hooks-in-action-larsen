import { Fragment } from "react/jsx-runtime";

export default function Booking({booking, bookable}) {
  // booking: {session, date, bookableId, title, bookerId, id}
  const {title, date, session, notes} = booking; // "notes": optional
  
  return (
    <div className="booking-details-fields">
      <label>Title</label>
      <p>{title}</p>
      
      <label>Bookable</label>
      <p>{bookable.title}</p>
      
      <label>Booking Date</label>
      <p>{(new Date(date)).toDateString()}</p>
      
      <label>Session</label>
      <p>{session}</p>
      
      {notes && (
        <Fragment>
          <label>Notes</label>
          <p>{notes}</p>
        </Fragment>
      )}
    </div>
  )
}