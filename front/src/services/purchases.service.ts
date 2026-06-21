import type { Purchase } from "../models/purchase";
import { APIService } from "./api.service";

export class PurchasesService extends APIService
{
    public static async all(accountId: number): Promise<Purchase[]>
    {
        const response = await fetch(`${this.baseURL}/purchases/${accountId}`);

        if(response.ok === false)
            return [];

        return await response.json();
    }

    public static async purchase(accountId: number, serviceId: number): Promise<Purchase |null>
    {
        const response = await fetch(
            `${this.baseURL}/purchases/${accountId}/${serviceId}`,
        {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: "{}"
        });

        if(response.ok === false)
            return null;

        return await response.json();
    }
}