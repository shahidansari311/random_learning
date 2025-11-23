import React from 'react'
import { anticipate, motion } from "motion/react"

const App = () => {
  
  return (
    <div>
      <motion.div
      initial={{
        x:0,
        y:0
      }}
      animate={{
        x:[0,800,800,0,0],
        y:[0,0,400,400,0],
        rotate:[0,360,0,-360]
      }}   
      transition={{
        duration:5
      }}   
      className='box'>

      </motion.div>
    </div>
  )
}

export default App  