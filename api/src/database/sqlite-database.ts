import SQLite from "better-sqlite3"
import { Database, DatabaseId } from "./database";

export class SQLiteDatabase implements Database
{
    private db: SQLite.Database;
    private lastId: DatabaseId | null;

    public constructor(dbPath: string)
    {
        this.lastId = null;
        this.db = SQLite(dbPath);
    }

    public select<T>(query: string, params: any[] = []): T[]
    {
        try
        {
            const statement = this.db.prepare(query);
            const results = statement.all(params);

            return results as T[];
        }
        catch (error)
        {
            console.log(error);
            return [];
        }
    }

    public exec(query: string, params: any[] = []): boolean
    {
        try
        {
            const statement = this.db.prepare(query);
            const results = statement.run(params);

            if (results.changes !== 0)
                this.lastId = results.lastInsertRowid;
        }
        catch (error)
        {
            console.log(error);
            return false;
        }

        return true;
    }

    public getLastId(): DatabaseId | null
    {
        return this.lastId;
    }
}