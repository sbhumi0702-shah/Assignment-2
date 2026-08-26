import { createContext } from "react";
import College from "./components/College";
export const FacultyContext = createContext();
function App() {
  const facultyInfo = {
    "name":"Raj Mehta",
    "email":"raj@gmail.com",
    "contactno":"+91-123456789",
    "image":"https://react.dev/images/docs/scientists/7vQD0fPs.jpg"
  }
  return (
    <>
    <FacultyContext.Provider value={facultyInfo}>
    <College/>
    </FacultyContext.Provider>
    </>
  )
}
export default App
