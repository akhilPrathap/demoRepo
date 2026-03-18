import { LightningElement } from 'lwc';

export default class ParentComponent extends LightningElement {
    messageToChild;
    messageFromChild;
    
    handleChange(event) {
        this.messageToChild = event.target.value;
    }

    handleChildMessage(event) {
        this.messageFromChild = event.detail;
    }
}