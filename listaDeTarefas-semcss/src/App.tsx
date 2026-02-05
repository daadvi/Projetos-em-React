import { useState } from "react"
import { InputAdd } from "./components/InputAdd.tsx"
import { TodoItem } from "./components/TodoItem.tsx"

export function App() {
  const [list, setList] = useState([
    {id: '1', label: 'mercado', complete: false},
    {id: '2', label: 'cozinhar', complete: false},
    {id: '3', label: 'banho', complete: false},
    {id: '4', label: 'ler', complete: false},
  ])

  const handleAdd = (value: string) => {
    setList([...list, { id: (list.length + 1).toString(), complete: false, label: value}])
  }

  const handleRemove = (id: string) => {
    setList([...list.filter(item => item.id !== id)])
  }

  const handlecomplete = (id: string) => {
    setList([...list.map(item => ({ ...item, complete: item.id === id ? true : item.complete}))])
  }

  return (
    <>
      <div>
        <InputAdd onAdd={handleAdd}/>
        
        <ol>

          {list.map(listItem => (
            <TodoItem 
              key={listItem.id}

              id={listItem.id}
              label={listItem.label}
              complete={listItem.complete}

              onRemove= {() => handleRemove(listItem.id)}
              onComplete= {() => handlecomplete(listItem.id)}
            />
          ))}
          
        </ol>
      </div>
    </>
  )
}

