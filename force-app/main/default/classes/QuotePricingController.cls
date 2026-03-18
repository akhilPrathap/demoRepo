public with sharing class QuotePricingController {

    @AuraEnabled(cacheable=true)
    public static List<PricingWrapper> getQuoteLines(Id quoteId){

        List<SBQQ__QuoteLine__c> lines = [
            SELECT Name,
            SBQQ__Product__r.Name,
                   SBQQ__ListPrice__c,
                   SBQQ__SpecialPrice__c,
                   SBQQ__NetPrice__c,
                   SBQQ__Discount__c,
                   SBQQ__DiscountSchedule__c
            FROM SBQQ__QuoteLine__c
            WHERE SBQQ__Quote__c = :quoteId
        ];

        List<PricingWrapper> result = new List<PricingWrapper>();

        for(SBQQ__QuoteLine__c ql : lines){

            PricingWrapper w = new PricingWrapper();
            w.QuoteLineName = ql.Name;
            w.productName = ql.SBQQ__Product__r.Name;
            w.listPrice = ql.SBQQ__ListPrice__c;
            w.specialPrice = ql.SBQQ__SpecialPrice__c;
            w.netPrice = ql.SBQQ__NetPrice__c;
            w.discount = ql.SBQQ__Discount__c;
            w.volumeDiscountApplied =
                ql.SBQQ__DiscountSchedule__c != null;

            result.add(w);
        }

        return result;
    }

    public class PricingWrapper{
        @AuraEnabled public String QuoteLineName;
        @AuraEnabled public String productName;
        @AuraEnabled public Decimal listPrice;
        @AuraEnabled public Decimal specialPrice;
        @AuraEnabled public Decimal netPrice;
        @AuraEnabled public Decimal discount;
        @AuraEnabled public Boolean volumeDiscountApplied;
    }
}
