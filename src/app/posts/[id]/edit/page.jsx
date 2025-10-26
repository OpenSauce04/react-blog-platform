import Link from 'next/link'

import { Title } from '../../../title.jsx'
import { EditPost } from './editpost.jsx'

export default async function HomePage({ params }) {
  const id = (await params).id
  const postURL = `/posts/${id}`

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
      <EditPost postId={id} />
    </>
  );
}
