import { Request, Response } from 'express'
import usersService from '../services/users.service'
import { ParamsDictionary } from 'express-serve-static-core'
import { RegisterRequestBody } from '../models/requests/User.requests'

/* 
Request <>: là cú pháp định nghĩa thêm type chi tiết hơn như: req.params, req.query, req.body
ParamsDictionary: là type default cho req.params với cú pháp là: interface ParamsDictionary {
  [key: string]: string
} => Mọi key truyền vào là string và giá trị của nó cũng là string => Cú pháp chi tiết hơn để định nghĩa type mình mong muốn req: Request<UserParams> 
*/

// export const registerController = async (req: Request<ParamsDictionary, any, RegisterRequestBody>, res: Response) => {
//   try {
//     const results = await usersService.register(req.body)
//     return res.json({
//       messages: 'Register successfully',
//       data: results
//     })
//   } catch (error) {
//     return res.status(400).json({
//       message: 'Register failed',
//       error
//     })
//   }
// }

// Cú pháp này không cần try catch vì hàm errorHandler sẽ giúp bạn bắt lỗi và chuyển sang middleware xử lý lỗi => code controller sẽ sạch hơn, chỉ tập trung vào logic xử lý của controller mà không cần quan tâm đến việc bắt lỗi như thế nào
// Nếu như controller này có lỗi gì đó xảy ra thì nó sẽ được chuyển sang hàm errorHandler xử lý lỗi sẽ chạy vào trong cactch(next(error)) của errHandler
export const registerController = async (req: Request<ParamsDictionary, any, RegisterRequestBody>, res: Response) => {
  throw new Error('Lỗi rồi baka')
  const results = await usersService.register(req.body)
  return res.json({
    messages: 'Register successfully',
    data: results
  })
}
