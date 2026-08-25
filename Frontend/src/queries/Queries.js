import gql from 'graphql-tag';

export const getBooksQuery = gql`
    {
        books{
            name
            id
        }
    }
`;

export const getAuthorsQuery = gql`
    {
        authors{
            name
            id
        }
    }
`;

export const addBookMutation = gql`
  mutation addBook($name: String!, $genre: String!, $authorID: ID!) {
    addBook(name: $name, genre: $genre, authorID: $authorID) {
      id
      name
    }
  }
`;

export const getBookQuery = gql`
    query($id: ID!){
        book(id: $id){
            id
            name
            genre
            author{
                id
                name
                age
                books{
                    name
                    id
                }
            }
        }
    }
`;