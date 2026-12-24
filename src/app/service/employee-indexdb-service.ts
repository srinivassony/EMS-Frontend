import { Injectable } from '@angular/core';

import {
  DBSchema,
  IDBPDatabase,
  openDB
} from 'idb';

@Injectable({
  providedIn: 'root',
})
export class EmployeeIndexdbService {

  private readonly DB_NAME = 'EMSDB';
  private readonly DB_VERSION = 1;
  private readonly STORE_NAME = 'ems-user';

  private dbPromise: Promise<IDBPDatabase>;

  constructor() {
    this.dbPromise = this.initDB();
  }

  private initDB(): Promise<IDBPDatabase> {

    return openDB(this.DB_NAME, this.DB_VERSION, {
      upgrade(db) {

        if (!db.objectStoreNames.contains('ems-user')) {

          const store = db.createObjectStore('ems-user', {
            keyPath: 'id',
            autoIncrement: true
          });

          store.createIndex('by-name', 'name');
          store.createIndex('by-email', 'email', {
            unique: true
          });
          store.createIndex('by-department', 'department');
        }
      }
    })
  }

}
