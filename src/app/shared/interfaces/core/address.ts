import { ICity } from "./city";
import { IState } from "./state";

export interface IAddress {
  id?: string;
  street: string;
  number: string;
  district: string;
  complement?: string;
  reference?: string;
  city: ICity;
  state: IState;
  country: string;
  postal_code: string;
  center: any;
}