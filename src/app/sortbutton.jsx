'use client'

import Link from 'next/link'

export function SortButton(params) {
  var displayString = 'Newest'
  var redirectString = '/?byOldest=1'

  if (params.byOldest) {
    displayString = 'Oldest'
    redirectString = '/'
  }

  return (
    <Link href={redirectString}>
      <button>
        Sort by: {displayString}
      </button>
    </Link>
  )
}
