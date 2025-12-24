

function NavBar() {
  return (
    <div className="flex justify-between items-center">
      <div className="w-30 h-30 ">
        <img style={{
          width:"100px",height:"100px",marginLeft:"3px",
        }} src="./logo.png" alt="" className="" />
      </div>
      <ul className="flex gap-5 py-5 px-5 text-2xl font-bold">
        <li className="bg-blue-600 rounded-xl py-3 px-3 text-white">Home</li>
        <li className="bg-blue-600 rounded-xl py-3 px-3 text-white">Page</li>
        <li className="bg-blue-600 rounded-xl py-3 px-3 text-white">Contact</li>
      </ul>

    </div>
  )
}

export default NavBar
