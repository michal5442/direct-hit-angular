import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-game-board',
  imports: [],
  templateUrl: './game-board.html',
  styleUrl: './game-board.css',
})
export class GameBoard {

@Output() choice=new EventEmitter<number>();
selectColor(num:number){
  this.choice.emit(num);
}
}
