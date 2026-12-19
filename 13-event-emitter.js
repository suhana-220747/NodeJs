const EventEmitter = require('events')
const customEmitter=new EventEmitter()

customEmitter.on('responce',(name,id)=>{
    console.log(`data recieved ${name} with ${id}`)
})

customEmitter.on('responce',()=>{
    console.log('some other logic')
})


customEmitter.emit('responce','john',34)