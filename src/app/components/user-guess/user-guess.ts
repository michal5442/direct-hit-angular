
import { Component, Input} from '@angular/core';
import { GameBoard } from '../game-board/game-board';
import { History } from '../history/history';
import { guess } from '../../models/guess';
import { colorService } from '../../services/colorService';

@Component({
  selector: 'app-user-guess',
  imports: [History, GameBoard],
  templateUrl: './user-guess.html',
  styleUrl: './user-guess.css',
})
export class UserGuess {
  x:number=0;
  _colorService:colorService;//=new colorService();
  public constructor(colorService: colorService) { 
    this._colorService=colorService
  }
  currentGuess:guess=new guess();
  fontSize:string[]=['4rem','4rem','4rem','4rem']
  colors:string[]=['⚫','⚫','⚫','⚫'];
  currentChoice:number=-1;
  
  choice(num:number){
    this.fontSize[this.currentChoice]='4rem';
    this.currentChoice=num;
    this.fontSize[this.currentChoice]='5rem';
  }
  
  changeColor(color: number) {
    const displayResult = this._colorService.selectColor(color);
    for(let i=0;i<this.colors.length;i++)
    {
      if(this.colors[i]===displayResult)
      {
        alert("You can't choose the same colot tow time...")
        return;
      }
    }
    this.colors[this.currentChoice] = displayResult;
    this.currentGuess.code[this.currentChoice] = displayResult;
  }
  
  addGuess(){
    this._colorService.submitGuess({...this.currentGuess})
    for(let i=0;i<4;i++){
      this.fontSize[i]="4rem";
      this.colors[i]='⚫';
    }
    this.currentGuess=new guess();
    this.x++
  }

  startGame(){
    this.x=0;
    this._colorService.refresh();
  }
}