const Individual = require('./libs/observers/Individual')
const NewsStation = require('./libs/subjects/NewsStation')
const Outlet = require('./libs/observers/Outlet') 

let dailyBugle = new NewsStation()

let john = new Individual()
let groundNews = new Outlet()

dailyBugle.subscribe(john)
dailyBugle.subscribe(groundNews)

dailyBugle.createNewsArticle({ title: 'You wont believe what they did next', content: 'These guys need to take a chill pill'})




