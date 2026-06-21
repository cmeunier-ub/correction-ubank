import { bankDatabase } from "../database/bank-database";
import { DatabaseId } from "../database/database";

type AccountData = {
    id: DatabaseId,
    number: string,
    amount: number
}

export class Account
{
    public static updateAmount(accountId: DatabaseId, amountVariation: number): boolean
    {
        return bankDatabase.exec(
            "UPDATE accounts SET amount = amount + ? WHERE id = ?",
            [amountVariation, accountId]
        )
    }

    public static find(accountId: DatabaseId): AccountData | null
    {
        const accounts = bankDatabase.select<AccountData>(
            "SELECT * FROM accounts WHERE id = ?",
            [accountId]
        );

        return accounts[0] ?? null;
    }

    public static findByNumber(accountNumber: string): AccountData | null
    {
        const accounts = bankDatabase.select<AccountData>(
            "SELECT * FROM accounts WHERE number = ?",
            [accountNumber]
        );

        return accounts[0] ?? null;
    }

    public static create(accountNumber: string, startAmount: number = 0): AccountData | null
    {
        const result = bankDatabase.exec(
            "INSERT INTO accounts (number, amount) VALUES (?, ?)",
            [accountNumber, startAmount]
        );

        const lastId = bankDatabase.getLastId();

        if (!result || lastId === null)
            return null;

        return {
            id: lastId,
            number: accountNumber,
            amount: startAmount
        }
    }
}