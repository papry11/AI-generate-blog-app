import express from 'express'
import { adminLogin } from '../controllers/adminControll.js'


const adminRouter = express.Router()

adminRouter.post('/login', adminLogin)

export default adminRouter