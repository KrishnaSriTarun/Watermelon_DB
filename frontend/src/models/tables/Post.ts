import { Model, Relation } from '@nozbe/watermelondb'
import { date, field, relation, text } from '@nozbe/watermelondb/decorators'
import User from './User'

export default class Post extends Model {
  static table = 'posts'

  @text('title') title!: string
  @text('body') body!: string
  @date('created_at') createdAt!: Date
  @field('updated_at') updatedAt!: Date
  @text('category') category!: string

 @relation('users', 'user_id') user!: Relation<User>;
}
