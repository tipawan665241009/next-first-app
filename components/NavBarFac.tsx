import React from 'react'
import Link from 'next/link'

export default function NavBarFac() {
  return (
    <div className="flex justify-center bg-gray-500 py-5">
     <Link href="/">Home</Link>
     <Link href="abut">ABOUT </Link>
     <Link href="/contact">CONTACT </Link>
     <Link href="faculty/arsandsci">ArtsANDSci </Link>
    </div>
  )
}
