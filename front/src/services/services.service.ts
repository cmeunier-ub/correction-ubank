import type { Service } from "../models/service";
import { APIService } from "./api.service";

export class ServicesService extends APIService
{
    public static async all(): Promise<Service[]>
    {
        const response = await fetch(`${this.baseURL}/services`);

        if(response.ok === false)
            return [];

        return await response.json();
    }
}