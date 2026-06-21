import { bankDatabase } from "../database/bank-database"
import { DatabaseId } from "../database/database";

export type ServiceData = {
    id: DatabaseId,
    name: string,
    price: number
}

export class Service
{
    public static find(serviceId: number): ServiceData | null
    {
        const services = bankDatabase.select<ServiceData>(
            "SELECT * FROM services WHERE id = ?",
            [serviceId]
        );

        return services[0] ?? null;
    }

    public static all(): ServiceData[]
    {
        return bankDatabase.select<ServiceData>(
            "SELECT * FROM services ORDER BY name ASC"
        );
    }
}