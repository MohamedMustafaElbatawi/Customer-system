import { useState } from "react";
// function Task({ todo, onChange, onDelete }) {


  
//   const [isEditing, setIsEditing] = useState(false);
//   let todoContent;


//   if (isEditing) {
//     todoContent = (
//       <>
//         <input  value={todo.title}  onChange={e => {   onChange({  ...todo,  title: e.target.value   }) }} />

//         <button onClick={() => setIsEditing(false)}>   Save  </button>
//       </>
//     );
//   } else {
//     todoContent = (
//       <>
//         {todo.title}
//         <button onClick={() => setIsEditing(true)}>  Edit </button>
//       </>
//     );
//   }


const TaskList = ({item, onSave, onDelete }) => {
//     const [isEditing, setIsEditing] = useState(false);

//      let todoContent;


//   if (isEditing) {
//     todoContent = (
//       <>
//         <input  value={}  onChange={e => {   onChange({  ...todo,  title: e.target.value   }) }} />

//         <button onClick={() => setIsEditing(false)}>   Save  </button>
//       </>
//     );
//   } else {
//     todoContent = (
//       <>
//         {todo.title}
//         <button onClick={() => setIsEditing(true)}>  Edit </button>
//       </>
//     );
//   }


//   return (
//     <div>
        
//     </div>
//   )




  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(item);

  const handleSave = () => {
    onSave(editValue); // يرجع القيم المعدلة للأب
    setIsEditing(false);
  };

  return (
    <tr>
      <td>{item.id}</td>

      <td>
        {isEditing ? (
          <>
            <input
              type="text"
              value={editValue.Fname}
              onChange={(e) =>
                setEditValue({ ...editValue, Fname: e.target.value })
              }
            />
            <input
              type="text"
              value={editValue.Lname}
              onChange={(e) =>
                setEditValue({ ...editValue, Lname: e.target.value })
              }
            />
          </>
        ) : (
          `${item.Fname} ${item.Lname}`
        )}
      </td>

      <td>{isEditing ? <input
        type="number"
        value={editValue.age}
        onChange={(e) => setEditValue({ ...editValue, age: e.target.value })}
      /> : item.age}</td>

      <td>{isEditing ? <input
        type="text"
        value={editValue.country}
        onChange={(e) => setEditValue({ ...editValue, country: e.target.value })}
      /> : item.country}</td>

      <td>{isEditing ? <input
        type="email"
        value={editValue.email}
        onChange={(e) => setEditValue({ ...editValue, email: e.target.value })}
      /> : item.email}</td>

      <td>{isEditing ? <input
        type="text"
        value={editValue.status}
        onChange={(e) => setEditValue({ ...editValue, status: e.target.value })}
      /> : item.status}</td>

      <td>
        {isEditing ? (
          <button onClick={handleSave}>Save</button>
        ) : (
          <button onClick={() => setIsEditing(true)}>Edit</button>
        )}
        <button onClick={() => onDelete(item.id)}>Delete</button>
      </td>
    </tr>
  );
};

export default TaskList



// const initialTodos = [
//   { id: 0, title: "Buy milk", done: true },
//   { id: 1, title: "Eat tacos", done: false },
//   { id: 2, title: "Brew tea", done: false },
// ];
// const App = () => {

//   const [todos, setTodos] = useState(initialTodos);
//   const [nextId, setNextId] = useState(3);

//   function handleAddTodo(title) {
//     setTodos(todos.concat({id:nextId, title:title , done: false}))
//     setNextId(nextId +1)
//   }

//   function handleChangeTodo(nextTodo) {
//     setTodos(todos.map(x=>
//       x.id ===  nextTodo.id ? nextTodo : x
//     ))

//   }

//   function handleDeleteTodo(todoId) {
//     const asd = todos.filter(z=>{
//       return z.id !== todoId
//     })
//     setTodos(asd)
//   }

//   return (

//      <>
//       <AddTodo  onAddTodo={handleAddTodo}   />

//       <TaskList todos={todos}  onChangeTodo={handleChangeTodo} onDeleteTodo={handleDeleteTodo}  />

//     </>

//   );
// };

