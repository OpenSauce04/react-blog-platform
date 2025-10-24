import { PostList } from './postlist.jsx'
import { NewPost } from './newpost.jsx'

export default function HomePage() {
  return (
    <>
      <NewPost />
      <PostList />
    </>
  );
}
