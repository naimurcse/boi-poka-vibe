// import { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import Books from "../Books/Books";

const Home = () => {
  // const [allBooks, setAllBooks] = useState([]);
  // useEffect(() => {
  //   fetch("booksData.json")
  //     .then((res) => res.json())
  //     .then((data) => setAllBooks(data));
  // }, []);

  const allBooks = useLoaderData();
  // console.log(allBooks);
  return (
    <div>
      <Books allBooks={allBooks}></Books>
    </div>
  );
};

export default Home;
