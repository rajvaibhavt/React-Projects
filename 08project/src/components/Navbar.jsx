import { NavLink } from "react-router-dom"

function Navbar() {
  return (
    <div className=" flex items-center justify-center px-10 py-10  gap-x-10 text-sm">
      <NavLink
       
        
       className={(e) =>
            
          e.isActive ? "text-red-400" : "text-gray-300"
        }
         to="/"
      >
        Home
      </NavLink>
                               
                               

      <NavLink
        
       className={(e) =>
            
          e.isActive ? "text-red-400" : "text-gray-300"
        }
        to="/recipies"
      >
        Recipies
      </NavLink>

      <NavLink
        
        className={(e) =>
            
          e.isActive ? "text-red-400" : "text-gray-300"
        }
        to="/about"
      >
        About
      </NavLink>
      <NavLink
       
        className={`px-4 py-2 rounded ${(e) =>
            
          e.isActive ? "text-red-400" : ""}`}
        
         to="/create"
      >
        Create-recipies
      </NavLink>
    </div>
  )
}

export default Navbar