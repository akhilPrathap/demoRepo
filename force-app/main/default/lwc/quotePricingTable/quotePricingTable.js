import { LightningElement, api } from 'lwc';
import getQuoteLines
from '@salesforce/apex/QuotePricingController.getQuoteLines';

const COLUMNS = [
    {
        label: 'Quote Line',
        fieldName: 'QuoteLineName'
    },

    { label: 'Product', fieldName: 'productName' },

    {
        label: 'List Price',
        fieldName: 'listPrice',
        type: 'currency'
    },

    {
        label: 'Special Price',
        fieldName: 'specialPrice',
        type: 'currency'
    },

    {
        label: 'Net Price',
        fieldName: 'netPrice',
        type: 'currency'
    },

    {
        label: 'Discount %',
        fieldName: 'discount',
        type: 'percent'
    },

    {
        label: 'Volume Discount',
        fieldName: 'volumeDiscountApplied',
        type: 'boolean'
    }
];

export default class QuotePricingTable extends LightningElement {

    @api recordId;
    data = [];
    columns = COLUMNS;
    isLoading = true;
    showTable = false;
    connectedCallback(){

        getQuoteLines({quoteId : this.recordId})
        .then(res=>{
            this.data = res;
            this.showTable = true;
            this.isLoading = false;
        })
        .catch(err=>{
            console.error(err);
             this.showTable = false;
            this.isLoading = false;
        });
    }
}
