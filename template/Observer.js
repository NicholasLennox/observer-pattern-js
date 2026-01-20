class Observer {
    constructor() {

    }

    update(event) {
        console.log(`I recieved the update: ${event}`);
    }
}

module.exports = Observer;