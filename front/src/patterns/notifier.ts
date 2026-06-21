import type { Observer } from "./observer";

export class Notifier
{
    private observers: Observer[];

    public constructor()
    {
        this.observers = [];
    }

    public subscribe(observer: Observer)
    {
        this.observers.push(observer);
    }

    public notify()
    {
        for(const observer of this.observers)
            observer.notify();
    }
}