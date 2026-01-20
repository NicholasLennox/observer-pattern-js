const Observer = require("../template/Observer");

class Individual extends Observer {
    constructor() {
        super()
    }

    update(event) {
        console.log(`Wow did you see this new article? ${event.title}`)
    }
}

module.exports = Individual;