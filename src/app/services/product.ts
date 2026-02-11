import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Product {
  constructor(private htp:HttpClient){
  }
  getProductData(){

    // return [
    //   {
    //     name:"mobile",
    //     branch:"samsung",
    //     price:20000
    //   }, {
    //     name:"laptop",
    //     branch:"dell",
    //     price:150000
    //   }, {
    //     name:"tablet",
    //     branch:"ipad",
    //     price:120000
    //   }, {
    //     name:"speaker",
    //     branch:"jbl",
    //     price:3000
    //   }
    // ]
    
    const url ="https://dummyjson.com/products";
    return this.htp.get(url);
  }
}
