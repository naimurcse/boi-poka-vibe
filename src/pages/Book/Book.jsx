const Book = ({ book }) => {
  console.log(book);
  return (
    <div>
      <h1>Book: {book.bookName}</h1>
    </div>
  );
};

export default Book;
