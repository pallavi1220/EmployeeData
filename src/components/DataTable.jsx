export default function DataTable({ data, deleteEmp}) {
  return (
    <div style={{textAlign:"center"}} className="table">
    <h1>Employee Details</h1>
      <table border="1" cellspacing="0" cellpadding="10" >
        <thead>
          <tr >
            <th>Name</th>
            <th>Age</th>
            <th>Address</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Marital Status</th>
            <th>Photo</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan="8" style={{textAlign:"center"}}>No entries yet</td>
            </tr>
          ) : (
            data.map((row, index) => (
              <tr key={index}>
                <td>{row.username}</td>
                <td>{row.age}</td>
                <td>{row.address}</td>
                <td>{row.department}</td>
                <td>{row.salary}</td>
                <td>{row.marital ? "Married":"Single"}</td>
                <td>{row.photoPreview  && <img src={row.photoPreview} alt="profile" width="50"  />}</td>
                <td><button 
                style={{backgroundColor:"red",color:"white",border:"none",padding:"10px",cursor:"pointer"}}
                onClick={()=> deleteEmp(index)}>Delete</button></td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
