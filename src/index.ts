import express, { Request, Response, NextFunction } from 'express'
import usersRouter from './routes/users.routes'
import databaseService from './services/database.service'
import dotenv from 'dotenv'
// load enviroment varibales from .env file into process.env
dotenv.config()

// app
const app = express()
const port = 3000

// Database
databaseService.connect()

// Trả về dưới dạng JSON
/*
Request đi vào router -> đi vào middleware (validator) -> req.body undefined -> do là body chưa được parse JSON -> Vì express.json() chạy sau router 
*/
app.use(express.json())

// middleware xử lý lỗi chung cho cả ứng dụng => nó sẽ bắt tất cả lỗi phát sinh trong quá trình xử lý request và chuyển sang middleware này để xử lý lỗi => code controller sẽ sạch hơn, chỉ tập trung vào logic xử lý của controller mà không cần quan tâm đến việc bắt lỗi như thế nào
// app.use((err: any, req: Request, res: Response, next: NextFunction) => {
//   res.status(400).json({
//     message: err.message
//   })
// })

// router: auth
app.use('/auth', usersRouter)

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  res.status(400).json({
    message: err.message
  })
})

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
