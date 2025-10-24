import Link from 'next/link'

import { dbQuery } from './dbutils.js'

export async function Post(params) {
  const { id, name, content } = params.post;
  const postURL = `/post/${id}`;
  return (
    <div key={id}>
      <p>
        <Link href={postURL}>Post #{id}</Link> from {name}
      </p>
      <p className="respect-newlines">
        "{content}"
      </p>
    </div>
  );
}
