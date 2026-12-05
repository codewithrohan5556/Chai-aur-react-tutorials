import React from 'react'
import ReactDOM from 'react-dom/client'

function MyApp() {
  return(
    <div>
      <h1>
        Custom App!
      </h1>
    </div>
  )
}

// ReactDOM.createRoot(document.getElementById('root')).render(
//   <React.StrictMode>
//     <MyApp />
//   </React.StrictMode>,
// )

// const ReactElement = {
//   type : 'a',
//   props : {
//       href : 'https://www.google.com',
//       target : '_blank'
//   },
//   children : 'click me to visit Google'
// }

const anotherElement = (
  <a href="https://www.google.com" target="_blank">Visit Google</a>
)

const anotherUser = "Rohan";

const ReactElement = React.createElement(
  'a',
  {
    href : "https://www.google.com",
    target : "_blank"
  },
  'click me to visit Google',
  anotherUser
)


ReactDOM.createRoot(document.getElementById('root')).render(
  ReactElement
  // <App />
)