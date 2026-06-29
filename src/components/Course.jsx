import { useState } from "react"
import   './course.css'
export default function Course({title, desciption, level}) {
const [enroll, setEnroll] = useState(false);

const enrollHandler = ()=> {
    setEnroll((prev)=> (!prev));
}
    return (
        <>
        <h1>{title}</h1>
        <h2>{desciption}</h2>
        <h3>{level}</h3>

        <button onClick={enrollHandler}>
         { enroll? "Enrolled" : "Enroll Now!"}
        </button>

        { enroll && <p className="success-message"> You are successfully enrolled!</p>}
        </>
    )
}
