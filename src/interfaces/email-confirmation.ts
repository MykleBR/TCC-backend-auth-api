// src/interfaces/email-confirmation.ts
export interface IEmailConfirmation {
  id?: string
  cpf: string
  email: string
  code: string
  status: EmailConfirmationStatus
  type: EmailConfirmationType
  created_at?: Date
  updated_at?: Date
  deleted_at?: Date
}

export enum EmailConfirmationStatus {
  PENDING = 'PD',
  ACCEPTED = 'AC',
}

export enum EmailConfirmationType {
  CONFIRMATION = 'confirmation',
  RECOVERY = 'recovery',
}
