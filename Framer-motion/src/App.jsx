import React from 'react'
import { anticipate, motion } from "motion/react"

const App = () => {
  
  return (
    <div>
      <motion.img 
      initial={{
        x:250,
      }}
      animate={{
        x:1000,
        rotate:360
      }}
      transition={{
        duration:2,
        delay:1,
        repeat:Infinity,
        ease:anticipate,
      }}
      src="https://pnganime.com/web/image-thumbnails/49/563-md.png" alt="" />
    </div>
  )
}

export default App  