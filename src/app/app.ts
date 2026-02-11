import { ChangeDetectorRef, Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Product } from './services/product';
import { Users } from './services/users';
import { User } from './interfaces/User';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // productData:{
  //   name:string;
  //   branch:string;
  //   price:number;
  // }[] | undefined;
  productList:any;
  users:User[]=[];
  // protected readonly title = signal('Services');
  // constructor(private Productservice:Product){}
  constructor(private user:Users,private x:ChangeDetectorRef){}
  ngOnInit(){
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
    this.getUser();
    this.x.detectChanges();
    
  }
  getUser(){
    this.user.getUsers().subscribe((data:User[])=>{
      console.log(data);
      this.users=data;
      
      
    })
  }
  addUser(user:User){
    this.user.saveUsers(user).subscribe((data:User)=>{
      if(data){
        this.getUser();
      }
    })
  }
}
