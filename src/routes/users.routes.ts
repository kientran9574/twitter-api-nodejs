import { Router } from 'express'
import { registerController } from '../controllers/users.controllers'
import { registerValidator } from '../middlewares/user.middlewares'
import { errorHandler } from '../utils/errors-handler'

const usersRouter = Router()

/**
 * Description. Register a new user
 * Path: /register
 * Method: POST
 * Body: { name: string, email: string, password: string, confirm_password: string, date_of_birth: ISO8601 }
 * Nếu như router không có ErrorHandlder route thì nó sẽ chuyển qua Errorhandler global nơi tập trung xử lý all lỗi của hệ thống
 */
usersRouter.post('/register', registerValidator, errorHandler(registerController))

usersRouter.post('/login', (req, res, next) => {
  console.log('login')
})
export default usersRouter
