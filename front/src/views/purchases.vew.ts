import { accountController } from "../controllers/account.controller";
import type { Purchase } from "../models/purchase";
import type { Observer } from "../patterns/observer";

export class PurchasesView implements Observer
{
    public constructor()
    {
        accountController.subscribe(this);
    }

    public notify()
    {
        this.updatePurchaseList();
    }

    private updatePurchaseList()
    {
        const purchaseList = document.querySelector<HTMLDivElement>("#purchases");

        if(purchaseList === null)
            return;

        purchaseList.innerHTML = "";

        for(const purchase of accountController.purchases)
        {
            purchaseList.append(this.makePurchaseHTML(purchase));
        }
    }

    private makePurchaseHTML(purchase: Purchase): HTMLDivElement
    {
        const htmlContainer = document.createElement("div");
        htmlContainer.classList.add("purchase");
        
        const serviceName = document.createElement("div");
        serviceName.classList.add("service-name");
        serviceName.textContent = purchase.service.name;

        const purchaseDate = document.createElement("div");
        purchaseDate.classList.add("purchase-date");
        purchaseDate.textContent = purchase.purchaseDate;

        htmlContainer.append(serviceName);
        htmlContainer.append(purchaseDate);

        return htmlContainer;
    }
}