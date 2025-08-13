import React from 'react'

export default function page({params}: {params: {stuCode: string}}) {
   const {stuCode} = params;
   console.log('Wow Wow Wow')

    return (
    <div>
      <h1 className="text-2xl text-center">
        สวัสดี น.ศ. รหัส  : {stuCode}!
        </h1>
        <h1 />
        <p>
            นี่คือหน้าสำหรับนักศึกษา รหัส {stuCode}!
        </p>
    </div>
  )
}
