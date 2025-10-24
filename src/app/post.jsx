import Link from 'next/link'

import { dbQuery } from './dbutils.js'

import { CommentList } from './commentlist.jsx'

export async function Post(params) {
  const { id, name, content } = params.post;
  const postURL = `/post/${id}`;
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
      <CommentList postId={id} />
    </div>
  );
}
