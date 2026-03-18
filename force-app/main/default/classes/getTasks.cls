public with sharing class getTasks {
    public getTasks() {

    }

    @AuraEnabled(cacheable=true)
    public static List<Task> getTasks() {
        return [SELECT Id, Subject, ActivityDate, Status FROM Task];
}}
