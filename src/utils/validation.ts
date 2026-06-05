import express from 'express'
import { validationResult, ValidationChain } from 'express-validator'
import { RunnableValidationChains } from 'express-validator/lib/middlewares/schema'

export const validate = (validation: RunnableValidationChains<ValidationChain>) => {
  return async (req: express.Request, res: express.Response, next: express.NextFunction) => {
    // BƯỚC 1: Chạy tất cả validation rules trong req (handler function)
    await validation.run(req)
    // BƯỚC 2: Thu thập tất cả lỗi, từ handler function (middleware)
    const errors = validationResult(req)
    // Nếu mà không có lỗi thì next
    // BƯỚC 3: Không có lỗi → đi tiếp vào controller
    if (errors.isEmpty()) {
      return next()
    }
    // BƯỚC 4: Có lỗi → trả về 400, KHÔNG gọi next()
    /* So sánh array(), mapped()
    array:  MẢng, giữ TẤT CẢ lỗi -> Ví dụ: email có 2 lỗi → array giữ cả 2 rồi trả về tất cả
    mapped: OBJECT, Chỉ lấy lỗi đầu tiên -> Ví dụ: email có 2 lỗi -> mapped chỉ giữ lỗi đầu tiên của email, bỏ qua lỗi thứ 2, trả về lỗi đầu tiên
    Khi nào dùng cái nào:
    mapped() → tiện cho frontend map lỗi vào từng input field
    Nhưng mất lỗi thứ 2 trở đi của cùng 1 field
    array() -> giữ đủ hết, nhưng frontend phải tự filter theo field -> Phù hợp ở Production hơn Vì trả về nhiều lỗi trên 1 field, tăng UX và user sẽ biết lỗi là gì. 
    */
    res.status(400).json({ errors: errors.mapped() })
  }
}
