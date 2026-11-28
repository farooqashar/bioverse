const fs = require("fs");
const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const app = express();

var cors = require("cors");

app.use(cors());

const bodyParser = require("body-parser");

// parse requests of content-type - application/json
app.use(bodyParser.json());

app.use(
  bodyParser.urlencoded({
    extended: true,
  })
);

// Read MONGODB_URI from the environment, or from .env.local in the bioverse
// root (the same file the frontend reads), so no credentials live in the code.
const envFile = path.join(__dirname, "..", ".env.local");
if (
  !process.env.MONGODB_URI &&
  fs.existsSync(envFile) &&
  typeof process.loadEnvFile === "function"
) {
  process.loadEnvFile(envFile);
}

if (!process.env.MONGODB_URI) {
  console.error(
    'Missing MONGODB_URI. Add it to .env.local in the bioverse root (see .env.example) or set it in the environment.'
  );
  process.exit(1);
}

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("Mongoose/MongoDB is connected"))
  .catch((err) => {
    console.error("Could not connect to MongoDB:", err.message);
    process.exit(1);
  });

const Ticket = mongoose.model("Ticket", {
  name: String,
  email: String,
  problem: String,
  status: String,
});

app.get("/tickets", async (req, res) => {
  const tickets = await Ticket.find();
  res.json({ tickets });
});

app.post("/tickets", async (req, res) => {
  try {
    newValueIf = req.body.newValue;
    if (newValueIf) {
      const oldTicket = Ticket.find({_id: req.body._id});
      const update = { status: newValueIf };
      
      await oldTicket.updateOne(update);

      await newTicket.save();

    } else {
      const newTicket = new Ticket({
        name: req.body.name,
        email: req.body.email,
        problem: req.body.problem,
        status: req.body.status,
      });

      await newTicket.save();

      res.json(newTicket);
    }
  } catch {
    console.log("error");
  }
});

const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
