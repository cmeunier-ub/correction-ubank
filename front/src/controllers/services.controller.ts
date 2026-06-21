import type { Service } from "../models/service";
import { Notifier } from "../patterns/notifier";
import { ServicesService } from "../services/services.service";

class ServicesController extends Notifier
{
    private _services: Service[];
    public get services() { return [...this._services] }

    constructor()
    {
        super();
        this._services = [];

        this.findAll();
    }

    private async findAll()
    {
        this._services = await ServicesService.all();

        this.notify();
    }
}

export const servicesController = new ServicesController();