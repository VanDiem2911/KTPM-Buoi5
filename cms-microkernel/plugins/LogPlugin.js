class LogPlugin {

    run(post){
        console.log("Log plugin: post created")
    }

}

module.exports = new LogPlugin()