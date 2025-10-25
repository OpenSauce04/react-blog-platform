import { redirect } from 'next/navigation';

import { dbQuery } from '../../../dbutils.js'

export async function EditPost(params) {
  const id = params.postId
  async function submitEditedPost(formData) {
    'use server';

    const name = formData.get('name');
    const content = formData.get('content');

    await dbQuery('UPDATE posts SET name=$1, content=$2 WHERE id = $3', [name, content, id]);

    redirect(`/posts/${id}`)
  }

  return (
    <>
      <form action={submitEditedPost}>
        <h2>Edit Post</h2>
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
