const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(
  "mongodb://<username>:<password>@ac-jmahovz-shard-00-00.aqtueaa.mongodb.net:27017,ac-jmahovz-shard-00-01.aqtueaa.mongodb.net:27017,ac-jmahovz-shard-00-02.aqtueaa.mongodb.net:27017/journalDB?ssl=true&replicaSet=atlas-14nzv3-shard-0&authSource=admin&retryWrites=true&w=majority&appName=Cluster0"
)
.then(() => console.log("MongoDB Connected"))
.catch((err) => {
  console.log("MongoDB Error:");
  console.log(err);
});

const journalSchema = new mongoose.Schema({
  journal: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Journal = mongoose.model("Journal", journalSchema);

// Home Route
app.get("/", (req, res) => {
  res.send("Backend is working!");
});

// Save Journal
app.post("/journal", async (req, res) => {
  try {
    const newJournal = new Journal({
      journal: req.body.journal
    });

    await newJournal.save();

    res.json({
      message: "Journal Saved Successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: "Error saving journal"
    });
  }
});

// Get All Journals
app.get("/journal", async (req, res) => {
  try {
    const journals = await Journal.find();

    res.json(journals);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching journals"
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});