import Link from 'next/link'

import { dbQuery } from '../../dbutils.js'

import { CommentDeleteButton } from './commentdeletebutton.jsx'

export async function Comment(params) {
  const { name, content } = params.comment;
  const commentId = params.comment.id
  const postId = params.postId;

  const commentData = (await dbQuery(`SELECT * FROM comments WHERE postid = ${commentId} ORDER BY id DESC`)).rows;
  const editURL = `/posts/${postId}/editcomment/${commentId}`

  return (
    <div key={postId}>
      <br/>
      <p>
        Comment from {name}
      </p>
      <p className="respect-newlines">
        "{content}"
      </p>
      <br/>
      <Link href={editURL}>
        <button>
          Edit
        </button>
      </Link> <CommentDeleteButton commentId={commentId} />
      <br/>
      <br/>
    </div>
  )
}
