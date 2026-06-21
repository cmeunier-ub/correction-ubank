import { SQLiteDatabase } from "./sqlite-database";

class BankDatabase extends SQLiteDatabase
{
    public constructor()
    {
        super("./database/db.sqlite");

        this.init();
    }

    private init()
    {
        this.createServicesTable();
        this.createAccountsTable();
        this.createPurchasesTable();

        this.registerDefaultServices();
    }

    private createServicesTable()
    {
        this.exec(`
            CREATE TABLE IF NOT EXISTS services (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT,
                price REAL,
                UNIQUE(name)
            )
        `);
    }

    private createAccountsTable()
    {
        this.exec(`
            CREATE TABLE IF NOT EXISTS accounts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                number TEXT NOT NULL,
                amount REAL NOT NULL DEFAULT 0,
                UNIQUE(number)
            )
        `);
    }

    private createPurchasesTable()
    {
        this.exec(`
            CREATE TABLE IF NOT EXISTS purchases (
                id INTEGER PRIMARY KEY,
                accountId INTEGER NOT NULL,
                serviceId INTEGER NOT NULL,
                purchaseDate DATETIME NOT NULL DEFAULT current_timestamp,
                FOREIGN KEY (accountId) REFERENCES accounts(id),
                FOREIGN KEY (serviceId) REFERENCES services(id)
            )
        `);
    }

    private registerDefaultServices()
    {
        const query = `
            INSERT OR IGNORE INTO services (name, price)
            VALUES (?, ?)
        `;

        this.exec(query, ["Logement CROUS", 200]);
        this.exec(query, ["Repas R.U.", 1]);
        this.exec(query, ["Cotisation Sport", 20]);
    }
}

export const bankDatabase = new BankDatabase();