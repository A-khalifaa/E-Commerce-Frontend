import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';
import {
  IChangePasswordPayload,
  IMessageRes,
  IUpdateMePayload,
  IUserRes,
  IUsersRes,
} from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private _http: HttpClient) {}
  private apiURL = environment.apiURL + 'users';

  getAllUsers() {
    return this._http.get<IUsersRes>(this.apiURL);
  }

  getMe() {
    return this._http.get<IUserRes>(`${this.apiURL}/me`);
  }

  updateMe(payload: IUpdateMePayload) {
    return this._http.patch<IUserRes>(`${this.apiURL}/me`, payload);
  }

  changePassword(payload: IChangePasswordPayload) {
    return this._http.patch<IMessageRes>(`${this.apiURL}/me/password`, payload);
  }
}
