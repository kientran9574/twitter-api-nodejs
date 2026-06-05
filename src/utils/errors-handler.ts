import { Request, Response, NextFunction, RequestHandler } from 'express'

export const errorHandler = (func: RequestHandler) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await func(req, res, next)
    } catch (error) {
      // Đoạn này sẽ bắt lỗi từ controller và chuyển sang middleware xử lý lỗi ErrorHandler
      next(error)
    }
  }
}
