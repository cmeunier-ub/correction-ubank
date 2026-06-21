import { accountController } from "../controllers/account.controller";
import { servicesController } from "../controllers/services.controller";
import type { Service } from "../models/service";
import type { Observer } from "../patterns/observer";

export class ServicesView implements Observer
{
    public constructor()
    {
        servicesController.subscribe(this);
    }

    public notify()
    {
        this.updateServiceList();
    }

    private updateServiceList()
    {
        const serviceList = document.querySelector<HTMLDivElement>("#services");
        if(serviceList === null)
            return;

        serviceList.innerHTML = "";

        for(const service of servicesController.services)
            serviceList.append(this.makeHTMLService(service));
    }

    private makeHTMLService(service: Service): HTMLDivElement
    {
        const htmlContainer = document.createElement("div");
        htmlContainer.classList.add("service");
        
        const serviceName = document.createElement("div");
        serviceName.classList.add("service-name");
        serviceName.textContent = service.name;

        const servicePrice = document.createElement("div");
        servicePrice.classList.add("service-price");
        servicePrice.textContent = service.price.toFixed(2) + " €";

        const purchaseButton = document.createElement("button");
        purchaseButton.classList.add("purchase");
        purchaseButton.textContent = "Acheter";
        purchaseButton.addEventListener("click", () => {
            accountController.purchase(service);
        })

        htmlContainer.append(serviceName, servicePrice, purchaseButton);

        return htmlContainer;
    }
}