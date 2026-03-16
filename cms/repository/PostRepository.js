let posts = []

class PostRepository {

  getAll(){
    return posts
  }

  add(post){
    posts.push(post)
  }

  delete(id){
    posts = posts.filter(p => p.id != id)
  }

}

module.exports = new PostRepository()