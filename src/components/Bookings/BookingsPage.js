import WeekPicker from "./WeekPicker";

export default function BookingsPage() {
  return (
    <main className="bookings-page">
      <p>Bookings</p>
      {/* WeekPicker with the current Date */}
      <WeekPicker date={new Date()} /> 
    </main>
  )
}