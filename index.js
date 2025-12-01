import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public")); // This makes the 'public' folder the root for static files

let posts = [];

app.get("/", (req, res) => {
    res.render("index.ejs", {
        posts: posts
    });
});

app.get("/compose", (req, res) => {
    res.render("compose.ejs");
});

app.post("/compose", (req, res) => {
    let post = {
        id: Date.now(),
        // FIX 1: Changed 'Title' to 'title' (lowercase)
        title: req.body.postTitle,
        // FIX 1: Changed 'Content' to 'content' (lowercase)
        content: req.body.postBody
    }; 
    posts.push(post);
    res.redirect("/");
});

app.post("/delete", (req, res) => {
    let reqId = req.body.deleteId;
    posts = posts.filter(post => post.id != reqId);
    res.redirect("/");
});

app.get("/edit/:id", (req, res) => {
    let reqId = req.params.id;
    const postToEdit = posts.find(post => post.id == reqId);

    res.render("edit.ejs", {
        post: postToEdit
    });
});

app.post("/edit", (req, res) => {
    const id = req.body.id;
    const index = posts.findIndex(post => post.id == id);
    
    posts[index].title = req.body.postTitle;
    posts[index].content = req.body.postBody;
    
    res.redirect("/");
});

app.listen(port, () => {
    console.log(`server running on port : ${port}`);
});