// src/interfaces/company.ts
export interface ICompany {
    id?: string
    cnpj: string
    fantasy_name: string
    social_reason: string
    state_registration: string
    address_id: string
    phone: string
    email: string
    responsible_id?: string
    created_at?: Date
    updated_at?: Date
    deleted_at?: Date
}
