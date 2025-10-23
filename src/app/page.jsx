import { Post } from './post.jsx'

export default function Home() {
  return (
    <>
      <Post id={1} content="Hello World!" />
      <Post id={2} content="Goodbye World!" />
    </>
  );
}
