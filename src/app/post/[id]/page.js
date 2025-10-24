import { dbQuery } from '../../dbutils.js'

import { Post } from '../../post.jsx'
import { CommentList } from './commentlist.jsx'
import { NewComment } from './newcomment.jsx'

export default async function PostPage({ params }) {
  const id = (await params).id
  const post = (await dbQuery('SELECT * FROM posts WHERE id = $1', [id])).rows[0];

  return (
    <>
      <Post post={post} />
      <br/>
      <NewComment postId={id} />
      <br/>
      <CommentList postId={id} />
    </>
  );
}
