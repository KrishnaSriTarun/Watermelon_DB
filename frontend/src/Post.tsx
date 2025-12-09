import { useEffect, useState } from "react"
import { database } from "./models/Database/database"
import PostModel from "./models/tables/Post"
import "./Post.css"
import { syncWatermelon } from "./models/synchronization/synchronization"
import User from "./models/tables/User"

type PostWithUser = {
      post: PostModel;
      user: User;
}


const PostPage = () => {
      const [title, setTitle] = useState("")
      const [body, setBody] = useState("")
      const [category, setCategory] = useState("")
      const [posts, setPosts] = useState<PostWithUser[]>([]);


      const postsCollection = database.get<PostModel>("posts")

      const fetchPosts = async () => {
            const allPosts = await postsCollection.query().fetch();

            const postsWithUsers = await Promise.all(
                  allPosts.map(async (post) => {
                        const user = await post.user.fetch()
                        return { post, user };
                  })
            );

            setPosts(postsWithUsers);
      };


      const handleCreatePost = async () => {
            if (!title.trim() || !body.trim() || !category.trim()) return

            await database.write(async () => {
                  const user = await database.get<User>('users').create(u => {
                        u.name = "Tarun"
                        u.email = "tarun@example.com"
                  })


                  await postsCollection.create(post => {
                        post.title = title;
                        post.body = body;
                        post.category = category;
                        post.createdAt = new Date();
                        post.updatedAt = new Date();

                        (post.user as any).set(user)
                  })
            })


            setTitle("")
            setBody("")
            setCategory("")
            fetchPosts()
            await syncWatermelon();
      }

      const handleDelete = async (id: string) => {
            await database.write(async () => {
                  const post = await postsCollection.find(id)
                  await post.markAsDeleted()  // IMPORTANT
            })

            await syncWatermelon()

            await fetchPosts()
      }


      useEffect(() => {
            const start = async () => {
                  await syncWatermelon();
                  await fetchPosts();
            };
            start();
      }, []);


      return (
            <div className="post-container">
                  <h1 className="heading">WatermelonDB Posts</h1>

                  {/* Create Post */}
                  <div className="form-card">
                        <h2>Create New Post</h2>

                        <input
                              className="input"
                              placeholder="Enter title"
                              value={title}
                              onChange={(e) => setTitle(e.target.value)}
                        />

                        <textarea
                              className="textarea"
                              placeholder="Enter body"
                              value={body}
                              onChange={(e) => setBody(e.target.value)}
                        />

                        <input
                              className="input"
                              placeholder="Enter category"
                              value={category}
                              onChange={(e) => setCategory(e.target.value)}
                        />

                        <button className="btn" onClick={handleCreatePost}>
                              Add Post
                        </button>
                  </div>

                  {/* List Posts */}
                  <div className="list">
                        {posts.map(({ post, user }) => (
                              <div key={post.id} className="post-card">
                                    <h3>{post.title}</h3>
                                    <p>{post.body}</p>
                                    <p><b>Category:</b> {post.category}</p>

                                    <p>
                                          <b>User:</b>{" "}
                                          {user ? `${user.name} (${user.email})` : "No user found"}
                                    </p>

                                    <small>
                                          Created: {post.createdAt?.toLocaleString()}
                                    </small>

                                    <button
                                          className="delete-btn"
                                          onClick={() => handleDelete(post.id)}
                                    >
                                          Delete
                                    </button>
                              </div>
                        ))}

                  </div>
            </div>
      )
}

export default PostPage
