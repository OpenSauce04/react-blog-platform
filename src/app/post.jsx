import Link from 'next/link'

export function Post(params) {
  const postURL = `/post/${params.id}`;
  return (
    <div key={params.id}>
      <hr/>
      <p>
        <Link href={postURL}>Post #{params.id}</Link>
      </p>
      <p className="respect-newlines">
        "{params.content}"
      </p>
    </div>
  );
}
