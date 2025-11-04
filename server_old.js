// server.js
import express from 'express';
import cors from 'cors';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@as-integrations/express5';

// 1️⃣ Define GraphQL schema
const typeDefs = `#graphql
  type Query {
    hello: String
  }
`;

// 2️⃣ Define resolvers
const resolvers = {
  Query: {
    hello: () => 'Hello, GraphQL world!',
  },
};

// 3️⃣ Create Apollo Server instance
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

// 4️⃣ Start Apollo server (async)
await server.start();

// 5️⃣ Create Express app
const app = express();

// 6️⃣ Apply middleware
app.use(
  '/graphql',
  cors(),
  express.json(),
  expressMiddleware(server)
);

// 7️⃣ Start HTTP server
const PORT = 4000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}/graphql`);
});
