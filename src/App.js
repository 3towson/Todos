import { useState } from 'react';

function App() {
    const[todos, setTodos] = useState([]);
    const[text, setText] = useState('');

      function handleAdd(){
        if (text.trim() === '') return; // กันไม่ให้เพิ่มช่อง
        const newTodo = {
          id: Date.now(),
          text: text,
          done: false,
        };

        setTodos([...todos, newTodo]);
        setText(''); //เคลียร์ช่อง input หลังเพิ่ม
      }

      function handleDelete(id){
        setTodos(todos.filter((todo) => todo.id !== id));
      }

      function handdleToggle(id){
        setTodos(
          todos.map((todo) => {
            if (todo.id === id){
              return {...todo, done:!todo.done};
            }
            return todo ;
          })
        )
      }

        return (
          <div className='App'>
            <h1>My Todos</h1>

            <input 
              type="text" 
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder='เพิ่มสิ่งที่ต้องทำ'
            />
            <button onClick={handleAdd}>เพิ่ม</button>  
            
            <ul>
              {todos.map((todo) => (
                <li key={todo.id}>
                  <input
                    type="checkbox"
                    checked={todo.done}
                    onChange={() => handdleToggle(todo.id)}
                  />
                  <span style={{textDecoration:todo.done ? 'line-through' : 'none'}}>
                  {todo.text}
                  </span>
                  <button onClick={() => handleDelete(todo.id)}>ลบ</button>
                </li>
              ))}
            </ul>
          </div>
        );
}

export default App;