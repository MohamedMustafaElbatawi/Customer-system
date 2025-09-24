import { useState } from "react";
import "./component/All.css";
import { FaSearch } from "react-icons/fa";

const initialTodos = {
  Fname: "",
  Lname: "",
  age: "",
  country: "",
  email: "",
  phone: "",
  adresse: "",
  status: "",
  famliyStatus: "",
};
const App = () => {
  const [inputValue, setInputvalue] = useState(initialTodos);
  const [costumer, setCostumer] = useState([]);
  const [nextId, setNextId] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  const handleClick = (e) => {
    // e.preventDefault();
    if(!inputValue.Fname.trim() || !inputValue.Lname.trim() || !inputValue.age.trim() || !inputValue.country.trim() || !inputValue.email.trim() || !inputValue.status.trim()){
      alert("Fill the field")
      return
    }

      setCostumer([...costumer, { id: nextId, ...inputValue }]);
      setNextId(nextId + 1);
      
      setInputvalue(initialTodos);
  };


  const handleDeleteClick = (x) => {
    const deleted = costumer.filter((de) => de.id !== x);

    setCostumer(deleted);
  };

  const filteredCustomers = costumer.filter((item) => {
    const fullName = `${item.Fname} ${item.Lname}`.toLowerCase();
    return fullName.includes(searchTerm.toLowerCase());
  });

  return (
    <>
      <div className="page">
        <header> Crud dashBoard </header>

        <div className="dash">
          <div className="forms">
            <form>
              <div className="inputW">
                <label>first name: <span style={{color:"red"}}>*</span> </label>
                <input
                  type="text"
                  required
                  value={inputValue.Fname}
                  placeholder="UserName"
                  onChange={(e) =>
                    setInputvalue({ ...inputValue, Fname: e.target.value })
                  }
                />
              </div>

              <div className="inputW">
                <label>Last name:<span style={{color:"red"}}>*</span></label>
                <input
                  type="text" 
                  required
                  value={inputValue.Lname}
                  placeholder="UserName"
                  onChange={(e) =>
                    setInputvalue({ ...inputValue, Lname: e.target.value })
                  }
                />
              </div>

              <div className="inputW">
                <label>age:<span style={{color:"red"}}>*</span> </label>
                <input
                  type="number"
                  required
                  placeholder="age"
                  value={inputValue.age}
                  onChange={(e) =>
                    setInputvalue({ ...inputValue, age: e.target.value })
                  }
                />
              </div>

              <div className="inputW">
                <label>Country:<span style={{color:"red"}}>*</span></label>
                <input
                  type="text"
                  required
                  placeholder="Country"
                  value={inputValue.country}
                  onChange={(e) =>
                    setInputvalue({ ...inputValue, country: e.target.value })
                  }
                />
              </div>

              <div className="inputW">
                <label>Email:<span style={{color:"red"}}>*</span></label>
                <input
                  type="email"
                  required
                  placeholder="Email"
                  value={inputValue.email}
                  onChange={(e) =>
                    setInputvalue({ ...inputValue, email: e.target.value })
                  }
                />
              </div>

              <div className="inputW">
                <label>Phone:</label>
                <input
                  type="number"
                  placeholder="Phone"
                  value={inputValue.phone}
                  onChange={(e) =>
                    setInputvalue({ ...inputValue, phone: e.target.value })
                  }
                />
              </div>

              <div className="inputW" style={{ width: "100%" }}>
                <label>Adresse:</label>
                <input
                  type="text"
                  placeholder="Adresse"
                  style={{ width: "95%" }}
                  value={inputValue.adresse}
                  onChange={(e) =>
                    setInputvalue({ ...inputValue, adresse: e.target.value })
                  }
                />
              </div>

              <div className="inputW">
                <label>Status:<span style={{color:"red"}}>*</span></label>
                <select 
                  value={inputValue.status}
                  onChange={(e) =>
                    setInputvalue({ ...inputValue, status: e.target.value })
                  }
                >
                  <option>active</option>
                  <option>student</option>
                  <option>graduate</option>
                  <option>military service</option>
                </select>
              </div>

              <div className="inputW">
                <label>Famliy Status:</label>
                <select
                  value={inputValue.famliyStatus}
                  onChange={(e) =>
                    setInputvalue({
                      ...inputValue,
                      famliyStatus: e.target.value,
                    })
                  }
                >
                  <option>action</option>
                  <option>single</option>
                  <option>married</option>
                  <option>absolute</option>
                </select>
              </div>

              <button type="submit" onClick={handleClick}>
                Add COSTUMER
              </button>
            </form>
          </div>

          <div className="bord">
            <div className="center">
              <div
                style={{ position: "relative", width: "400px", margin: "auto" }}
              >
                <label htmlFor="search">
                  <FaSearch className="icon" />
                </label>
                <input
                  type="search"
                  id="search"
                  placeholder="search in Costumer "
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <h4>All Costumer</h4>

              <table border="1" cellPadding="8" cellSpacing="0">
                <thead>
                  <tr style={{}}>
                    <th style={{}}>id</th>
                    <th>Full Name</th>
                    <th>Age</th>
                    <th>Country</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th>action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCustomers.map((item, index) => (
                    <tr key={item.id || index}>
                      <td> {item.id} </td>
                      <td>
                        {" "}
                        {item.Fname} {item.Lname}{" "}
                      </td>

                      <td>{item.age}</td>
                      <td>{item.country}</td>
                      <td>{item.email}</td>
                      <td>{item.status}</td>
                      <td>
                        {/* <button onClick={() => handleEditClick(item.id)}>
                          Edit
                        </button> */}

                        <button onClick={() => handleDeleteClick(item.id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="text">
          <h2>Add customer data</h2>
          <p>Not available on small screens</p>
        </div>
      </div>
    </>
  );
};

export default App;
