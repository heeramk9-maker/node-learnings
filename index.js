const express = require("express");
const app = express();

const { v4: uuidv4 } = require("uuid");

var methodOverride = require('method-override')
app.use(methodOverride('_method'));



// uuidv4(); // ⇨ '9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d'
const port = 8080;
const path = require("path");

app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public/css")));
app.use(express.static(path.join(__dirname, "public/js")));

app.get("/", (req, res) => {
    res.send("serving working well!");
});

let posts = [
    {   id:uuidv4(),
        username: "MK Heera",
        content: "I love coding!",
    },
    {   id:uuidv4(),
        username: "MIKE",
        content: "Hard work is important to achieve success",
    },
    {   id:uuidv4(),
        username: "rahulkumar",
        content: "I got selected for my 1st internship!",
    },
];


app.get("/posts", (req, res) => {
    res.render("index.ejs", { posts });
});

app.get("/posts/new", (req, res) => {
    res.render("new.ejs");
});

app.post("/posts", (req, res) => {
    let {username , content} =req.body;
    let id= uuidv4();
    posts.push({id,username , content});
    // res.send("post request working");
    res.redirect('posts')
});

app.get("/posts/:id", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("show.ejs", { post });
});
app.patch("/posts/:id", (req, res) => {
    let { id } = req.params;
    let newContent = req.body.content;

    let post = posts.find((p) => p.id === id);

    if (post) {
        post.content = newContent;
        // res.send("Post updated successfully (PATCH)!");
        res.redirect('/posts')
    } else {
        res.status(404).send("Post not found!");
    }
});

app.delete("/posts/:id", (req, res) => {
    let { id } = req.params;
    posts = posts.filter((p) => id !== p.id);
    res.redirect("/posts");
});




app.post("/posts/:id/edit", (req, res) => {
    let { id } = req.params;
    let newContent = req.body.content;

    let post = posts.find((p) => id === p.id);  // first find the post

});

app.get("/posts/:id/edit", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("edit.ejs", { post });
});





app.listen(port, () => {
    console.log("listening to port : 8080");
});
