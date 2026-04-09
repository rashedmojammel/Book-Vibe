import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";
import Homepage from "../Pages/Homepage/Homepage";
import Books from "../Pages/book/Books";
import ErrorPage from "../ErrorPage/ErrorPage";
import BooksDetails from "../Pages/BookDetails.jsx/BooksDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children : [
      {
        index : true,
        element : <Homepage></Homepage>
      },
      {
        path : "/books",
        Component : Books,
      },
      {
        path : "/booksdetails/:bookId",
        Component : BooksDetails,
        loader : () => fetch(`/booksData.json`)
      },
     
    ],
    errorElement : <ErrorPage></ErrorPage>
  },
]);