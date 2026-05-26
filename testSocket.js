const io = require("socket.io-client");

const socket = io("http://localhost:3000");

socket.on("connect", () => {
  console.log("Connected to server");
});

socket.on("orderCreated", (data) => {
  console.log("Live Order Update:", data);
});