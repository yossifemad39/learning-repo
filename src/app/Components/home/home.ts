import { Component } from '@angular/core';
import { Istore } from '../../Models/istore';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  myStore : Istore;
  constructor(){
    this.myStore ={
      storeName : "this is our cake store",
      address : "Nasr City , Cairo , Egypt",
      contact : 1234567890
    }
  }
}
