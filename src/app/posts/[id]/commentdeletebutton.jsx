import { redirect } from 'next/navigation';

import { dbQuery } from '../../dbutils.js'

export function CommentDeleteButton(params) {
  const commentId = params.commentId;

  async function deleteComment() {
    'use server'
    await dbQuery(`DELETE FROM comments WHERE id=${commentId}`)
    redirect('./')
  }

  return (
    <button onClick={deleteComment}>
      Delete
    </button>
  )
}
