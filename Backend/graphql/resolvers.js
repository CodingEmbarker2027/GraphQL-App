const Book = require('../models/bookModel.js');
const Author = require('../models/authorModel.js');

module.exports = {
  Query: {
    book: (_, args) => Book.findById(args.id).exec(),
    author: (_, args) => Author.findById(args.id).exec(),
    books: () => Book.find({}).exec(),
    authors: () => Author.find({}).exec()
  },
  Book: {
    author: (parent) => Author.findById(parent.authorID).exec()
  },
  Author: {
    books: (parent) => Book.find({authorID: parent.id}).exec()
  },
  Mutation: {
    addAuthor: (_, args) => {
      const author = new Author({
        name: args.name,
        age: args.age
      });
      return author.save();
    },
    addBook: (_, args) => {
      const book = new Book({
        name: args.name,
        genre: args.genre,
        authorID: args.authorID
      });
      return book.save();
    }
  }
};
