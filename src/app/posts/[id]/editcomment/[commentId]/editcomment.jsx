import { redirect } from 'next/navigation';

import { dbQuery } from '../../../../dbutils.js'

export async function EditComment(params) {
  const postId = params.postId
  const commentId = params.commentId
  async function submitEditedComment(formData) {
    'use server';

    const name = formData.get('name');
    const content = formData.get('content');

    await dbQuery('UPDATE comments SET name=$1, content=$2 WHERE id = $3', [name, content, commentId]);

    redirect(`/posts/${postId}`)
  }

  return (
    <>
      <form action={submitEditedComment}>
        <h2>Edit Comment</h2>
        <p>Name:</p>
        <input id="commentNameInput" name="name" />
        <p>Post:</p>
        <textarea id="commentContentInput" name="content" />
        <br/>
        <button type="submit">Send</button>
      </form>
    </>
  );
}
