import React from 'react';
import BookList from './components/BookList.js';
import AddBook from './components/AddBook.js';
import {ApolloClient, InMemoryCache, createHttpLink} from '@apollo/client';
import {ApolloProvider} from '@apollo/client/react';

const client = new ApolloClient({
  link: createHttpLink({
    uri: 'http://localhost:8080'
  }),
  cache: new InMemoryCache()
});

const App = (props) => {
  return (
    <ApolloProvider client={client}>
      <div id="main">
        <h1>Connor's TTU Library</h1>
        <BookList></BookList>
        <AddBook></AddBook>
      </div>
    </ApolloProvider>
  )
}

export default App

