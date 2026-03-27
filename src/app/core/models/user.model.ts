export interface IUser{
    _id:string;
    name:string;
    role:string;
    email:string;
}

export interface IUsersRes{
    message:string;
    data:IUser[];
}

export interface IUserRes {
    message: string;
    data: IUser;
}

export interface IUpdateMePayload {
    name?: string;
    email?: string;
}

export interface IChangePasswordPayload {
    currentPassword: string;
    newPassword: string;
}

export interface IMessageRes {
    message: string;
}