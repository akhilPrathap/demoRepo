public with sharing class DiscountInsightController{

    @AuraEnabled(cacheable=true)
    public static DiscountWrapper getDiscountAnalysis(Id quoteId){

        List<SBQQ__QuoteLine__c> lines =
        [
            SELECT SBQQ__Discount__c,
                   SBQQ__NetPrice__c
            FROM SBQQ__QuoteLine__c
            WHERE SBQQ__Quote__c = :quoteId
        ];

        Decimal maxDiscount = 0;
        Decimal totalDiscount = 0;
        Decimal totalNetPrice = 0;

        for(SBQQ__QuoteLine__c ql : lines){

            Decimal d = ql.SBQQ__Discount__c == null ? 0 :
                        ql.SBQQ__Discount__c;
            Decimal n = ql.SBQQ__NetPrice__c == null ? 0 :
                        ql.SBQQ__NetPrice__c;

            totalDiscount += d;
            totalNetPrice += n;

            if(d > maxDiscount)
                maxDiscount = d;
        }

        DiscountWrapper w = new DiscountWrapper();
        w.maxDiscount = maxDiscount;
        w.totalDiscount = totalDiscount;
        w.totalNetPrice = totalNetPrice;

        return w;
    }

    public class DiscountWrapper{
        @AuraEnabled public Decimal maxDiscount;
        @AuraEnabled public Decimal totalDiscount;
        @AuraEnabled public Decimal totalNetPrice;
        @
    }
}
