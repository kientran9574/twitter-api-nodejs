/* validate - sanitize
  Validation = kiểm tra dữ liệu có hợp lệ không
  Sanitize = làm sạch / loại bỏ / chuẩn hóa dữ liệu trước khi dùng

  Sanitize: Loại bỏ field dư thừa, Sanitize còn bao gồm việc "làm sạch" dữ liệu - chuẩn hóa dữ liệu
  Quan trọng: Chống attack (JS script, chặn MongoDB operator injection ($gt, $ne, ...), chặn NoSQL injection / XSS)

*/

import { checkSchema } from 'express-validator'
import { validate } from '../utils/validation'
import usersService from '../services/users.service'

export const registerValidator = validate(
  checkSchema({
    name: {
      trim: true, // SANITIZE: làm sạch data trước khi validate: Trim cắt whitespace: "  hello  " → "hello"
      notEmpty: true, // không được rỗng "" hay null
      isString: true, // Phải là string
      isLength: {
        options: {
          min: 1,
          max: 100
        }
      }
    },
    email: {
      trim: true,
      notEmpty: true,
      isEmail: true,
      custom: {
        options: async (value) => {
          const isExistEmail = await usersService.checkEmailExist(value)
          if (isExistEmail) {
            return Promise.reject('Email already exists')
          }
          return true
        }
      }
    },
    password: {
      notEmpty: true,
      isString: true,
      isLength: {
        options: {
          min: 6,
          max: 50
        }
      }
      // isStrongPassword: {
      //   options: {
      //     minLength: 6,
      //     minLowercase: 1,
      //     minUppercase: 1,
      //     minNumbers: 1,
      //     minSymbols: 1
      //   },
      //   errorMessage:
      //     'Password must be at least 6 characters long and contain at least 1 lowercase letter, 1 uppercase letter, 1 number, and 1 symbol'
      // }
    },
    confirm_password: {
      notEmpty: true,
      isString: true,
      isLength: {
        options: {
          min: 6,
          max: 50
        }
      },
      // isStrongPassword: {
      //   options: {
      //     minLength: 6,
      //     minLowercase: 1,
      //     minUppercase: 1,
      //     minNumbers: 1,
      //     minSymbols: 1
      //   },
      //   errorMessage:
      //     'Password must be at least 6 characters long and contain at least 1 lowercase letter, 1 uppercase letter, 1 number, and 1 symbol'
      // },
      custom: {
        options: (value, { req }) => {
          if (value !== req.body.password) {
            throw new Error('Confirm password does not match password')
          }
          return true
        }
      }
    },
    date_of_birth: {
      isISO8601: {
        options: {
          strict: true, // phải đúng format ISO 8601
          strictSeparator: true // phải có dấu - ngăn cách: chuẩn pass -> 2024-01-15 - Không chuẩn no pass -> "2024/01/15" hoặc "15-01-2024"
        }
      }
    }
  })
)
