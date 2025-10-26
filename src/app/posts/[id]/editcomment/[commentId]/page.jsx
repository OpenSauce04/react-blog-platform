import Link from 'next/link'

import { Title } from '../../../../title.jsx'
import { EditComment } from './editcomment.jsx'

export default async function HomePage({ params }) {
  const postId = (await params).id
  const commentId = (await params).commentId
  const postURL = `/posts/${postId}`

  return (
    <>
      <Title />
      <Link href={postURL}>
        <button>
          &larr; Back
        </button>
      </Link>
      <br/>
      <br/>
      <EditComment commentId={commentId} postId={postId} />
    </>
  );
}
