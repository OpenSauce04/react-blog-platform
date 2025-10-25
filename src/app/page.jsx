import { PostList } from './postlist.jsx'
import { NewPost } from './newpost.jsx'

export default async function HomePage({ searchParams }) {
  const byOldest = ((await searchParams).byOldest == '1');
  console.log(byOldest)
  return (
    <>
      <center>
        <h1>Open Blog</h1>
      </center>
      <NewPost />
      <br />
      <PostList byOldest={byOldest} />
    </>
  );
}
