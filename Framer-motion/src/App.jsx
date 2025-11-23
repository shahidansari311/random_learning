import React from 'react'
import { anticipate, motion, useScroll } from "motion/react"

const App = () => {
  
  const {scrollYProgress}=useScroll();

  return (
    <div className='p-20 text-center font-mono'>

      <motion.div 
      style={{
        scaleX:scrollYProgress,
      }}
      className='bg-red-500 w-full h-3 fixed top-0 left-0 origin-left '></motion.div>
      <h2 className='text-4xl font-bold mb-8'>Hello Shahid</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Maiores labore facere voluptates explicabo ullam dolorum delectus laudantium numquam eveniet fugiat animi iure autem impedit distinctio assumenda, illo illum consequatur veniam. Deserunt a qui atque dolorum in eius libero quam laudantium quas doloremque tempora optio nesciunt magni nostrum excepturi, mollitia natus officia quos. Accusamus, fugit amet? Hic cumque incidunt adipisci quas! Natus corporis fugiat, repudiandae vel alias, nemo ullam odit quaerat illo quibusdam cumque autem accusantium aliquam unde maiores neque ut velit! Consequatur corporis suscipit cumque quidem, explicabo repudiandae temporibus a accusamus similique animi. Optio dolore asperiores ullam incidunt soluta laboriosam?</p>
      <br /><br />
      <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Molestiae suscipit ad exercitationem rerum quae. Quod sapiente provident aperiam vel, sunt eos maiores minus rem quidem maxime. Nulla est itaque cupiditate, molestias aliquid ab id! Ipsum quo dignissimos quis dolores ut rem quibusdam perferendis quam, repudiandae placeat assumenda ipsam, eaque magnam vero voluptates laboriosam quidem at totam sed perspiciatis? Illum et nam quod fugit voluptatibus. Placeat blanditiis officiis laudantium enim, dolore molestias reiciendis recusandae, quas deleniti eligendi mollitia nemo maxime odio tempore quasi dolorem inventore ullam commodi! Nam modi ea cumque esse, vitae vero repellendus illo aperiam, labore, soluta doloribus. Totam!</p>
      <br /><br />
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. A quasi culpa id velit vitae debitis! Voluptate earum corporis maxime quo alias quis, consectetur et, amet voluptatum dolorum repellat. Enim inventore, numquam unde repellat culpa aspernatur vitae dolorem nulla. Et animi expedita natus saepe ratione, iure molestias quod maiores, deleniti praesentium rem laborum fugit ipsum. Nemo delectus itaque nulla excepturi? Iste dolorem aliquam provident distinctio. Voluptatem quo deleniti, incidunt pariatur quasi tempora ducimus id! Possimus eveniet repellendus dolorum quam tempora dolores! Autem minima illum minus vero odit commodi magnam cupiditate itaque ut aspernatur ratione vitae libero vel dolorum, sapiente voluptatum ab?</p>
    </div>
  )
}

export default App  