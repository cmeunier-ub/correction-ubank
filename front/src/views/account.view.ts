import { accountController } from "../controllers/account.controller";
import type { Observer } from "../patterns/observer";

export class AccountView implements Observer
{
    public constructor()
    {
        accountController.subscribe(this);

        this.initEvents();
        this.notify();
    }

    public notify()
    {
        this.updateAccountAmount();
    }

    private initEvents()
    {
        document.querySelector<HTMLButtonElement>("#btn-load-account")?.addEventListener("click", () => {
            accountController.loadAccount(this.getAccountNumber());
        })
    }

    private getAccountNumber(): string
    {
        const input = document.querySelector<HTMLInputElement>("#txt-account-number");

        if(input === null)
            return "";

        return input.value;

    }

    private updateAccountAmount()
    {
        const accountDetails = document.querySelector<HTMLDivElement>(".account-details");
        const accountAmount = document.querySelector<HTMLDivElement>("#amount");

        if (accountDetails === null || accountAmount === null)
            return;

        accountDetails.classList.toggle("hidden", accountController.account === null);

        if (accountController.account !== null)
            accountAmount.textContent = accountController.account.amount.toFixed(2) + " €";
    }
}