const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const app = express();
app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
const methodOverride = require("method-override");
app.use(methodOverride("_method"));


const port = 3000;

console.log("Running from:", __dirname);



//connect with db
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        app.listen(port, () => {
            console.log(`http://localhost:${port}`);
        });
    })
    .catch((err) => {
        console.log(err);
    });



//get
app.get("/", (req, res) => {
    customer.find()
        .then((allData) => {
            console.log("Data from DB:", allData);
            res.render("index", { arr: allData })
        })
        .catch((err) => { throw err });

});
app.get("/user/add.html", (req, res) => {
    console.log(__dirname + "/views/user/add.ejs");
    res.render("user/add");
});


app.get("/user/edit.html", (req, res) => {
    res.render("user/edit");
});










const customer = require("./models/usersSchema")
//post
app.post("/user/add.html", (req, res) => {
    customer.create(req.body)
        .then(() => {
            console.log("done");
            res.redirect("/");
        })
        .catch((err) => { throw err });
});


//delete
app.delete("/delete/:id", (req, res) => {
    customer.deleteOne({ _id: req.params.id })
        .then(() => res.redirect("/"))
        .catch((err) => { throw err });
});


