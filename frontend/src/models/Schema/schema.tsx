// model/schema.js
import { appSchema, tableSchema } from '@nozbe/watermelondb'

export const mySchema = appSchema({
      version: 3,
      tables: [
            tableSchema({
                  name: 'posts',
                  columns: [
                        { name: 'title', type: 'string' },
                        { name: 'body', type: 'string' },
                        { name: 'created_at', type: 'number' },
                        { name: 'updated_at', type: 'number' } ,
                        { name: 'category', type: 'string' } 
                  ]
            })
      ]
})
