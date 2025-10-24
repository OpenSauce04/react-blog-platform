import { dbQuery } from './dbutils.js'

import { Comment } from './comment.jsx'

export async function CommentList(params) {
  const postId = params.postId
  const commentData = (await dbQuery(`SELECT * FROM comments WHERE postid = ${postId} ORDER BY id DESC`)).rows;

  return (
      <div>
        Comments:
        {
          commentData.map((comment) => {
            return <Comment key={comment.id} comment={comment} />
          })
        }
      </div>
  )
}
