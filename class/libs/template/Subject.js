/*
    Source of truth
    Notifies of changes
    Events
    Messages
*/

class Subject {
    constructor() {
        this.observers = new Set()
    }

    subscribe(observer) {
        this.observers.add(observer)
    }

    unsubscribe(observer) {
        this.observers.delete(observer)
    }

    notifyObservers(event) {
        this.observers.forEach(obs => {
            obs.update(event)
        })
    }
}

module.exports = Subject

