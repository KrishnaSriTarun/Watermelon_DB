import { schemaMigrations, addColumns } from '@nozbe/watermelondb/Schema/migrations'

export const migrations = schemaMigrations({
      migrations: [
            {
                  toVersion: 2,
                  steps: [
                        addColumns({
                              table: 'posts',
                              columns: [
                                    { name: 'updated_at', type: 'number' }
                              ]
                        })
                  ]
            },
            {
                  toVersion: 3,
                  steps: [
                        addColumns({
                              table: 'posts',
                              columns: [
                                    { name: 'category', type: 'string' }
                              ]
                        })
                  ]
            }

      ]
})
