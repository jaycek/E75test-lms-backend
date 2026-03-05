const express = require('express')
const userRouter = express.Router()
const {getUsers,createUser,getUserById,updateUser,login, checkUser,deleteUser} = require('../controllers/userController')
const myLog = require('../middlewares/logger')

const validateToken = require('../middlewares/authMiddleware')
//localhost:3000/users
userRouter.get('/',getUsers)

userRouter.get('/checkUser',validateToken,checkUser)

// Get single user By ID
userRouter.get('/:id',getUserById)

//Update user
userRouter.patch('/:id',validateToken,updateUser)

userRouter.post('/register',myLog,createUser)

userRouter.post('/login',login)

//Delete user
userRouter.delete('/:id',validateToken,deleteUser)



// loggedin - edit cart - isAuth - middleware
// patch /cart ,isAuth, editCart

module.exports = userRouter