import { useState } from "react";
export default function EmployeeDetails({ onSubmit }) {
  const initialValue = {
    username: "",
    age: "",
    address: "",
    department: "",
    salary: "",
    marital: false,
    profilePhoto: null,
    photoPreview: null,
  };
  const [form, setForm] = useState(initialValue);
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    console.log(form);

    //reset form 
  setForm(initialValue);
  e.target.reset();
  };
  

  const handleInput = (e) => {
    if (e.target.type == "checkbox") {
      setForm({ ...form, [e.target.name]: e.target.checked });
    } else if (e.target.type == "file") {
      const file = e.target.files[0];
      setForm({
        ...form,
        profilePhoto: file,
        photoPreview: URL.createObjectURL(file),
      });
    } else {
      setForm((prev) => {
        return { ...prev, [e.target.name]: e.target.value };
      });
    }
  };

  return (
    <div 
      style={{ textAlign: "center", fontSize: "20px",width:"100%",margin:"auto",
        backgroundColor:"white",boxShadow: "rgba(17, 12, 46, 0.15) 0px 48px 100px 0px",
        padding:"10px"
       }}
    >
      <h2>Enter your details</h2>
      <form action="" onSubmit={handleSubmit} >
        
        <label htmlFor="name">Name: </label>
        <input
          type="text"
          name="username"
          id="name"
          placeholder="Enter your name"
          onChange={handleInput}
          className="input"
        />
        <br />
        <br />
        <label htmlFor="age">Age: </label>
        <input
        className="input"
          type="number"
          name="age"
          id="age"
          placeholder="Enter age"
          onChange={handleInput}
        />
        <br />
        <br />
        <label htmlFor="address">Address: </label>
        <input
        className="input"
          type="text"
          name="address"
          id="address"
          placeholder="Enter your city"
          onChange={handleInput}
        />
        <br />
        <br />
        <label htmlFor="department">Department: </label>
        <select  className="input" name="department" id="department" onChange={handleInput}>
          <option value="">select</option>
          <option value="Hr">Hr</option>
          <option value="Frontend Developer">Frontend Developer</option>
          <option value="Backend Developer">Backend Developer</option>
          <option value="Data Science">Data Science</option>
        </select>
        <br />
        <br />
        <label htmlFor="salary">Salary: </label>
        <input
        className="input"
          type="number"
          name="salary"
          id="salary"
          placeholder="enter salary"
          onChange={handleInput}
        />
        <br />
        <br />
        <label>
          Married:
          <input
          className="input"
            type="checkbox"
            name="marital"
            checked={form.marital}
            onChange={handleInput}
          />
        </label>

        <br />
        <br />
        <label htmlFor="">Profile : </label>
        <input
          type="file"
          name="profilePhoto"
          id=""
          accept="image/*"
          onChange={handleInput}
        />
        {form.photoPreview && (
          <img src={form.photoPreview} alt="Profile Preview" width="100" />
        )}
        <br />
        <br />
        <input  className="submit"
        style={{padding:"12px 18px", backgroundColor:"#5975CC", border:"none", color:"white",
          
        }}
         type="submit" value="Submit" />
      </form>
    </div>
  );
}
