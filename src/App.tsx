import { useState, type HtmlHTMLAttributes } from 'react'
import './App.css'


interface Item {
  id: number,
  text: string
}

function App() {
  const [items, setItems] = useState<Item[]>([
    { id: 1, text: "Apple" },
    { id: 2, text: "Orange" },
    { id: 3, text: "Grape" },
    { id: 4, text: "Pear" },
    { id: 5, text: "Watermelon" }
  ])

  const [dragedItemId, setDraggedItemId] = useState<number | null>(null)

  const handleDragStart = (id: number) => {
    setDraggedItemId(id)
  }

  const handleDragOver = (e: React.DragEvent<HTMLLIElement>, id: number) => {
    e.preventDefault();
    if (dragedItemId === null || dragedItemId === id) return

    const draggedIndex = items.findIndex((item: Item): boolean => item.id === dragedItemId);
    const targetIndex = items.findIndex((item: Item): boolean => item.id === id)

    // copy the array
    const updatedItems = [...items];
    const [draggedItem] = updatedItems.splice(draggedIndex, 1);
    updatedItems.splice(targetIndex, 0, draggedItem)

    setItems(updatedItems);
  }

  const handleDrop = () => {
    setDraggedItemId(null)
  }



  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-10 text-gray-800">Drag to Reorder</h1>

      <ul className='bg-white shadow-lg rounded-xl p-4 w-72'>
        {items.map(item => (
          <li
            draggable
            key={item.id}
            onDragStart={() => handleDragStart(item.id)}
            onDragOver={(e) => handleDragOver(e, item.id)}
            onDrop={handleDrop}
            className={`p-3 my-2 rounded-lg text-lg font-medium cursor-grab transition-all flex items-center justify-center 
  ${dragedItemId === item.id
                ? 'bg-blue-200 text-blue-900 scale-105'
                : 'bg-blue-500 text-white hover:bg-blue-600'
              }`}
          >
            {item.text}

          </li>
        ))}

      </ul>
    </div >
  )
}

export default App
