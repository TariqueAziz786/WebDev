const express = require("express")
const app = express();
console.dir(app);
let port = 8080
app.listen(port, () => {
    console.log(`app is listening on port ${port}`)
});

app.get('/', (req, res) => {
  res.send("hello, I am Tarique")
})
app.get("/search", (req, res) => {
    console.log(req.query)
  res.send("no results");

})
app.get("/:username/:id", (req, res) => {
    let { username, id } = req.params;
  res.send(`welcome to the page of @${username}`)
});
