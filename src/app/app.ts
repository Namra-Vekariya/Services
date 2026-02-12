import { ChangeDetectorRef, Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Product } from './services/product';
import { Users } from './services/users';
import { User } from './interfaces/User';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule,RouterOutlet,RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

//api and lazy loading


export class App {
  // productData:{
  //   name:string;
  //   branch:string;
  //   price:number;
  // }[] | undefined;
  productList:any;
  selectedUser:User|undefined;
  users:User[]=[];
  // protected readonly title = signal('Services');
  // constructor(private Productservice:Product){}
  constructor(private user:Users,private x:ChangeDetectorRef){}
  // ngOnInit(){
    // this.productData = this.Productservice.getProductData();
    // console.log(this.productData);
    // this.Productservice.getProductData().subscribe((data:any)=>{
    //   console.log(data);
    //   this.productList=data.products;
    // })
    //  this.user.getUsers().subscribe((data:User[])=>{
    //     console.log(data);
    //     this.users=data;
    //     this.x.detectChanges();
    // })
  //   this.getUser();
  //   this.x.detectChanges();
    
  // }
  getUser(){
    this.user.getUsers().subscribe((data:User[])=>{
      console.log(data);
      this.users=data;
      
      
    })
  }
  addUser(user:User){
   if(!this.selectedUser){
    this.user.saveUsers(user).subscribe((data:User)=>{
      if(data){
        this.getUser();
      }
    })
   }else{
    const userData= {...user,id:this.selectedUser.id}
    this.user.updateUser(userData).subscribe((data:User)=>{
      if(data){
        this.getUser();
      }
    })
    console.log(user);
    
   }
  }
  deleteUser(id:string){
    this.user.deleteUser(id).subscribe((data:User)=>{
      console.log(data);
      if(data){
        this.getUser();
      }
    })
  }
  selectUser(id:string){
    this.user.getSelectedUser(id).subscribe((data:User)=>{
      this.selectedUser=data;
      console.log(data);
      
    })
  }
}
