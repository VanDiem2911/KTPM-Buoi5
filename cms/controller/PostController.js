const express = require("express")
const router = express.Router()
const service = require("../service/PostService")

router.get("/posts",(req,res)=>{
  res.json(service.getPosts())
})

router.post("/posts",(req,res)=>{
  service.createPost(req.body)
  res.send("Added")
})

router.delete("/posts/:id",(req,res)=>{
  service.deletePost(req.params.id)
  res.send("Deleted")
})

module.exports = router