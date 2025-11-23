import React from 'react'
import { motion } from "motion/react"

const App = () => {
  
  return (
    <div>
      <motion.div  
      animate={{ 
        x:200,
        rotate:360,
        // y:200,
        
      }} 
      transition= {{duration: 2 }}
      className='box '>

      </motion.div>
      <motion.div 
      animate={{
        x:200,
        y:100,
        scale:1.5,
        rotate:360
      }}
      transition={{
        duration:2,
        delay:2
      }}
      className="circle "></motion.div>
    </div>
  )
}

export default App  