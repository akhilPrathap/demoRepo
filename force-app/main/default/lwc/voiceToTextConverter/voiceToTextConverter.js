import { LightningElement, track } from 'lwc';

export default class VoiceToTextConverter extends LightningElement {

    @track transcript = '';
    @track isRecording = false;
    @track errorMessage = '';
    recognition;
    finalTranscript = '';

    connectedCallback() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            this.recognition = new SpeechRecognition();
            this.recognition.continuous = true;
            this.recognition.interimResults = true;
            this.recognition.lang = 'en-US';
            this.recognition.onresult = (event) => {
                let interimTranscript = '';
                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    if (event.results[i].isFinal) {
                        this.finalTranscript += event.results[i][0].transcript + '- ';
                    } else {
                        interimTranscript += event.results[i][0].transcript;
                    }
                }
                this.transcript = this.finalTranscript + interimTranscript;
                this.recognition.onerror = (event) => {
                    console.log('Speech recognition error:', event.error);
                    this.errorMessage = 'Speech recognition error: ' + event.error;
                    this.isRecording = false;
                }
            }
        }
        else{
                console.log('Speech recognition not supported');
            this.errorMessage = 'Speech recognition not supported';
        }

    }
    startRecording(){
        if(this.recognition && !this.isRecording){
            this.recognition.start();
            this.isRecording = true;
            this.finalTranscript = '';
            this.errorMessage = '';
            this.transcript = '';
        }
    }
    stopRecording(){
        if(this.recognition && this.isRecording){
            this.recognition.stop();
            this.isRecording = false;
        }
    }

    get isStopDisabled(){
        return !this.isRecording;
    }


    get isStartDisabled(){
        return this.isRecording;
    }   

    get hasErrorMessage(){ 
        return this.errorMessage  != '';
    }

    get shouldShowDefaultMessage(){
        return this.transcript ==='' && this.errorMessage === '';
    }
}