
import './App.css'

function App() {

  // const arr = ["Danish", "Rohit", "Shubham"];

  // const arr = [
  //   {id:1, name:"Nadir", age:24},
  //   {id:2, name:"Danish", age:24},
  //   {id:3, name:"Tabish", age:24},
  //   {id:4, name:"Faisal", age:24},
  // ]

  const arr = [
    ['html', 'css', 'react', 'javascript'],
    ['mongodb', 'nodejs', 'express']
  ]

  return (
    <>
      <h1>Hello Everyone</h1>

      
      {/*✅✅ to fetch data coming from backend normal array*/}
      {/* {arr.map((item,index) => {
        console.log(index)
        return (
          <h2 key={item}>{item}</h2>
        )

      })} */}


      {/*✅✅ array of objects */}
      {/* {
        arr.map((user,index)=>{
          console.log(user)
          return (
            <div key={index} className='bg-[tomato] mt-5'>
              <p>{user.id}</p>
              <h2>{user.name}</h2>
              <p>{user.age}</p>
            </div>
          )
        })
      } */}


      {
        arr.map((item, index)=>{
          console.log(item)
          return (
            <div key={index}>
              {item.map((nesteItem, index)=>{
                return (
                  <h2 key={index}>{nesteItem}</h2>
                )
              })}
            </div>
          )
        })
      }


    </>
  )
}

export default App
