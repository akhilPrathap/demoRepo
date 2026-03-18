public with sharing class OpportunityChartJsController {
   
    
    @AuraEnabled(cacheable=true)
    public static Map<String, Integer> getOpportunityData(String accIds) {
        // Describe the field
        Schema.DescribeFieldResult fieldResult = Opportunity.StageName.getDescribe();
        // Get the list of picklist entries
        List<Schema.PicklistEntry> pEntries = fieldResult.getPicklistValues();
        List<String> picklistValues = new List<String>();

        // Iterate and collect active values
        for (Schema.PicklistEntry entry : pEntries) {
            if (entry.isActive()) {
                picklistValues.add(entry.getValue());
            }
        }

        System.debug('picklistValues'+picklistValues);
        Map<String, Integer> oppStageMap = new Map<String, Integer>();

        if (accIds != null) {
            for (AggregateResult aggr : [
                SELECT COUNT(Id) countstatus, StageName
                FROM Opportunity
                WHERE AccountId = :accIds
                GROUP BY StageName
            ]) {
                oppStageMap.put((String) aggr.get('StageName'), (Integer) aggr.get('countstatus'));
            }
        }

         System.debug('oppStageMap--->'+oppStageMap);
        if (!oppStageMap.isEmpty()) {
            for (String st : picklistValues) {
                if (!oppStageMap.containsKey(st)) {
                    oppStageMap.put(st, 0);
                }
            }
        }
 System.debug('oppStageMap--->'+oppStageMap);
        return oppStageMap;
    }
}