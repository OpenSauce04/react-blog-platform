import { dbQuery } from './dbutils.js'

export function NewPost() {
  async function submitPost(formData) {
    'use server';

    const name = formData.get('name');
    const content = formData.get('content');

    await dbQuery('INSERT INTO posts(name, content) VALUES($1, $2)', [name, content]);
  }

  return (
    <>
      <form action={submitPost}>
        <h2>New Post</h2>
        <p>Name:</p>
        <input id="postNameInput" name="name" />
        <p>Post:</p>
        <textarea id="postContentInput" name="content" />
        <br/>
        <button type="submit">Send</button>
      </form>
    </>
  );
}
