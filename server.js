const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const swaggerUi =
  require("swagger-ui-express");

const swaggerSpec =
  require("./src/swagger");

require("dotenv").config();

const orderRoutes =
  require("./src/routes/orderRoutes");

const app = express();

app.use(cors());

app.use(express.json());

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);

app.use("/orders", orderRoutes);

app.get("/", (req, res) => {
  res.send("POS Billing Backend Running");
});

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

app.set("io", io);

io.on("connection", (socket) => {

  console.log(
    "Client connected:",
    socket.id
  );

  socket.on("disconnect", () => {

    console.log(
      "Client disconnected:",
      socket.id
    );

  });
});

const PORT = 3000;

server.listen(PORT, () => {

  console.log(
    `Server running on port ${PORT}`
  );

});