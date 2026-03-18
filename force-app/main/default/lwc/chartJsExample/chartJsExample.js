import { LightningElement, track, wire, api } from 'lwc';
import { loadScript } from 'lightning/platformResourceLoader';
import ChartJs from '@salesforce/resourceUrl/ChartJS';
import getOpportunityData from '@salesforce/apex/OpportunityChartJsController.getOpportunityData';

export default class ChartJsExample extends LightningElement {
    @api recordId;
    @track isChartJsInitialized = false;
recds =[];
keyList= [];
valueList=[];


@wire(getOpportunityData,{accIds :'$recordId'})
wiredOpportunity({data,error}){
    if(data){
    this.recds = data;
    this.keyList = Object.keys(data);
    this.valueList = Object.values(data);


     console.log('data---==>>>'+JSON.stringify(data));

    console.log('data---==>>>'+JSON.stringify(this.recds));
    console.log('keyList---==>>>'+JSON.stringify(this.keyList));
    console.log('valueList--==>>>'+JSON.stringify(this.valueList));

    }
    else{
        console.log('error---==>>>'+JSON.stringify(error));
        console.error(error);
    }
}

    renderedCallback() {
        this.chartjsHandler();
    }

    chartjsHandler() {
        if (this.isChartJsInitialized) {
            return;
        }
        this.isChartJsInitialized = true;
        Promise.all([
            loadScript(this, ChartJs)
        ])
            .then(() => {
                // Chart.js library loaded
                this.initializePieChart();
            })
            .catch(error => {
                console.log('Error loading Chart.js');
                console.error(error);
            });
    }


    initializePieChart() {
        const ctx = this.template.querySelector('canvas').getContext('2d');
        new window.Chart(ctx, {
            type: 'pie',
            data: {
                labels: this.keyList,
                datasets: [{
                    label: '# of Votes',
                    data: this.valueList,
                    backgroundColor: [
                        'rgba(255, 99, 132, 0.5)',
                        'rgba(54, 162, 235, 0.5)',
                        'rgba(255, 206, 86, 0.5)',
                        'rgba(75, 192, 192, 0.5)',
                        'rgba(153, 102, 255, 0.5)',
                        'rgba(255, 159, 64, 0.5)',
                        'rgba(0, 128, 128, 1)',
                        'rgba(255, 255, 255, 1)',
                        'rgba(255, 235, 205, 1)',
                        'rgba(255, 99, 71, 1)'

                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                title: {
                    display: true,
                    text: "Opportunity Chart"
                },
                legend: {
                    position: "bottom"
                }
            },
        });
    }
}

