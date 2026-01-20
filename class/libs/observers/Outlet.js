const Observer = require("../template/Observer");

class Outlet extends Observer {
    constructor() {
        super()
    }

    update(event) {
        console.log(`Look at this new article: ${event.title}, ${event.timestamp}, ${event.link}`)
    }
}

module.exports = Outlet;