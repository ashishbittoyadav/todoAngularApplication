import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {
  counterValue=signal(0);
  increament(){
    this.counterValue.update(val => val+1);
  }
  decreament(){
    this.counterValue.update(val=>val-1);
  }
  reset(){
    this.counterValue.set(0);
  }
}
