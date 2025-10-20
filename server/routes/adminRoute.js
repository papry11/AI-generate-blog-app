import express from 'express'
import { adminLogin, approvedCommentbyId, deleteCommentbyId, getAllBlogsAdmin, getAllComments, getdashboard } from '../controllers/adminControll.js'
import auth from '../middleware/auth.js'



const adminRouter = express.Router()

adminRouter.post('/login', adminLogin)
adminRouter.get('/comments', auth, getAllComments)
adminRouter.get('/blogs', auth, getAllBlogsAdmin)
adminRouter.post('/delete-comment', auth, deleteCommentbyId)
adminRouter.post('/approve-comment', auth, approvedCommentbyId)
adminRouter.get('/dashboard', auth, getdashboard)


export default adminRouter