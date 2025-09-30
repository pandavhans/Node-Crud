const express = require("express");
const connectDB = require("./src/config/db");
const dotenv = require("dotenv")
const bodyparser = require("body-parser");
const useRouter = require("./src/routes/authRoutes")
const cors = require("cors");

dotenv.config()
const PORT = process.env.PORT

const app = express();
app.use(express.json());
app.use(bodyparser.urlencoded({extended: true}));

app.use(cors());



connectDB()

app.use("/api",useRouter)

app.listen(PORT , () => {
    console.log(`Server is running PORT ${PORT}`);
    
})