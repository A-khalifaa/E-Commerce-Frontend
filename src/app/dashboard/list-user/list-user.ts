import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { UserService } from '../../core/services/user-service';
import { IUser } from '../../core/models/user.model';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-list-user',
  imports: [CommonModule, TranslatePipe],
  templateUrl: './list-user.html',
  styleUrl: './list-user.css',
})
export class ListUser implements OnInit{
constructor(private _userService:UserService,private _cdr:ChangeDetectorRef){}

users: IUser[] = [];
  ngOnInit(): void {
   this._userService.getAllUsers().subscribe(res=>{
      this.users = res.data
      console.log(res.data);

      this._cdr.detectChanges();
   })
  }


}
