import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  //template: "<h1>hello world</h1>",
  //template: "<h1>{{fullName}}</h1>",
  styleUrl: './app.css'
})
export class App {
  fullName = `Vikram Karthik`;
  getName(){
    return `Hi! ${this.fullName}`;
  }
}
