import type { Service } from "./service"

export type Purchase = {
    id: number,
    service: Service,
    purchaseDate: string
}