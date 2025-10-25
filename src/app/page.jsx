import { Title } from './title.jsx'
import { PostList } from './postlist.jsx'
import { NewPost } from './newpost.jsx'

export default async function HomePage({ searchParams }) {
  const byOldest = ((await searchParams).byOldest == '1');
  console.log(byOldest)
  return (
    <>
      <Title />
      <NewPost />
      <br/>
      <hr/>
      <hr/>
      <br/>
      <PostList byOldest={byOldest} />
    </>
  );
}
