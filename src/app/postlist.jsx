import { dbQuery } from './dbutils.js'

import { SortButton } from './sortbutton.jsx'
import { Post } from './post.jsx'

export async function PostList(params) {
  const byOldest = params.byOldest;

  var postData = (await dbQuery('SELECT * FROM posts ORDER BY id DESC')).rows;

  if (byOldest === true) {
    postData = postData.reverse()
  }

  return (
    <>
      <h2>Posts</h2>
      <SortButton byOldest={byOldest}/>
      <br/>
      <br/>
      {
        postData.map((post) => {
          return <div key={post.id}>
                   <hr/>
                   <Post post={post} />
                 </div>
        })
      }
    </>
  )
}
