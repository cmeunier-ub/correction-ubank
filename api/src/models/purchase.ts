import { bankDatabase } from "../database/bank-database";
import { DatabaseId } from "../database/database";
import { ServiceData } from "./service";

type PurchaseQueryResultData = {
    id: DatabaseId,
    accountId: DatabaseId,
    serviceId: DatabaseId,
    purchaseDate: string,
    sid: number,
    sname: string,
    sprice: number
}
type PurchaseData = {
    id: DatabaseId,
    accountId: DatabaseId,
    serviceId: DatabaseId,
    purchaseDate: string,
    service?: ServiceData
}
export class Purchase
{
    public static find(purchaseId: DatabaseId): PurchaseData | null
    {
        const purchases = bankDatabase.select<PurchaseQueryResultData>(
            `SELECT purchases.*, services.id as sid, services.name as sname, services.price as sprice
             FROM purchases 
             JOIN services ON services.id = purchases.serviceId
             WHERE purchases.id = ?`,
            [purchaseId]
        );

        const purchase = purchases[0];
        if(!purchase)
            return null;

        return Purchase.PurchaseQueryResultDataToPurchaseData(purchase)
    }

    public static all(accountId: DatabaseId): PurchaseData[]
    {
        const purchases = bankDatabase.select<PurchaseQueryResultData>(
            `SELECT purchases.*, services.id as sid, services.name as sname, services.price as sprice
             FROM purchases 
             JOIN services ON services.id = purchases.serviceId
             WHERE accountId = ? 
             ORDER BY purchaseDate DESC`,
            [accountId]
        );

        return purchases.map(purchase => Purchase.PurchaseQueryResultDataToPurchaseData(purchase));
    }

    public static create(accountId: DatabaseId, serviceId: DatabaseId): PurchaseData | null
    {
        const results = bankDatabase.exec(
            "INSERT INTO purchases (accountId, serviceId) VALUES (?, ?)",
            [accountId, serviceId]
        );

        const lastId = bankDatabase.getLastId();
        if (results === false || lastId === null)
            return null;

        return Purchase.find(lastId);
    }

    private static PurchaseQueryResultDataToPurchaseData(purchase: PurchaseQueryResultData): PurchaseData
    {
        console.log(purchase);

        return {
            id: purchase.id,
            serviceId: purchase.serviceId,
            accountId: purchase.accountId,
            purchaseDate: purchase.purchaseDate,
            service: {
                id: purchase.sid,
                name: purchase.sname,
                price: purchase.sprice
            }
        }
    }
}