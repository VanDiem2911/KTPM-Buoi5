const express = require("express")
const app = express()

app.use(express.json())

const postController = require("./controller/PostController")

app.use("/api", postController)

app.listen(3000, () => {
  console.log("Server running at 3000")
})