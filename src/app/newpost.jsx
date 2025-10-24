'use server'

import { redirect } from 'next/navigation';

import { dbQuery } from './dbutils.js'

export async function NewPost(params) {
  async function submitPost(formData) {
    'use server';

    const name = formData.get('name');
    const content = formData.get('content');

    await dbQuery('INSERT INTO posts(name, content) VALUES($1, $2)', [name, content]);

    redirect('/') // Refresh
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
