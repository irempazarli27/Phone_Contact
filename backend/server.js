const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/PhoneContact")
.then(() => console.log("MongoDB bağandı"))
.catch(err => console.log(err));

const ContactSchema = new mongoose.Schema({
    name: String,
    no: String
});

const Contact = mongoose.model("Contact", ContactSchema);

app.get("/contacts", async(req, res) => {
    const data = await Contact.find();
    res.json(data);
});

app.post("/contacts", async(req, res) => {
    const newContact = new Contact({
        name: req.body.name,
        no: req.body.no
        });
    await newContact.save();
    res.json(newContact);
});

app.delete("/contacts/:id", async(req, res) => {
    await Contact.findByIdAndDelete(req.params.id);
    const updatedList = await Contact.find();
    res.json(updatedList);
});

app.put("/contacts/:id", async(req, res) => {
    await Contact.findByIdAndUpdate(req.params.id, req.body);
    const updatedList = await Contact.find();
    res.json(updatedList);
});

app.listen(3000, () => {
    console.log("Server çalışıyor:http://localhost:3000");
});