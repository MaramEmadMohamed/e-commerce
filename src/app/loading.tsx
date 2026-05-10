import React from 'react'
import { BarLoader  } from 'react-spinners'

export default function loading() {
  return (
    <div className='flex justify-center h-screen items-center'>
     <BarLoader  color="#38da38" />

    </div>
  )
}
