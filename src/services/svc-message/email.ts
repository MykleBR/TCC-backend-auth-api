// src/services/svc-message/email.ts
import { services } from '@config'
import authRequest from '@lib/auth-request'

export const send = (payload: any) =>
  authRequest.post(`${services.messages}/email`, payload).then(({ data }) => data)

export default { send }
