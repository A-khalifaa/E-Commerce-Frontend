export interface ILoginData{
    email:string;
    password:string;
}

export interface ILoginRes{
    message:string;
    token:string;

}

export interface ITokenData{
    _id:string;
    name:string;
    role:string;
    iat:number;
    exp:number;
}
export interface IRegisterData {
  name: string;
  email: string;
  password: string;
}
export interface IAuthResponse {
  token: string;
}
