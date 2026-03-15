import { Component, Input, SimpleChanges } from '@angular/core';
import { guess } from '../../models/guess';
import { colorService } from '../../services/colorService';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [],
  templateUrl: './history.html',
  styleUrl: './history.css',
})
export class History {
@Input() count:number=0;
_colorService:colorService=new colorService();
public constructor(colorService: colorService) { 
  this._colorService=colorService
}
history:guess[]=[];
ngOnChanges(){
  this.history=this._colorService.getAll();
}
}
