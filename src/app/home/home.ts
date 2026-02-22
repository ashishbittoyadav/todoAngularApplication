import { Component, signal } from '@angular/core';
import { Greeting } from '../component/greeting/greeting';
import { Counter } from '../component/counter/counter';

@Component({
  selector: 'app-home',
  imports: [Greeting,Counter],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  homeMessage = signal('Hello world! 12345');

  keyUpHandler(event: String){
    console.log('Event fired');
    console.log(event);
  }
}
