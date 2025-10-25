import Link from 'next/link'

import { dbQuery } from './dbutils.js'

export async function Post(params) {
  const { id, name, content } = params.post;
  const postURL = `/posts/${id}`;
  return (
    <div key={id}>
      <br/>
      <p>
        <Link href={postURL}>Post #{id}</Link> from {name}:
      </p>
      <br/>
      <p className="respect-newlines">
        {content}
      </p>
      <br/>
    </div>
  );
}
