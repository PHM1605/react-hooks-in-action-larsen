import BookablesList from "./BookablesList";
import BookableDetails from "./BookableDetails";

import reducer from "./reducer";
import { Fragment, useReducer } from "react";

const initialState = {
  group: "Rooms",
  bookableIndex: 0,
  bookables: [],
  isLoading: true,
  error: false,
}

export default function BookablesView() {
  const [state, dispatch] = useReducer(reducer, initialState);
  
  // derive the selected bookable from state
  const bookablesInGroup = state.bookables.filter(
    b => b.group === state.group 
  );
  const bookable = bookablesInGroup[state.bookableIndex];
  
  return (
    <Fragment>
      <BookablesList state={state} dispatch={dispatch} />
      <BookableDetails bookable={bookable} />
    </Fragment>
  )
}