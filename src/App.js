

function App(){
  return (
    <div>
       {/* 1st task */}
       <div>
        <h1 className="hell">
           Wellcome to My Islamic ToDo App
        </h1>
       </div>
   

       <div>
        {/* 2nd task */}
       <Conpo/>
       <Conpo/>
       <Conpo/>
       </div>
      <div className="user-card-container">
        {/* 3rd task */}
        <UserCard/>
        <UserCard/>
        <UserCard/>
      </div>  
    </div>
  


  
) 
    
  

}

export default App;

function Conpo(){
   return (
    <nav className="wrapper">
      <div className="menu">
        <a href="#">Home</a>
        <a href="#">Tasks</a>
        <a href="#">Explore</a>
        <a href="#">About</a>

      </div>
    </nav>
   )
}

function UserCard(){
  return (
    <div className="card user-card">
      <img src="https://picsum.photos/200/300" alt="User" />
      <h2>User Name</h2>
      <p>mkedir3776@gmail.com</p>
      <button>Follow</button>
    </div>
  )
}