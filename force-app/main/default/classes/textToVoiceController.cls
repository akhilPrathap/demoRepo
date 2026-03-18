public with sharing class textToVoiceController {
    public textToVoiceController() {

    }
    
    @AuraEnabled(cacheable=true)
    public static Contact convertTextToVoice(String recId){
      Contact result = new Contact();
      
        result = [SELECT Id, Name, Phone, Email FROM Contact WHERE Id = :recId LIMIT 1];

       System.debug('result'+result);
       return result;
    }
}