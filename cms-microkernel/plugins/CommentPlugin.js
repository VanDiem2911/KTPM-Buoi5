class CommentPlugin {

    run(post){
        console.log("Comment plugin chạy cho:", post.title)
    }

}

module.exports = new CommentPlugin()