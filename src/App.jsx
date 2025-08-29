import EmployeeDetails from './components/EmployeeDetails'
import DataTable from './components/DataTable'
import { useState } from 'react'
import './App.css'

function App() {

  const [rows,setRows]= useState([]);
  const [filterDept, setFilterDept] = useState("All");
  const [sortOrder, setSortOrder] = useState("none");
  

  const addRow = (rowData)=>{
    setRows(prev =>[...prev, rowData]);
  }

  const deleteEmp =(index)=> {
    const updatedEmp = rows.filter((_, i)=> i !== index);
    setRows(updatedEmp);
  }
  const filteredRows =
    filterDept === "All"
      ? rows
      : rows.filter(emp => emp.department === filterDept);

  //  Sort by salary
  const sortedRows = [...filteredRows].sort((a, b) => {
    if (sortOrder === "asc") return a.salary - b.salary;
    if (sortOrder === "desc") return b.salary - a.salary;
    return 0;
  });


  

  return (
    <>
     
     
     
     {/* FILTER & SORT SECTION */}
      <div className='filter-sort-container'>
        <label >Filter by Department: </label>
        <select
          value={filterDept}
          onChange={(e) => setFilterDept(e.target.value)}
          style={{ marginRight: "20px", padding: "5px" }}
        >
          <option value="All">All</option>
          <option value="Hr">HR</option>
          <option value="Frontend Developer">Frontend Developer</option>
          <option value="Backend Developer">Backend Developer</option>
          <option value="Data Science">Data Science</option>
        </select>

        <label style={{ fontWeight: "bold" }}>Sort by Salary: </label>
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          style={{ padding: "5px" }}
        >
          <option value="none">None</option>
          <option value="asc">Low to High</option>
          <option value="desc">High to Low</option>
        </select>
      </div>
      <div className='app-container'>
        <EmployeeDetails onSubmit={addRow}/>
        <DataTable data={sortedRows}
      deleteEmp={deleteEmp} />
      </div>
     

    </>
  )
}

export default App
