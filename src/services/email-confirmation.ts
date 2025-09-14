import { ILoginUser } from '@interfaces/login'


const create = async (user: ILoginUser, data: any) => {
}

const checkCode = async (user: ILoginUser, data: any) => {
}

const sendCode = async (user: ILoginUser, data: any) => {
}

const resendCode = async (user: ILoginUser, data: any) => {
}


const genRandomCode = (length = 6) => {
  let result = ''
  const characters = '0123456789'
  const charactersLength = characters.length

  for (var i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength))
  }

  return result
}

const emailConfirmationService = {
  create,
  checkCode,
  sendCode,
  resendCode,
  genRandomCode
}

export default emailConfirmationService
