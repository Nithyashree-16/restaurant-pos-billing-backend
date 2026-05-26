const jwt = require("jsonwebtoken");

const token = jwt.sign(
  {
    id: 1,
    role: "ADMIN"
  },
  "secretkey"
);

console.log(token);