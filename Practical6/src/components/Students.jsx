import StudentMarks from "./StudentMarks";
import Program6 from "./Program6";

function Students() {
  return (
    <div>
      <Program6 />
      <div className="card">
        <StudentMarks internal={40} external={50} total={90} result="Pass" />
      </div>
    </div>
  );
}
export default Students;
