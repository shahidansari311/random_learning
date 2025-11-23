import React from 'react'
import { anticipate, motion } from "motion/react"

const App = () => {
  
  return (
    <div>
      <motion.div
      drag
      whileDrag={{
        scale:0.5,
         
      }}
      dragConstraints={{
        left:0,
        top:0,
        right:1000
        ,
        bottom:500
      }}
      // dragDirectionLock='true'
      className='box'>

      </motion.div>
    </div>
  )
}

export default App  