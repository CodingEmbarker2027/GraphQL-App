const express = require('express');
const {ApolloServer} = require('apollo-server');
const {PubSub} = require('graphql-subscriptions');
const typeDefs = require('./graphql/typeDefs.js');
const resolvers = require('./graphql/resolvers.js');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

app.use(cors());

require('dotenv').config();
const port = process.env.PORT || 8080;
const MongoDB = process.env.MONGO_URI;

const pubsub = new PubSub();

const server = new ApolloServer({
    typeDefs,
    resolvers,
    context: ({req}) => ({req, pubsub})
});

mongoose.connect(MongoDB)
    .then(() => {
        console.log("Connected to Database");
        return server.listen({port})
    })
    .catch((error) => {
        console.error(error);
    })


