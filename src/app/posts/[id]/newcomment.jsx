import { redirect } from 'next/navigation';

import { dbQuery } from '../../dbutils.js'

export async function NewComment(params) {
  async function submitPost(formData) {
    'use server';

    const postId = params.postId
    const name = formData.get('name');
    const content = formData.get('content');

    await dbQuery('INSERT INTO comments(postid, name, content) VALUES($1, $2, $3)', [postId, name, content]);

    redirect('./')
  }

  return (
    <>
      <form action={submitPost}>
        <h4>New Comment</h4>
        <p>Name:</p>
        <input id="postNameInput" name="name" />
        <p>Comment:</p>
        <textarea id="postContentInput" name="content" />
        <br/>
        <button type="submit">Send</button>
      </form>
    </>
  );
}
