const Subject = require('./Subject')
const Observer = require('./Observer')

let subject = new Subject()

let obs1 = new Observer()
let obs2 = new Observer()
let obs3 = new Observer()
let obs4 = new Observer()

subject.subscribe(obs1)
subject.subscribe(obs2)
subject.subscribe(obs3)
subject.subscribe(obs4)

subject.notifyObservers('Test')

subject.unsubscribe(obs2)

subject.notifyObservers('Test 2')

console.log(subject);
