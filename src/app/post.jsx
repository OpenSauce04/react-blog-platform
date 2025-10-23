import Link from 'next/link'

import { dbQuery } from './dbutils.js'

import { Comment } from './comment.jsx'

export async function Post(params) {
  const { id, name, content } = params.post
  const postURL = `/post/${id}`;

  const commentData = (await dbQuery(`SELECT * FROM comments WHERE postid = ${id} ORDER BY id DESC`)).rows;

  return (
    <div key={id}>
      <hr/>
      <p>
        <Link href={postURL}>Post #{id}</Link> from {name}
      </p>
      <p className="respect-newlines">
        "{content}"
      </p>
      <br/>
      <div>
        Comments:
        {
          commentData.map((comment) => {
            return <Comment key={comment.id} comment={comment} />
          })
        }
      </div>
    </div>
  );
}
