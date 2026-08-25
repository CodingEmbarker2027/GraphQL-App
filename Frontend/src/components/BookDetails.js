import React from 'react'
import {useQuery} from '@apollo/client/react';
import {getBookQuery} from '../queries/Queries.js';

const BookDetails = ({bookID}) => {
  const { loading, error, data } = useQuery(getBookQuery, {
    variables: {id: bookID},
  });

  console.log("BookDetails data:", data);
  
  if (!bookID) return <div>No book selected...</div>;
  if (loading) return <div>Loading details...</div>;
  if (error) return <div>Error loading details</div>;
  if (!data || !data.book) return <div>No details found...</div>;

  const {book} = data;
  
  return (
    <div id="book-details">
        <h2>{book.name}</h2>
        <p>{book.genre}</p>
        <p>{book.author.name}</p>

        <p>All books by this author:</p>
        <ul className="other-books">
            {book.author.books.map((item) => (
            <li key={item.id}>{item.name}</li>
            ))}
        </ul>
    </div>
  )
}

export default BookDetails
