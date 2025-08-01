import React from 'react'

const Footer = ({length=0}) => {
    // const today = new Date();
  return (
    <footer>
      {/* <p>Copyright &copy; {today.getFullYear()}</p> */}
      <p>{length} List {length>1?"Items":"Item"}</p>
    </footer>
  )
}


export default Footer
