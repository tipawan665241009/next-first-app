import { Teachers } from 'next/font/google';
import React from 'react'

export default function page({params}: {params: {teacherID: string}}) {
   const {teacherID} = params;
   console.log('Wow Wow Wow')

    return (
    <div>
      <h1 className="text-2xl text-center">
        สวัสดี อาจารย์ รหัส  : {teacherID}
        </h1>
        <h1 />
        <p>
            นี่คือหน้าสำหรับนักศึกษา รหัส {teacherID} ขอบคุณ
        </p>
    </div>
  )
}
