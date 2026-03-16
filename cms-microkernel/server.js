const express = require("express")
const CMS = require("./core/cms")

const commentPlugin = require("./plugins/CommentPlugin")
const logPlugin = require("./plugins/LogPlugin")

const app = express()
app.use(express.json())

const cms = new CMS()

// register plugins
cms.registerPlugin(commentPlugin)
cms.registerPlugin(logPlugin)


// CREATE POST
app.post("/posts", (req, res) => {
  cms.createPost(req.body)
  res.send("Post created")
})

// GET POSTS
app.get("/posts", (req, res) => {
  res.json(cms.getPosts())
})

// DELETE POST
app.delete("/posts/:title", (req, res) => {
  cms.deletePost(req.params.title)
  res.send("Post deleted")
})


// run server
app.listen(3000, () => {
  console.log("Server running on port 3000")
})