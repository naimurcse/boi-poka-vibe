import { Suspense } from "react";
import Book from "../Book/Book";

const Books = ({ allBooks }) => {
  return (
    <div>
      <h2>We are Books</h2>
      <Suspense fallback={<span>Loading.....</span>}>
        {allBooks.map((book) => (
          <Book key={book.bookId} book={book}></Book>
        ))}
      </Suspense>
    </div>
  );
};

export default Books;
