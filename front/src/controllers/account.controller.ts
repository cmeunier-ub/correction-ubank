import type { Account } from "../models/account";
import type { Purchase } from "../models/purchase";
import type { Service } from "../models/service";
import { Notifier } from "../patterns/notifier";
import { AccountService } from "../services/accounts.service";
import { PurchasesService } from "../services/purchases.service";

class AccountController extends Notifier
{
    private _account: Account | null;
    public get account() { 
        if(this._account === null)
            return null;
        
        return { ...this._account } 
    }

    private _purchases: Purchase[];
    public get purchases() { return [...this._purchases] }

    public constructor()
    {
        super();
        this._account = null;
        this._purchases = [];
    }

    public async loadAccount(accountNumber: string)
    {
        if(accountNumber.trim() === "")
            return;

        this._account = await AccountService.find(accountNumber);

        if (this._account)
            await this.loadPurchases();
        else
            this.notify();
    }

    public async purchase(service: Service)
    {
        if (this._account === null)
            return;

        const purchase = await PurchasesService.purchase(this._account.id, service.id);

        if (purchase === null)
            return;

        this._purchases = [purchase, ...this._purchases];

        this._account.amount -= service.price;

        this.notify();
    }

    private async loadPurchases()
    {
        if (this._account === null)
            return;

        this._purchases = await PurchasesService.all(this._account.id);

        this.notify();
    }
}

export const accountController = new AccountController();