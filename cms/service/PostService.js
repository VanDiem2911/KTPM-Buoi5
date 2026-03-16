const repo = require("../repository/PostRepository")
const commentPlugin = require("../plugins/CommentPlugin")

class PostService {

  getPosts(){
    return repo.getAll()
  }

  createPost(post){
    repo.add(post)

    commentPlugin.run(post)
  }

  deletePost(id){
    repo.delete(id)
  }

}

module.exports = new PostService()