import Fastify, { FastifyInstance } from "fastify";
import FastifyCors from "@fastify/cors";
import { AccountsController } from "../controllers/accounts-controller";
import { ServicesController } from "../controllers/services-controller";
import { PurchasesController } from "../controllers/purchases-controller";

export class Server
{
    private portNumber: number;
    private fastify: FastifyInstance;

    public constructor(portNumber: 8080)
    {
        this.portNumber = portNumber;
        this.fastify = Fastify();
        this.fastify.register(FastifyCors);

        this.registerRoutes();

        this.run();
    }

    private registerRoutes()
    {
        this.registerRouteGetAccountAmount();
        this.registerRouteFindAllServices();
        this.registerRoutePurchase();
        this.registerRouteGetAllPurchases();
    }

    private run()
    {
        this.fastify.listen({port: this.portNumber});
    }

    private registerRouteGetAccountAmount()
    {
        this.fastify.get("/accounts/:accountNumber", AccountsController.find)
    }

    private registerRouteFindAllServices()
    {
        this.fastify.get("/services", ServicesController.findAll);
    }

    private registerRoutePurchase()
    {
        this.fastify.post("/purchases/:accountId/:serviceId", PurchasesController.purchase);
    }

    private registerRouteGetAllPurchases()
    {
        this.fastify.get("/purchases/:accountId", PurchasesController.findAll);
    }
}