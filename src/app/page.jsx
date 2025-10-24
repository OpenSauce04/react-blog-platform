import pg from "pg";

import { PostList } from './postlist.jsx'
import { NewPost } from './newpost.jsx'

export default function Home() {
  return (
    <>
      <NewPost />
      <PostList />
    </>
  );
}
