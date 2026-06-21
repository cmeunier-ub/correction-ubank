import { FastifyReply, FastifyRequest } from "fastify";
import { Service } from "../models/service";
import { Account } from "../models/account";
import { Purchase } from "../models/purchase";

type FindAllParams = { accountId: number }

type PurchaseParams = {
    accountId: number,
    serviceId: number
}

export class PurchasesController
{
    public static findAll(request: FastifyRequest, reply: FastifyReply)
    {
        const { accountId } = request.params as FindAllParams;

        const account = Account.find(accountId);

        if(account === null)
            return reply.code(404).send("Can't find given account")

        reply.code(200).send(Purchase.all(account.id));
    }

    public static purchase(request: FastifyRequest, reply: FastifyReply)
    {
        const { accountId, serviceId } = request.params as PurchaseParams;
        
        const service = Service.find(serviceId);
        if(service === null)
            return reply.code(404).send("Can't find given service")

        const account = Account.find(accountId);
        if(account === null)
            return reply.code(404).send("Can't find given account.");
        else if(account.amount < service.price)
            return reply.code(409).send("Not enough money to by this service");

        if(Account.updateAmount(account.id, -service.price) === false)
            return reply.code(500).send("Unable to update account amount");

        const purchase = Purchase.create(account.id, serviceId);
        if(purchase === null)
            return reply.code(500).send("An error has occured during purchase");

        reply.code(200).send(purchase);
    }
}