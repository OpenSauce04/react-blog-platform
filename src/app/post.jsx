import Link from 'next/link'

export function Post(params) {
  const { id, name, content } = params.post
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
    </div>
  );
}
