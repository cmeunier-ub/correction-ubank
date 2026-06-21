export type DatabaseId = number |bigint;

export interface Database
{
    select(query: string, params: any[]): unknown[];
    exec(query: string, params: any[]): boolean;
    getLastId(): DatabaseId | null;
}