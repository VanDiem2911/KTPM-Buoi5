class CommentPlugin {

    run(post){
      console.log("Plugin chạy cho bài:", post.title)
    }
  
  }
  
  module.exports = new CommentPlugin()