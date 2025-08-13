import React from 'react'
import Link from 'next/link'

export default function NavBarFac() {
  return (
    <div className="flex justify-center gap-4 bg-gray-500 py-5">
       <Link className='hover : font-bold' href="/faculty/srtandsci">ArtSci </Link>
       <Link className='hover : font-bold' href="/faculty/Business">Business </Link>
       <Link className='hover : font-bold' href="/faculty/Engineer">Engineer </Link>
       <Link className='hover : font-bold' href="/faculty/Law">Law</Link>
    </div>
  )
}