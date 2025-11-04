// server.js
import express from 'express';
import cors from 'cors';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@as-integrations/express5';

// 1️⃣ Define GraphQL schema (SDL)
const typeDefs = `#graphql
  type Book {
    id: ID!
    title: String!
    author: Author!
    pages: Int
  }

  type Author {
    id: ID!
    name: String!
    books: [Book!]!
  }

  type Query {
    getBook(id: ID!): Book
    getAllBooks: [Book!]!
  }

  type Mutation {
    addBook(title: String!, authorId: ID!): Book!
  }
`;

// 2️⃣ Sample in-memory data
let authors = [
  { id: '1', name: 'J.K. Rowling' },
  { id: '2', name: 'George R.R. Martin' }
];

let books = [
  { id: '1', title: 'Harry Potter and the Sorcerer\'s Stone', authorId: '1', pages: 309 },
  { id: '2', title: 'A Game of Thrones', authorId: '2', pages: 694 }
];

// 3️⃣ Resolvers
const resolvers = {
  Query: {
    getBook: (_, { id }) => books.find(book => book.id === id),
    getAllBooks: () => books
  },
  Mutation: {
    addBook: (_, { title, authorId }) => {
      const author = authors.find(a => a.id === authorId);
      if (!author) throw new Error('Author not found');

      const newBook = {
        id: String(books.length + 1),
        title,
        authorId,
        pages: null
      };
      books.push(newBook);
      return newBook;
    }
  },
  Book: {
    author: (book) => authors.find(a => a.id === book.authorId)
  },
  Author: {
    books: (author) => books.filter(b => b.authorId === author.id)
  }
};

// 4️⃣ Create Apollo Server
const server = new ApolloServer({ typeDefs, resolvers });
await server.start();

// 5️⃣ Express app and middleware
const app = express();

app.use(
  '/graphql',
  cors(),
  express.json(),
  expressMiddleware(server)
);

// 6️⃣ Start server
const PORT = 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}/graphql`);
});
