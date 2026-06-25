import Blog from "./Blog" // Importing single component.
import Counter from "./Counter"
import { Profile, UserName } from "./Profile" // Importing multiple components



function Home() {
    
  return (
    <>
      <h1>Home Page</h1>
      <p>Hello {UserName}</p>
      <Profile />

      {/* Blog Page */}
      <Blog username={UserName} />  {/* "username" is a prop we are sending to Blog page with the value from profile page. */}
    
        {/* Counter App */}
        <Counter />
    </>
  )
}
export default Home
