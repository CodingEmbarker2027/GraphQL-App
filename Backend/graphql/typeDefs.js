const gql = require('graphql-tag');

module.exports = gql`
  type Book {
    id: ID!
    name: String!
    genre: String!
    author: Author!
  }

  type Author {
    id: ID!
    name: String!
    age: Int!
    books: [Book]!
  }

  type Query {
    book(id: ID!): Book
    author(id: ID!): Author
    books: [Book]
    authors: [Author]
  }

  type Mutation{
    addAuthor(name: String!, age: Int!): Author!
    addBook(name: String!, genre: String!, authorID: ID!): Book!
  }
`;
