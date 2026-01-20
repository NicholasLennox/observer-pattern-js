const Subject = require("../template/Subject");

class NewsStation extends Subject {
    constructor() {
        super()
    }

    createNewsArticle(article) {
        // does some stuff in the background, saving to db 

        // Create your message
        let eventMessage = {
            type: 'NEW',
            title: article.title,
            timestamp: new Date(),
            link: 'yadda yadda.com/yap yap'
        }

        // Let everyone know
        this.notifyObservers(eventMessage)
    }

    // subscribe(observer) {
    //     this.observers.add(observer)
    // }

    // unsubscribe(observer) {
    //     this.observers.delete(observer)
    // }

    // notifyObservers(event) {
    //     this.observers.forEach(obs => {
    //         obs.update(event)
    //     })
    // }
}

module.exports = NewsStation