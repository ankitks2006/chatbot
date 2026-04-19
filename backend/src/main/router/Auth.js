const express = require('express')
const middleware =require('../midelware/Authenticate')
const rolemiddileware =require('../midelware/Adminauthenicate')
const {Register ,login }=require('../controller/Auth')
const {Additem,Search,getdata,deletdata,edit }=require('../controller/Item')

const router = express.Router()

router.post('/',Register)
router.post('/login',login)
router.post('/additem',middleware,rolemiddileware,Additem)
router.post('/search',middleware,Search)
router.get('/getdata',middleware,rolemiddileware,getdata)
router.delete('/deletitem/:id',middleware,rolemiddileware,deletdata)
router.put('/edititem/:id',middleware,rolemiddileware,edit)

module.exports=router