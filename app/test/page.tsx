"use client"
import { on } from 'events'
import React from 'react'
import { toast } from 'sonner'

const page = () => {

  const onclick = ()=> {
    toast.success("This is a test toast from test page!")
  }

  return (
    <div>
      <button onClick={onclick}>click</button>
    </div>
  )
}

export default page