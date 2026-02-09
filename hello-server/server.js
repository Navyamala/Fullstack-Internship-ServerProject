import express from 'express'
import moment from 'moment'

const app=express()

app.get('/',(req,res)=>{
    res.end('Welcome to my server !!')
})

app.get('/time',(req,res)=>{
    const currentTime=moment().format('YY-MM-DD HH-mm-ss')
    res.end(`Current Date and Time is:${currentTime}`)

})

app.get('/api',(req,res)=>{
    const data={
        message:'Hello from server!!',
        author:'navya',
        currentTime:moment().format('YY-MM-DD HH-mm-ss')
    }
    res.json(data)
})

app.listen(3000,()=>{
     console.log('Server is running at http://localhost:3000')
})
