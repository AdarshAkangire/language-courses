import { LightningElement } from 'lwc';

export default class DataBinding extends LightningElement {

    _scorePoints=0;

    addScorePoints(event)
    {
    
     this.scorePoints=event.target.value;
      
    }

    set scorePoints(value)
    {
       value=value=='' ||value==' '?0:value
        this._scorePoints=parseInt(value)+this._scorePoints;

    }
    

    get scorePoints()
    {
        return `your score points are:- ${this._scorePoints}`;
    }


    
}