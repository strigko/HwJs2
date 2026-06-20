'use strict'

function createPromoService(){
    const promos = []

    return{
        addPromo(code, uses){
            promos[code] = uses;
        },

        usePromo(code){
            if (!(code in promos)){
                console.log("Promo was not found")
                return;
            }
            
            if(promos[code]<= 0){
                console.log("Promo is invalid");
                return;
            }
            promos[code]--;
            console.log(`Promo was used. Left: ${promos[code]}`);
        }
    };
}

const promo = createPromoService();

promo.addPromo("Summer26", 5);

promo.usePromo("Summer26");
promo.usePromo("Summer26");
promo.usePromo("Summer26");
promo.usePromo("Summer26");
promo.usePromo("Summer26");
promo.usePromo("Summer26");
promo.usePromo("Summer25");