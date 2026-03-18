import { LightningElement, api } from 'lwc';

export default class ChildComponent extends LightningElement {
    @api messageFromParent;
    messageToParent;
    handleChange(event){
        this.messageToParent = event.target.value;
        this.dispatchEvent(new CustomEvent('messagetoparent', {
            detail: this.messageToParent
        }));
    }
   
}