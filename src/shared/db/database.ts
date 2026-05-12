import { openDB } from 'idb'

export const dbPromise = openDB('clean-redux-db', 1, {
  upgrade(db) {
    if (!db.objectStoreNames.contains('users')) {
      db.createObjectStore('users', {
        keyPath: 'id',
      })
    }

    if (!db.objectStoreNames.contains('session')) {
      db.createObjectStore('session', {
        keyPath: 'id',
      })
    }

    if (!db.objectStoreNames.contains('articles')) {
      db.createObjectStore('articles', {
        keyPath: 'id',
      })
    }

    if (!db.objectStoreNames.contains('posts')) {
      db.createObjectStore('posts', {
        keyPath: 'id',
      })
    }
  },
})