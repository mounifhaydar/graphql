const express = require('express');
const graphqlHTTP = require('express-graphql');
const schema = require('./schema/schema');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const app = express();

// allow cross-origin requests
app.use(cors());

// build Mongo URI (use env vars in production)
const user = encodeURIComponent(process.env.MONGO_USER || 'mounifdev_db_user');
const pass = encodeURIComponent(process.env.MONGO_PASS || 'rzSvOenZTT5ezs9s');
const dbName = process.env.MONGO_DB || 'testgraphql';
const mongoUri = 'mongodb+srv://mounifdev_db_user:rzSvOenZTT5ezs9s@cluster0.yjyzogg.mongodb.net/?appName=Cluster0'; // `mongodb+srv://${user}:${pass}@cluster0.yjyzogg.mongodb.net/${dbName}?retryWrites=true&w=majority&authSource=admin`;

// connect to mlab database
// make sure to replace my db string & creds with your own
// mongoose.connect('mongodb+srv://mounifdev_db_user:rzSvOenZTT5ezs9s@cluster0.yjyzogg.mongodb.net/?appName=Cluster0')
// connect with error handling
mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('connected to database'))
  .catch(err => {
    console.error('DB connect error', err);
    process.exit(1);
  });

  mongoose.connection.on('error', err => console.error('Mongo connection error:', err));
  
// mongoose.connect('mongodb+srv://graphql_user:testgraph@cluster0.yjyzogg.mongodb.net/testgraphql?authSource=admin&appName=Cluster0')
mongoose.connection.once('open', () => {
    console.log('conneted to database');
});

// bind express with graphql
app.use('/graphql', graphqlHTTP({
    schema,
    graphiql: true
}));

app.listen(4000, () => {
    console.log('now listening for requests on port 4000');
});
