
import { Injectable } from "@angular/core";
import { guess } from "../models/guess";

@Injectable({
    providedIn: 'root'
})
export class colorService {
    listOfGuesses:guess[]=[];
    index:number=0;
    secretCode: string[] = []; 
    getAll(){
        return this.listOfGuesses;
    }
    selectColor(colorCode: number){
      switch (colorCode) {
        case 1: return '🔴';
        case 2: return '🟢';
        case 3: return '🔵';
        case 4: return '🟡';
        case 5: return '🟠';
        case 6: return '🟤';
        default: return '⚫';
      }
    }
    validateGuess(guess: guess){
      return guess.code.some(color => color === '⚫');
    }
    submitGuess(guess: guess){
      if (this.validateGuess(guess)) {
        alert("you must fill all colors...");
        return;
      }
      const result = this.checkGuess(guess,this.secretCode);
      this.listOfGuesses[this.index++]=result;
      if(result.bulls===this.secretCode.length){
        this.win();
        }
    }

    checkGuess(userGuess:guess, secretCode: string[]) {
        for(let i=0;i<userGuess.code.length;i++){
            if(userGuess.code[i]===secretCode[i])
                userGuess.bulls++;
            else{
                if(userGuess.code.some(color => color === secretCode[i]))
                    userGuess.hits++;
            }
        }
        return userGuess;
    }
    win(){
        alert(`you did it in ${this.listOfGuesses.length} guesses!!🤩👍👏`);
        this.refresh();
    }
    
    rand(){
        let indexes:number []=[1,2,3,4,5,6];
        for(let i=0;i<4;i++){
            let num=Math.floor(Math.random() * indexes.length);
            this.secretCode[i]=this.selectColor(indexes[num]);
            indexes.splice(num,1)
        }
    }
    refresh(){
        this.rand();
        this.listOfGuesses=[];
        this.index=0;
    }
  }