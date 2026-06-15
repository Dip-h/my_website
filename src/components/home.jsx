import { useState } from "react";
import profile from "../assets/profile.jpg";
function Home() {
    const [count,setCount]= useState(0);
  return (
    <div>
      <h1>Welcome to My Website</h1>
      <p>This is the home Page</p>
      <button>Learn More</button>
      <img
        src={profile}
        alt="Profile"
        width="200"
      />
      <button onClick={()=>setCount(count+1)}>
        Increase
      </button>
      <h1>Value{count}</h1>
      <button onClick={()=>setCount(count-1)}>Decrease</button>
    </div>
  );
}
export default Home;
