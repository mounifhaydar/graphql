require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const { graphqlHTTP } = require('express-graphql');
const schema = require('./schema/schema');
const cors = require('cors');

const app = express();
app.use(cors());

const user = encodeURIComponent(process.env.MONGO_USER);
const pass = encodeURIComponent(process.env.MONGO_PASS);
const dbName = process.env.MONGO_DB;

const mongoUri = `mongodb+srv://${user}:${pass}@cluster0.yjyzogg.mongodb.net/${dbName}?retryWrites=true&w=majority`;

// const mongoUri = process.env.MONGO_URI;

mongoose.set('strictQuery', false);

mongoose.connect(mongoUri)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

app.use('/graphql', graphqlHTTP({
  schema,
  graphiql: true
}));

app.listen(4000, () => {
  console.log('Server running on port 4000');
});
