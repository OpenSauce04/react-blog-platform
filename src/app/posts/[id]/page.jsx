import Link from 'next/link'

import { dbQuery } from '../../dbutils.js'

import { Title } from '../../title.jsx'
import { Post } from '../../post.jsx'
import { PostDeleteButton } from './postdeletebutton.jsx'
import { CommentList } from './commentlist.jsx'
import { NewComment } from './newcomment.jsx'

export default async function PostPage({ params }) {
  const id = (await params).id
  const post = (await dbQuery('SELECT * FROM posts WHERE id = $1', [id])).rows[0];
  const editURL = `/posts/${id}/edit`

  return (
    <>
      <Title />
      <Link href="/">
        <button>
          &larr; Back
        </button>
      </Link>
      <Post post={post} />
      <Link href={editURL}>
        <button>
          Edit
        </button>
      </Link> <PostDeleteButton postId={id} />
      <br/>
      <br/>
      <hr/>
      <br/>
      <NewComment postId={id} />
      <br/>
      <hr/>
      <br/>
      <CommentList postId={id} />
    </>
  );
}
