import express from "express";
import mongoose from "mongoose";
import cors from "cors";
 import dotenv from "dotenv";
import routes from "./routes/ticketRoutes.js";

dotenv.config();

const app = express();


// app.use(cors({
//   origin: "http://localhost:5173",
//   methods: ["GET", "POST"],
//   credentials: true
// }));
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
}));
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

app.use("/tickets", routes);

app.listen(process.env.PORT || 3000, () =>
  console.log("Server running")
);
//console.log("ENV CHECK:", process.env.MONGODB_URI);
// import express from "express";
// import mongoose from "mongoose";
// import cors from "cors";
// import dotenv from "dotenv";
// import routes from "./routes/ticketRoutes.js";

// dotenv.config();

// const app = express();

// // 🔥 IMPORTANT CORS FIX
// app.use(cors({
//   origin: "*",
//   methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
// }));

// //app.options("*", cors());

// app.use(express.json());

// // DEBUG (optional)
// app.use((req, res, next) => {
//   console.log("Incoming request:", req.method, req.url);
//   next();
// });

// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log("MongoDB connected"))
//   .catch(err => console.log(err));

// app.use("/tickets", routes);

// app.listen(3000, () => console.log("Server running"));