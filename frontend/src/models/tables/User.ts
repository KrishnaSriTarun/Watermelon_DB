import { Model } from '@nozbe/watermelondb'
import { text, children } from '@nozbe/watermelondb/decorators'
import Post from './Post'

export default class User extends Model {
      static table = 'users'

      @text('name') name!: string
      @text('email') email!: string
      @children('posts') posts!: Post[]
}
