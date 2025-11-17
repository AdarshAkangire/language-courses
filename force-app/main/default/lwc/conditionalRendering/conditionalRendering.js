import { LightningElement } from 'lwc';

export default class ConditionalRendering extends LightningElement {


    displayBox=false
    displayFirst=false;
    displaySecond=false
    displayThird=false

    firstHandler(event)
    {
        this.displayBox=true
        this.displayFirst=true
        this.displaySecond=false
        this.displayThird=false
    }
     secondHandler(event)
    {
        this.displayBox=true
        this.displayFirst=false
        this.displaySecond=true
        this.displayThird=false
    }
     thirdHandler(event)
    {
        this.displayBox=true
        this.displayFirst=false
        this.displaySecond=false
        this.displayThird=true
    }
}
