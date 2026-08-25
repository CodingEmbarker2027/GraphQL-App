import React, {useState} from 'react';
import {useQuery} from '@apollo/client/react';
import {getBooksQuery} from '../queries/Queries.js';
import BookDetails from './BookDetails.js';

const BookList = () => {
  const {loading, error, data} = useQuery(getBooksQuery);
  const [selected, setSelected] = useState(null);

  if (loading) return <div>Loading books...</div>;
  if (error) return <div>Error loading books</div>;

  return (
    <div>
      <ul id="book-list">
        {data.books.map(book => (
          <li key={book.id} onClick={() => setSelected(book.id)}>{book.name}</li>
        ))}
      </ul>
      <BookDetails bookID={selected}></BookDetails>
    </div>
  )
}

export default BookList

