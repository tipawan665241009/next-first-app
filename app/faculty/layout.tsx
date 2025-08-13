import NavBarFac from '@/components/NavBarFac';
import NavBarMain from '@/components/NavBarMain';
import React from 'react'

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    
    <div>
        <NavBarFac />
        <hr />
        <h1 className="text-2xl text-center text-red-600 font-bold">
            FACULTY
            <br />
         <span className="text-sm text-gray-500">This is the faculty layout page</span>
        </h1>
    </div>
  )
}