import './config/instrument'
import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/db';
 
//initialize express app
const app = express();
//connect to database
 await connectDB
//middlewares
app.use(cors());
app.use(express.json());

//Routes

app.get('/', (req, res) => res.send("API is working"))
app.get("/debug-sentry", function mainHandler(req, res) {
  throw new Error("My first Sentry error!");
});

//ports

const PORT =  process.env.PORT || 5000;

Sentry.setupExpressErrorHandler(app);


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})