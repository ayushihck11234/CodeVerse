import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Classroom() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        studentId: "",
        password: ""
    });

    const [savedStudent, setSavedStudent] = useState(null);

    useEffect(() => {
        const student = JSON.parse(
            localStorage.getItem("codeverseStudent") || "null"
        );

        if (student) {
            setSavedStudent(student);

            setForm({
                name: student.name || "",
                studentId: student.studentId || "",
                password: ""
            });
        }
    }, []);

    function handleChange(event) {
        const { name, value } = event.target;

        setForm((current) => ({
            ...current,
            [name]: value
        }));
    }

    function handleSubmit(event) {
        event.preventDefault();

        if (!form.name.trim() || !form.studentId.trim()) {
            return;
        }

        const student = {
            name: form.name.trim(),
            studentId: form.studentId.trim()
        };

        localStorage.setItem(
            "codeverseStudent",
            JSON.stringify(student)
        );

        setSavedStudent(student);
    }

    return (
        <div className="classroom-page">
            <div className="classroom-container">

                <button
                    className="back-button"
                    onClick={() => navigate("/campus")}
                >
                    ← BACK TO CAMPUS
                </button>

                <div className="classroom-card">

                    <div className="classroom-title">
                        CODEVERSE CLASSROOM
                    </div>

                    <div className="teacher-area">
                        <div className="teacher-avatar">
                            👨‍🏫
                        </div>

                        <div className="teacher-dialogue">
                            <strong>
                                PROFESSOR BYTE
                            </strong>

                            <p>
                                Welcome, Programmer.
                                Before you enter the Coding Lab,
                                let's create your CodeVerse profile.
                            </p>

                            <p>
                                Your progress and completed
                                missions will be connected to
                                your student ID.
                            </p>
                        </div>
                    </div>

                    {!savedStudent ? (
                        <form
                            className="student-form"
                            onSubmit={handleSubmit}
                        >
                            <label>
                                STUDENT NAME
                            </label>

                            <input
                                className="pixel-input"
                                type="text"
                                name="name"
                                placeholder="Enter your name"
                                value={form.name}
                                onChange={handleChange}
                                required
                            />

                            <label>
                                STUDENT ID
                            </label>

                            <input
                                className="pixel-input"
                                type="text"
                                name="studentId"
                                placeholder="Enter student ID"
                                value={form.studentId}
                                onChange={handleChange}
                                required
                            />

                            <label>
                                PASSWORD
                            </label>

                            <input
                                className="pixel-input"
                                type="password"
                                name="password"
                                placeholder="Create a demo password"
                                value={form.password}
                                onChange={handleChange}
                            />

                            <button
                                className="student-submit"
                                type="submit"
                            >
                                CREATE PROFILE →
                            </button>
                        </form>
                    ) : (
                        <div className="student-form">

                            <div className="teacher-dialogue">
                                <strong>
                                    PROFILE READY!
                                </strong>

                                <p>
                                    Welcome to CodeVerse,{" "}
                                    {savedStudent.name}.
                                </p>

                                <p>
                                    Student ID:{" "}
                                    {savedStudent.studentId}
                                </p>

                                <p>
                                    Your programming journey
                                    begins now.
                                </p>
                            </div>

                            <button
                                className="student-submit"
                                onClick={() =>
                                    navigate("/coding-lab")
                                }
                            >
                                ENTER CODING LAB →
                            </button>

                            <button
                                className="back-button"
                                onClick={() => {
                                    localStorage.removeItem(
                                        "codeverseStudent"
                                    );

                                    setSavedStudent(null);

                                    setForm({
                                        name: "",
                                        studentId: "",
                                        password: ""
                                    });
                                }}
                            >
                                CHANGE PROFILE
                            </button>

                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Classroom;