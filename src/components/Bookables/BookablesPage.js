import { Route, Routes } from "react-router-dom";
import BookableEdit from "./BookableEdit";
import BookableNew from "./BookableNew";
import BookablesView from "./BookablesView";

export default function BookablesPage() {
  return (
    <Routes>
      <Route path=":id" element={<BookablesView />} />
      <Route index element={<BookablesView />} />
      <Route path=":id/edit" element={<BookableEdit />} />
      <Route path="new" element={<BookableNew />} />
    </Routes>
  )
}