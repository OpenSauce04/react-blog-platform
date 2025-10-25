'use client'

export function SortButton(params) {
  var displayString = 'Newest'
  var redirectString = '/?byOldest=1'

  if (params.byOldest) {
    displayString = 'Oldest'
    redirectString = '/'
  }

  return (
    <button onClick={() => {window.location.href = redirectString}}>
      Sort by: {displayString}
    </button>
  )
}
