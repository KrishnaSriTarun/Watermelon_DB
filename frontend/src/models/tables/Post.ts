import { Model } from '@nozbe/watermelondb'
import { date, field, text } from '@nozbe/watermelondb/decorators'

export default class Post extends Model {
      static table = 'posts'

      @text('title') title!: string
      @text('body') body!: string
      @date('created_at') createdAt!: Date
        @field('updated_at') updatedAt!: Date
  @text('category') category!:string
}
