import { RoleModel } from "./roleModel";

export interface UserModel{
    id:number;
    name:string;
    phone:string;
    roles:RoleModel[]
}