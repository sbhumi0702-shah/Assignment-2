import React from 'react';

// 4. The final nested component that displays the data
function Department(props) {
  return (
    <div style={{ border: '1px solid black', padding: '10px', margin: '5px' }}>
      <h3>Department Component</h3>
      <p>Welcome to the <strong>{props.deptName}</strong> Department!</p>
    </div>
  );
}

// 3. Student component passes props to Department
function Student(props) {
  return (
    <div style={{ border: '1px solid gray', padding: '10px', margin: '5px' }}>
      <h3>Student Component</h3>
      <Department deptName={props.deptName} />
    </div>
  );
}

// 2. Class component passes props to Student
function Class(props) {
  return (
    <div style={{ border: '1px solid silver', padding: '10px', margin: '5px' }}>
      <h3>Class Component</h3>
      <Student deptName={props.deptName} />
    </div>
  );
}

// 1. Top-level College component holds the data and starts the chain
function College() {
  const departmentName = "Computer Science and Engineering";

  return (
    <div style={{ border: '2px solid blue', padding: '15px', maxWidth: '400px' }}>
      <h2>College Component</h2>
      <Class deptName={departmentName} />
    </div>
  );
}

export default College;
