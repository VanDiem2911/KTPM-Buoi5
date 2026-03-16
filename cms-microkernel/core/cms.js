class CMS {
    constructor() {
      this.posts = []
      this.plugins = []
    }
  
    registerPlugin(plugin) {
      this.plugins.push(plugin)
    }
  
    runPlugins(event, data) {
      this.plugins.forEach(plugin => {
        if (plugin[event]) {
          plugin[event](data)
        }
      })
    }
  
    createPost(post) {
      this.posts.push(post)
      console.log("Post created:", post.title)
  
      this.runPlugins("onPostCreate", post)
    }
  
    getPosts() {
      return this.posts
    }
  
    deletePost(title) {
      this.posts = this.posts.filter(p => p.title !== title)
      console.log("Post deleted:", title)
  
      this.runPlugins("onPostDelete", title)
    }
  }
  
  module.exports = CMS