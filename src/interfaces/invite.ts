import { PersonType } from "./person"

export interface IInvite {
    id: string
    name: string
    email: string
    person_type: PersonType
    groups: string[]
    id_company: string
}