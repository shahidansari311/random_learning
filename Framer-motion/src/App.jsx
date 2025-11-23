import React from 'react'
import { motion } from "motion/react"

const App = () => {
  
  return (
    <div>
      <motion.div  
      animate={{ 
        x:100,
        y:200
      }} 
      className='box '>

      </motion.div>
    </div>
  )
}

export default App  