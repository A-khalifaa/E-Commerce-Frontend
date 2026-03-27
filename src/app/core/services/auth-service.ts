import { Injectable } from '@angular/core';
import { ILoginData, ILoginRes, ITokenData } from '../models/auth.model';
import { environment } from '../../../environment/environment';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, tap } from 'rxjs';
import { jwtDecode } from 'jwt-decode';
import { Router } from '@angular/router';
import { IRegisterData, IAuthResponse } from '../models/auth.model';


@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private _http:HttpClient,private _router:Router){}

  private authData = new BehaviorSubject<ITokenData | null>(null);

isLoggedIn(){
   const token = this.getToken();
   if(token){
    const decode = this.decodeToken(token);
    if(this.isValidTokenExp(decode.exp)){
      return true;
    }
   }
   return false;
}
isLoggedInWithRole(role:string){
   const token = this.getToken();
   if(token){
    const decode = this.decodeToken(token);
    if(this.isValidTokenExp(decode.exp) && role === decode.role){
      return true;
    }
   }
   return false;
}
  isValidTokenExp(exp:number){
 const expDate = exp * 1000;
 return Date.now() < expDate
  }
  authInit(){
    const token = this.getToken();

if(token){
const decode =  this.decodeToken(token)
if(this.isValidTokenExp(decode.exp))
{
this.authData.next(decode);
}
else{
this.logout();
}}}
private apiURL = environment.apiURL + 'auth';
register(data: IRegisterData) {
  return this._http.post<IAuthResponse>(this.apiURL + '/register', data);
}

getAuthData(){
  return this.authData.asObservable();
}
  login(data: ILoginData, returnUrl?: string) {
  return this._http.post<ILoginRes>(this.apiURL + '/login', data).pipe(
    tap(res => {
      this.storeToken(res.token);
      const decode = this.decodeToken(res.token);
      this.authData.next(decode);

      if (returnUrl) {
        this._router.navigate([returnUrl]); 
      } else if (decode.role === 'admin') {
        this._router.navigate(['/dashboard']);
      } else {
        this._router.navigate(['/home']);
      }
    })
  );
}
 private decodeToken(token:string){
   return jwtDecode<ITokenData>(token);
 }
private tokenKey = 'token';
  private storeToken(token:string){
localStorage.setItem(this.tokenKey,token);
  }
  private removeToken(){
    localStorage.removeItem(this.tokenKey);
  }
   getToken(){
    return localStorage.getItem(this.tokenKey);
  }
  logout(){
    this.removeToken();
    this.authData.next(null);
    this._router.navigate(['/auth/login'])
  }
  getUserData(): ITokenData | null {
  const token = localStorage.getItem('token');
  if (token) {
    return jwtDecode<ITokenData>(token);
  }
  return null;
}
}
