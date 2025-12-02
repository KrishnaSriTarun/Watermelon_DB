export const mockPull = async (lastPulledAt: number) => {
      return {
            changes: {
                  posts: {
                        created: [
                              {
                                    id: "1",
                                    title: "From Mock Server",
                                    body: "This is test data",
                                    category: "demo",
                                    created_at: Date.now(),
                                    updated_at: Date.now()
                              }
                        ],
                        updated: [],
                        deleted: []
                  }
            },
            timestamp: Date.now()
      }
}

export const mockPush = async (changes: any) => {
      console.log("Received changes from app:", changes)
}
