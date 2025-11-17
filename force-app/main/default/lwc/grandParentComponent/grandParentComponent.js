import { LightningElement } from 'lwc';

export default class GrandParentComponent extends LightningElement {


    ProductList=[
        {
            productId:1,
            productName:'BajajPulsar150',
            productPrice:100000,
            ProductVarients:[
                {
                    varientId:121,
                    varientName:'Black',
                    varientPrice:150000
                },
                {
                    varientId:122,
                    varientName:'White',
                    varientPrice:145000
                }
            ],
            productSpecfication:'This is bajaj pulsar 150 model' 
        },
         {
            productId:2,
            productName:'Bajaj pulsar NS200',
            productPrice:120000,
            ProductVarients:[
                {
                    varientId:123,
                    varientName:'red',
                    varientPrice:1250000
                },
                {
                    varientId:124,
                    varientName:'blue',
                    varientPrice:135000
                }
            ],
            productSpecfication:'This is bajaj pulsar Ns200 model' 
        },
         {
            productId:1,
            productName:'BajajPulsarN150',
            productPrice:130000,
            ProductVarients:[
                {
                    varientId:121,
                    varientName:'matBlack',
                    varientPrice:145000
                },
                {
                    varientId:122,
                    varientName:'Neon',
                    varientPrice:155000
                }
            ],
            productSpecfication:'This is bajaj pulsar N150 model' 
        }
    ]
}