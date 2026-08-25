import React, {useState} from 'react';
import {useQuery, useMutation} from '@apollo/client/react';
import {getAuthorsQuery, getBooksQuery, addBookMutation} from '../queries/Queries.js';

const AddBook = () => {
  const { loading, error, data } = useQuery(getAuthorsQuery);
  const [addBook] = useMutation(addBookMutation);

  const [name, setName] = useState('');
  const [genre, setGenre] = useState('');
  const [authorID, setAuthorID] = useState('');
  
  const submitForm = (e) => {
    e.preventDefault();

    addBook({
      variables: {
        name,
        genre,
        authorID
      },
      refetchQueries: () => [
        {query: getBooksQuery}
      ]
    });
  };

  return (
    <form id="add-book" onSubmit={submitForm}>
        <div className="field">
            <label>Book Name:</label>
            <input type="text" onChange={(e) => setName(e.target.value)}/>
        </div>
        <div className="field">
            <label>Genre:</label>
            <input type="text" onChange={(e) => setGenre(e.target.value)}/>
        </div>
        <div className="field">
            <label>Author:</label>
            <select onChange={(e) => setAuthorID(e.target.value)}>
                <option>Select author</option>
                {loading && <option disabled>Loading authors...</option>}
                {error && <option disabled>Error loading authors</option>}
                {data &&
                    data.authors.map((author) => (
                        <option key={author.id} value={author.id}>
                            {author.name}
                        </option>
                    ))}
            </select>
        </div>
        <button>+</button>
    </form>
  )
}

export default AddBook
