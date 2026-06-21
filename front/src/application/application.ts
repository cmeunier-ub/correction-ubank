import { AccountView } from "../views/account.view";
import { PurchasesView } from "../views/purchases.vew";
import { ServicesView } from "../views/services.view";

export class Application
{
    private _accountView: AccountView;
    private _servicesView: ServicesView;
    private _purchasesView: PurchasesView;

    public constructor()
    {
        this._accountView = new AccountView();
        this._servicesView = new ServicesView();
        this._purchasesView = new PurchasesView();
    }
}