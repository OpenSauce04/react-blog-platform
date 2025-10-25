import { dbQuery } from '../../dbutils.js'

import { CommentDeleteButton } from './commentdeletebutton.jsx'

export async function Comment(params) {
  const { id, name, content } = params.comment;

  const commentData = (await dbQuery(`SELECT * FROM comments WHERE postid = ${id} ORDER BY id DESC`)).rows;

  return (
    <div key={id}>
      <p>
        Comment from {name} <CommentDeleteButton commentId={id} />
      </p>
      <p className="respect-newlines">
        "{content}"
      </p>
    </div>
  )
}
