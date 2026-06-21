import { FastifyReply, FastifyRequest } from "fastify";
import { Service } from "../models/service";

export class ServicesController
{
    public static findAll(_request: FastifyRequest, reply: FastifyReply)
    {
        reply.send(Service.all());
    }
}