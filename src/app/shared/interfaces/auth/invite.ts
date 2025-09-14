import { PersonType } from "../core/person"
import { IGroup } from "./group"

export interface IInvite {
    id: string
    name: string
    email: string
    person_type: PersonType
    groups: IGroup[]
    id_company: string
}