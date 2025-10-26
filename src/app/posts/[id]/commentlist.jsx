import { dbQuery } from '../../dbutils.js'

import { Comment } from './comment.jsx'

export async function CommentList(params) {
  const postId = params.postId
  const commentData = (await dbQuery(`SELECT * FROM comments WHERE postid = ${postId} ORDER BY id DESC`)).rows;

  return (
      <div>
        <h4>Comments:</h4>
        <br/>
        <hr/>
        <hr/>
        {
          commentData.map((comment) => {
            return <div key={comment.id}>
                     <Comment comment={comment} postId={postId} />
                     <hr/>
                   </div>
          })
        }
      </div>
  )
}
