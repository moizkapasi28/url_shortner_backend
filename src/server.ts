import app from "./app";

const PORT = process.env.PORT || 5000;

console.log(`Starting server on port ${PORT}...`);

app.listen(5000, () => {
  console.log(`Server running on ${PORT}`);
});
