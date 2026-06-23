/*Option 1 Use Div like this
<div>
    <div></div>
    <div></div>
</div>

import React from 'react'

const App = () => {
  return (
    <div>
      
       <div id="parent">
         <h1 id="child1">Hello React</h1>
         <h2 id="child2">Welcome to React</h2>
         <h3 id="child3">Happy coding!</h3>
       </div>

       <hr size="5"  color="red"/>

       <div id="chacha">
         <h1 id="child1">Hello Nayan</h1>
         <h2 id="child2">Welcome to React</h2>
         <h3 id="child3">Happy coding!</h3>
       </div>

    </div> 

  )
}

export default App */ 






/*Option 2 Use Fragment like this 
<>
    <div></div>
    <div></div>
</>
*/


import React from 'react'

const App = () => {
  return (
    <>
      <div id="parent">
         <h1 id="child1">Hello React</h1>
         <h2 id="child2">Welcome to React</h2>
         <h3 id="child3">Happy coding!</h3>
      </div>

       <hr size="5"  color="red"/>

       <div id="chacha">
         <h1 id="child1">Hello Nayan</h1>
         <h2 id="child2">Welcome to React</h2>
         <h3 id="child3">Happy coding!</h3>
       </div> 
    
    </>

  )
}

export default App 

