const express = require("express");

const app = express();

const path = require("path");

const port = 8080;

app.set("view engine","ejs");

app.set("views",path.join(__dirname,"./views"));

app.use(express.static(path.join(__dirname,"./public")));

app.use(express.urlencoded({extended:true}));

app.use(express.json());

let {v4:uuidv4} = require("uuid");

const methodoverride = require("method-override");

app.use(methodoverride("_method"));


let posts=[

    {id:uuidv4(),name:"umar",post:"hello my first post",likes:10,shares:10,repost:10},
    {id:uuidv4(),name:"umar",post:"hello my first post",likes:10,shares:10,repost:10},
    {id:uuidv4(),name:"umar",post:"hello my first post",likes:10,shares:10,repost:10},
    {id:uuidv4(),name:"umar",post:"hello my first post",likes:10,shares:10,repost:10},
    {id:uuidv4(),name:"umar",post:"hello my first post",likes:10,shares:10,repost:10},
    {id:uuidv4(),name:"umar",post:"hello my first post",likes:10,shares:10,repost:10},
    {id:uuidv4(),name:"umar",post:"hello my first post",likes:10,shares:10,repost:10}
]


app.get("/", (req, res) => {
    res.render("index", {posts});
});

app.get("/view/:id", (req, res) => {

    let {id}=req.params;
    let post;

    for (let i=0;i<posts.length;i++){
        if(posts[i].id==id){
            post={...posts[i]}
            break;
            
        }
    }

    // console.log(post)

    res.render("view", {post});
});


app.get("/edit/:id", (req, res) => {

    let {id}=req.params;
    let post;

    for (let i=0;i<posts.length;i++){
        if(posts[i].id==id){
            post={...posts[i]}
            break;
            
        }
    }

    console.log(post)

    res.render("edit", {post});
});

app.post("/posts", (req, res) => {
    let { post } = req.body;
    posts.push({id:uuidv4(),name:"umar",post:post,likes:0,shares:0,repost:0});
    res.redirect("/");
});


app.patch("/edit/:id",(req,res)=>{

     let {id}=req.params;
     let {post} = req.body;

    for (let i=0;i<posts.length;i++){
        if(posts[i].id==id){
            posts[i].post=post;
            break;
            
        }
    }

    res.redirect("/");



})


app.delete("/posts/:id",(req,res)=>{

     let {id}=req.params;
     let {post} = req.body;

    for (let i=0;i<posts.length;i++){
        if(posts[i].id==id){
            posts.splice(i,1)
            break;
            
        }
    }

    res.redirect("/");



})





app.listen(port,()=>{

    console.log("app is listening")
})