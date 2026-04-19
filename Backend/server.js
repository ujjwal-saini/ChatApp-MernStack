import express from "express";
import { configDotenv } from "dotenv";
import Routes from "./routes/routes.js";
configDotenv();

const app = express();
const PORT = process.env.PORT || 7100;

app.use(express.json());
app.use('/',Routes);



app.listen(PORT, () => {
    console.log(`server started at ${PORT}`);
});