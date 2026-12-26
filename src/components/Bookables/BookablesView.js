import { useState, Fragment } from "react";
import BookablesList from "./BookablesList";
import BookableDetails from "./BookableDetails";

export default function BookablesView() {
  // bookable: {id, group, title, notes, days, sessions}
  const [bookable, setBookable] = useState();
  return (
    <Fragment>
      <BookablesList bookable={bookable} setBookable={setBookable} />
      <BookableDetails bookable={bookable} />
    </Fragment>
  )
}