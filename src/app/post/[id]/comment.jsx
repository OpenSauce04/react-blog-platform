import { dbQuery } from '../../dbutils.js'

export async function Comment(params) {
  const { id, name, content } = params.comment;

  const commentData = (await dbQuery(`SELECT * FROM comments WHERE postid = ${id} ORDER BY id DESC`)).rows;

  return (
    <div key={id}>
      <p>
        Comment from {name}
      </p>
      <p className="respect-newlines">
        "{content}"
      </p>
    </div>
  )
}
