import type { Account } from "../models/account";
import { APIService } from "./api.service";

export class AccountService extends APIService
{
    public static async find(accountNumber: string): Promise<Account | null>
    {
        const response = await fetch(`${this.baseURL}/accounts/${accountNumber}`);

        if(response.ok === false)
            return null;

        return await response.json();
    }
}
