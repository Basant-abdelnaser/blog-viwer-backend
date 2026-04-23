const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const posts = [
  {
    id: 1,
    title: "Getting Started with the MEAN Stack",
    description:
      "The MEAN stack combines MongoDB, Express, Angular, and Node.js to build full-stack JavaScript applications. It allows developers to use a single language across both frontend and backend, making development faster and more consistent.",
  },
  {
    id: 2,
    title: "Why Angular is Great for Enterprise Apps",
    description:
      "Angular is a powerful framework backed by Google. It provides a complete solution out of the box — including routing, forms, HTTP, and dependency injection — making it ideal for large-scale, maintainable enterprise applications.",
  },
  {
    id: 3,
    title: "Understanding RESTful APIs with Express",
    description:
      "Express.js makes it easy to build RESTful APIs in Node.js. With minimal boilerplate, you can define routes, handle requests, and send JSON responses, forming the backbone of any modern web application backend.",
  },
  {
    id: 4,
    title: "Node.js: Non-Blocking I/O Explained",
    description:
      "Node.js uses an event-driven, non-blocking I/O model that makes it lightweight and efficient. This design allows Node to handle thousands of concurrent connections without spawning a new thread for each one.",
  },
  {
    id: 5,
    title: "Introduction to MongoDB for Beginners",
    description:
      "MongoDB is a NoSQL document database that stores data in flexible, JSON-like documents. Unlike relational databases, it does not require a fixed schema, making it easy to iterate and scale as your application grows.",
  },
];

app.get("/api/posts", (req, res) => {
  res.json(posts);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
