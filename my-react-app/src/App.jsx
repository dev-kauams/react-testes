import './App.css'

const users = [
  {
    nome: "Lucas Silva",
    idade: 25,
    isAdmin: false
  },
  {
    nome: "Ana Costa",
    idade: 32,
    isAdmin: true
  },
  {
    nome: "Mariana Souza",
    idade: 19,
    isAdmin: false
  }
]

function App(){
  return(
    <>
      <div>
        {users.map((user, index) => (
          <div>Index: {index}, {user.nome}, {user.idade} anos, É Admin? {user.isAdmin ? "Sim" : "Não"}</div>
          ))}</div>
    </>
  )
}

export default App