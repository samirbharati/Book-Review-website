import express from "express";
import { connectDb } from "./src/config/DbConfig.js";
import AdminRoutes from "./src/routes/AdminRoutes.js";
import UserRoutes from "./src/routes/UserRoutes.js";
import BookRoutes from "./src/routes/BookRoutes.js";
import ReviewRoutes from "./src/routes/ReviewRoutes.js";
import ContactRoutes from "./src/routes/ContactRoutes.js";
import PublisherRoutes from "./src/routes/PublisherRoutes.js";
import AuthorRoutes from "./src/routes/AuthorRoutes.js";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (request, response) => {
  response.send({ message: "Welcome to Book Review Website APIs" });
});

app.use("/", AdminRoutes);
app.use("/", UserRoutes);
app.use("/book", BookRoutes);
app.use("/review", ReviewRoutes);
app.use("/contact", ContactRoutes);
app.use("/publisher", PublisherRoutes);
app.use("/author", AuthorRoutes);
app.use("/publisher", PublisherRoutes);


app.listen(8800, () => {
  connectDb();
});
