import { FastifyReply, FastifyRequest } from "fastify";
import { Account } from "../models/account";

type GetAmountParams = { accountNumber: string };

export class AccountsController
{
    public static find(request: FastifyRequest, reply: FastifyReply)
    {
        const { accountNumber } = request.params as GetAmountParams;

        let account = Account.findByNumber(accountNumber);

        if (account === null)
            account = Account.create(accountNumber, 500.0);

        if(account === null)
            return reply.code(500).send("Can't create unknown account");

        reply.send(account)
    }
}