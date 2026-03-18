import { LightningElement, wire } from 'lwc';
import getTasks from '@salesforce/apex/getTasks.getTasks';
export default class DragAndDropComponent extends LightningElement {
Name='';
tasks='';

    @wire(getTasks)
    wiredTasks({ error, data }) {
    if (data) {
        this.tasks = data;

        console.log('data--->'+data);
    } else if (error) {
        console.error(error);
    }

    }
    handleDragStart(event) {
    event.dataTransfer.setData('text/plain', event.target.dataset.id);
}
}