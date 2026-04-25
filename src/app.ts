import express from "express";
import urlRoutes from "./routes/url.route";
const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.use("/api", urlRoutes);

export default app;
