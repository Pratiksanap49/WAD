const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const User = require("./model/mongo.js");

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

mongoose.connect("mongodb://localhost:27017/")
    .then(() => console.log("DB connected"))
    .catch(err => console.log("DB failed"));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// post create
app.post("/", async (req, res) => {
    const user = new User(req.body);
    const savedUser = await user.save();
    res.json(savedUser);
})

//get read
app.get("/users", async (req, res) => {
    const users = await User.find();
    res.json(users);
});

//put update
app.put("/users/:id", async (req, res) => {
    const updateUser = await User.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(updateUser);
});

// delete
app.delete("/users/:id", async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "User deleted" });
});

app.listen(8080, () => {
    console.log("Server running on port 8080");
})


