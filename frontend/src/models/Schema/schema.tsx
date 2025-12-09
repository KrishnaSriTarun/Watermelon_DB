// model/schema.js
import { appSchema, tableSchema } from '@nozbe/watermelondb'

export const mySchema = appSchema({
      version: 3,
      tables: [
            // Users table
            tableSchema({
                  name: 'users',
                  columns: [
                        { name: 'name', type: 'string' },
                        { name: 'email', type: 'string' }
                  ]
            }),

            // Posts table
            tableSchema({
                  name: 'posts',
                  columns: [
                        { name: 'title', type: 'string' },
                        { name: 'body', type: 'string' },
                        { name: 'created_at', type: 'number' },
                        { name: 'updated_at', type: 'number' },
                        { name: 'category', type: 'string' },

                        // Foreign key → reference to users table
                        { name: 'user_id', type: 'string', isIndexed: true }
                  ]
            })
      ]
})
