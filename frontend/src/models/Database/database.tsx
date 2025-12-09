import { Database } from '@nozbe/watermelondb';
import LokiJSAdapter from '@nozbe/watermelondb/adapters/lokijs'
import { mySchema } from './../Schema/schema';
import { migrations } from '../Migrations/migration'
import Post from '../tables/Post';
import User from '../tables/User';

const adapter = new LokiJSAdapter({
      schema: mySchema,
      migrations,
      useWebWorker: false, 
      useIncrementalIndexedDB: true,
});


export const database = new Database({
      adapter,
       modelClasses: [Post, User],
});
