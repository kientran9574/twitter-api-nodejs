/* 
Dùng const object sẽ tốt hơn so với việc dùng enum kể cả enum string
Vì const object -> phối hợp team tốt, bundel size nhỏ hơn và dễ sử dụng, code dễ đọc hơn
*/
const TokenType = {
  AccessToken: 'access_token',
  RefreshToken: 'refresh_token'
} as const

type TokenType = (typeof TokenType)[keyof typeof TokenType]

export { TokenType }
