// api-auth/src/services/auth.ts
import { sign, verify } from 'jsonwebtoken'
import passport from 'passport'
import { Strategy } from 'passport-local'
import { Op } from 'sequelize'
import { api, client } from '@config'
import { CompanyModel, UserModel, UserCompanyModel } from '@models'
import { IUser, UserRole, UserStatus } from '@interfaces/user'
import { ILoginUser, LoginType } from '@interfaces/login'
import { UserCompanyStatus } from '@interfaces/user-company'
import svcPerson from './svc-core/person'

passport.use(
  new Strategy(
    {
      passReqToCallback: true,
    },
    async (req, username: string, password: string, next) => {
      const _user = await UserModel.findOne({ where: { [Op.or]: { email: username, username: username } } }),
        { mode = LoginType.NONE, timezone } = req.body

      if (!_user) {
        return next({ message: 'auth.no_user', status: 401 })
      }

      if (_user.status != UserStatus.ACTIVE) {
        return next({ message: 'auth.user_no_active' })
      }

      if (mode == LoginType.SERVICE) {
        if (!_user.roles?.includes(UserRole.SERVICE)) {
          return next({ message: 'auth.invalid_mode', status: 401 })
        }
      } else if (mode == LoginType.ADMIN) {
        if (!_user.roles?.includes(UserRole.ADMIN)) {
          return next({ message: 'auth.invalid_mode', status: 401 })
        }
      }

      if (_user.checkPassword(password)) {
        return next(null, { id_user: _user.id, mode })
      }
      return next({ message: 'auth.no_password_match' })
    },
  ),
)

const authenticateLocal = () => {
  return passport.authenticate('local', { session: false })
}

const generateToken = (
  user: IUser,
  data: { mode: string; id_company?: string; role?: string },
  expiresIn = '1d',
) => {
  let { mode, id_company, role } = data

  if (!role && user.roles.length) {
    role = user.roles[0];
  }

  return sign(
    {
      id_user: user.id,
      mode,
      ...((mode == LoginType.COMPANY || mode == LoginType.NONE) && { id_company }),
      ...(role && { roles: [role] }),
    },
    api.jwt_secret,
    { expiresIn },
  )
}

const signin = async (user: ILoginUser, data?: any) => {
  const _user = await UserModel.findByPk(user.id_user, {
    include: [
      {
        model: UserCompanyModel,
        as: 'companies',
        include: [{ model: CompanyModel, as: 'company' }],
      },
    ],
  })

  if (!_user) throw new Error('user.error.not_found')


  const { mode, id_company } = user

  if (data?.id_company) {
    const companies = await _user.getCompanies()
    const company = companies.find((s) => s.id_company == data?.id_company)

    if (!company) {
      throw new Error('user.error.not_allowed')
    }


    if (company.status == UserCompanyStatus.PENDING) {
      throw new Error('user.error.not_accepted')
    }

    if (company.status != UserCompanyStatus.ACCEPTED) {
      throw new Error('user.error.not_permitted')
    }
  }

  if (data?.role) {
    if (!_user.roles?.includes(data.role)) throw new Error('user.error.not_allowed')
  }

  const payload = { mode: data.mode ?? mode ?? LoginType.COMPANY, role: data.role }

  switch (mode) {
    case LoginType.COMPANY:
      // TODO: validar o acesso ao product com a company
      payload['id_company'] = data.id_company ?? id_company
      break
    case LoginType.ADMIN:
      payload['role'] = UserRole.ADMIN
  }
  return {
    user: {
      ..._user.get(),
    },
    access_token: generateToken(_user, payload),
    expires_in: 86400000,
  }
}


const clarify = (token?: string) => {
  if (!token) throw { message: `auth.error.missing_token`, status: 401 }

  if (token.match(/^[B|b]earer /g)) {
    token = token.replace(/[B|b]earer /g, ``)

    try {
      return verify(token, api.jwt_secret) as ILoginUser
    } catch (error) {
      throw { message: `auth.error.invalid`, error, status: 401 }
    }
  }

  throw { message: `auth.error.invalid_token_type` }
}

const checkUsername = async (username: string) => {
  if (!username) throw new Error('username.error.undefined')

  const user = await UserModel.findOne({ where: { username } })
  if (!user) {
    return { user_exists: false }
  }

  return {
    user_exists: true,
    username: user.username,
    email: user.email,
    status: user.status,
    email_confirmed: user.email_confirmed,
  }
}


const passwordRecovery = async (data: any) => {
  const user = await UserModel.findOne({ where: { email: data.email } })
  if (!user) throw new Error('user.error.not_exist')
  return user
}

const changePassword = async (user: ILoginUser, data: any) => {
  if (!user || !data) {
    throw new Error('user.error.missing_data')
  }
  const userAuth = await UserModel.findByPk(user.id_user)
  if (!userAuth) throw new Error('user.error.not_exist')
  if (data.password !== data.confirmPassword) throw new Error('user.error.password_mismatch')
  const updatePassword = await userAuth.update({ password: data.password })
  return 'Senha alterada com sucesso'
}

const me = async (user: ILoginUser) => {
  const _user = await UserModel.findByPk(user.id_user, {
      include: [
        {
          model: UserCompanyModel,
          as: 'companies',
          include: [{ model: CompanyModel, as: 'company' }],
        },
      ],
    })

  if (!_user) {
    throw new Error('Usuário não encontrado')
  }

  return {
    ..._user.get(),
  }
}



const loginGoogle = async (token, mode) => {
  const ticket = await client.verifyIdToken({
    idToken: token,
  })

  const payload = ticket.getPayload()
  if (!payload) {
    throw new Error('Invalid token payload')
  }

  const _user = await UserModel.findOne({ where: { google_id: payload.sub, status: UserStatus.ACTIVE } })

  if (!_user) {
    return null
  }

  const payload_token = generateToken(_user, { mode: mode })

  return {
    user: {
      ..._user.get(),
    },
    access_token: payload_token,
    expires_in: 86400000,
  }
}

const validateGoogleToken = async (token: string) => {
  const ticket = await client.verifyIdToken({
    idToken: token,
  })

  const payload = ticket.getPayload()

  return { name: payload!.name, email: payload!.email, id_g: payload!.sub }
}

const setGoogleAccount = async (user: ILoginUser, gtoken: string, mode: string) => {
  const ticket = await client.verifyIdToken({
    idToken: gtoken,
  })

  const payload = ticket.getPayload()
  if (!payload) {
    throw new Error('Invalid token payload')
  }
  const current_user = await UserModel.findByPk(user.id_user)

  if (current_user?.google_id) {
    throw { message: 'user.error.google_account_already_exists', status: 400 }
  }

  const g_id_exists = await UserModel.findOne({ where: { google_id: payload.sub } })

  if (g_id_exists) {
    throw { message: 'user.error.google_account_already_exists', status: 400 }
  }
  await current_user?.update({ google_id: payload.sub })

  return current_user
}

const unlinkGoogleAccount = async (user: ILoginUser, data: any) => {
  const g_id_exists = await UserModel.findOne({ where: { id: user.id_user } })

  if (g_id_exists?.google_id == null) {
    throw { message: 'error.user.already_unlinked_google_account', status: 400 }
  }
  await g_id_exists?.update({ google_id: null })
  return true
}

const authService = {
  me,
  signin,
  clarify,
  generateToken,
  authenticateLocal,

  checkUsername,
  passwordRecovery,
  changePassword,
  
  loginGoogle,
  setGoogleAccount,
  validateGoogleToken,
  unlinkGoogleAccount,
}

export default authService
