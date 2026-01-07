const express = require("express");
const app = express();
const path = require("path")

const port = 8080;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));
app.get("/", (req, res) => {
    res.render("home.ejs");
});

app.get("/hello", (req, res) => {
    res.send("hello");
});

app.get ("/ig/:username", (req, res)=> {
    let { username } = req.params;
    const instaData = require("./data.json");
    const data = instaData[username];
 res.render("instagram.ejs", {data});
 console.log(data);
});

app.get("/rolldice", (req, res) => {
    let dicevallue = Math.floor(Math.random() * 6)+1;
    res.render("rolldice.ejs", {dicevallue});
});

app.listen(port, () => {
    console.log(`listening on port ${port}`);
    
});