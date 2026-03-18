import { LightningElement, track, wire, api } from 'lwc';
import textToVoice from '@salesforce/apex/textToVoiceController.convertTextToVoice';
export default class TextToVoice extends LightningElement {
    @track textToSpeak;
    @api recordId ;
    name ='';
    phone='';
    email= '';

    handleChange(event) {
        this.textToSpeak = event.target.value;
    }

    @wire(textToVoice, { recId: '$recordId' })
        wiredContacts({ error, data }){
            if(data){
                console.log('data'+data);
                console.log('data'+JSON.stringify(data));
                console.log('data'+JSON.stringify(data[0].Name));
                this.name =JSON.stringify(data[0].Name);
                this.phone =JSON.stringify(data[0].Phone);
                this.email =JSON.stringify(data[0].Email); 
                if(this.name != null && this.phone != null && this.email != null){
                    this.textToSpeak = 'Hello, this contact is of , '+this.name+'  , with  phone number is '+this.phone+' and your email is '+this.email+ 'Thank you';
                    console.log('textToSpeak'+this.textToSpeak);
                }
            }
            
            else if(error){
                console.log('error'+error);
        }
    }

    handleSpeak() {
        if ('speechSynthesis' in window) {
            // Create the utterance object
            const utterance = new SpeechSynthesisUtterance(this.textToSpeak);
            
            // Optional: Configure voice/rate
            utterance.rate = 1; 
            
            // Speak the text
            window.speechSynthesis.speak(utterance);
        } else {
            console.error('Speech Synthesis not supported in this browser');
        }
    }
}
