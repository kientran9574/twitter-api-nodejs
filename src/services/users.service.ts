import { TokenType } from '../constants/users'
import { RegisterRequestBody } from '../models/requests/User.requests'
import User from '../models/schemas/User.schema'
import { hashPassword } from '../utils/crypto'
import { signToken } from '../utils/jwt'
import databaseService from './database.service'

class UsersService {
  private signAccessToken(user_id: string) {
    return signToken({
      payload: {
        user_id,
        token_type: TokenType.AccessToken
      },
      options: {
        expiresIn: '15m'
      }
    })
  }
  private signRefreshToken(user_id: string) {
    return signToken({
      payload: {
        user_id,
        token_type: TokenType.RefreshToken
      },
      options: {
        expiresIn: '7d'
      }
    })
  }
  async register(payload: RegisterRequestBody) {
    // Hàm insertOne, tham số thứ 1 nhận 1 object document User, tham số thứ hai là {} optional
    // Thì nó mong muốn nhận vào object kiểu User => Thì User này ở đâu ? => Chính là class User ở src/models/schemas/User.schema.ts => Tạo ra 1 instance mới từ class User và truyền vào payload là email và password
    // Nhờ vào cái việc chúng ta khai báo hàm get users(): Collection<User> => Collection<User> trong databaseService mà chúng ta import vào => Nó sẽ trả về collection users trong database twitter và collection users này sẽ có kiểu là User => Vì vậy nó sẽ nhận vào 1 object User và insert vào collection users
    // cú pháp new User thì nó tạo ra cho mình object này có kiểu là User, object này không có bất kì dữ liệu thừa nào, Vì tạo ra object y hệt ở class User nên không có dữ liệu thừa.
    // khi dùng cú pháp new User thì constructor của class User sẽ được gọi và constructor này sẽ nhận vào 1 object user có kiểu là UserType =>
    // UserType này là gì ? => UserType là interface, Interface này chỉ chứa các trường dữ liệu cần thiết để tạo ra 1 user mới => Khi chúng ta truyền vào payload là email và password thì constructor sẽ lấy email và password từ payload và gán cho các trường tương ứng trong class User => Cuối cùng nó sẽ trả về 1 object User mới với các trường dữ liệu được gán từ payload
    const result = await databaseService.users.insertOne(
      new User({
        ...payload, // copy all object payload sang object mới không ảnh hưởng object payload ( cũ ) => payload vẫn giữ nguyên, object mới sẽ có các trường dữ liệu tương ứng với payload nhưng không ảnh hưởng payload
        // Thì payload.date_of_birth của user gửi lên là string, nhưng trong class User thì date_of_birth lại có kiểu là Date
        //  => Vì vậy chúng ta cần chuyển payload.date_of_birth từ string sang Date trước khi gán cho trường date_of_birth trong class User => Cú pháp chuyển string sang Date là new Date(payload.date_of_birth)
        date_of_birth: new Date(payload.date_of_birth), // ISO8601 format string chuyển sang Date object
        password: hashPassword(payload.password)
      })
    )
    const user_id = result.insertedId.toString() // insertedId là ObjectId, chúng ta cần chuyển sang string để gán cho user_id
    const [access_token, refresh_token] = await Promise.all([
      this.signAccessToken(user_id),
      this.signRefreshToken(user_id)
    ])
    return {
      access_token,
      refresh_token
    }
  }
  async checkEmailExist(email: string) {
    return databaseService.users.findOne({ email })
  }
}
const usersService = new UsersService()
export default usersService
