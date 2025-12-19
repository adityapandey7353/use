const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Project = require("./models/Project");
const Client = require("./models/Client");
const Contact = require("./models/Contact");
const Subscriber = require("./models/Subscriber");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("YOUR_MONGODB_ATLAS_URL")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

/* PROJECTS */
app.post("/api/projects", async (req, res) => {
  const project = await Project.create(req.body);
  res.json(project);
});

app.get("/api/projects", async (req, res) => {
  const projects = await Project.find();
  res.json(projects);
});

/* CLIENTS */
app.post("/api/clients", async (req, res) => {
  const client = await Client.create(req.body);
  res.json(client);
});

app.get("/api/clients", async (req, res) => {
  const clients = await Client.find();
  res.json(clients);
});

/* CONTACT FORM */
app.post("/api/contact", async (req, res) => {
  const contact = await Contact.create(req.body);
  res.json({ message: "Submitted" });
});

app.get("/api/contact", async (req, res) => {
  const contacts = await Contact.find();
  res.json(contacts);
});

/* NEWSLETTER */
app.post("/api/subscribe", async (req, res) => {
  const sub = await Subscriber.create(req.body);
  res.json({ message: "Subscribed" });
});

app.get("/api/subscribe", async (req, res) => {
  const subs = await Subscriber.find();
  res.json(subs);
});

app.listen(5000, () => console.log("Server running on port 5000"));
