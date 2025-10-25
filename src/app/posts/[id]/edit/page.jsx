import { Title } from '../../../title.jsx'
import { EditPost } from './editpost.jsx'

export default async function HomePage({ params }) {
  const id = (await params).id

  return (
    <>
      <Title />
      <EditPost postId={id} />
    </>
  );
}
