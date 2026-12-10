
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [jobs, setJobs] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [activePage, setActivePage] = useState("Dashboard");

  const [activeInterviewCategory, setActiveInterviewCategory] =
    useState("Java");
  const [expandedQuestion, setExpandedQuestion] = useState(null);

  const interviewCategories = [
    "Java",
    "SQL",
    "OOPs",
    "HR",
    "Technical",
  ];

  const interviewQuestions = {
    Java: [
      "What are the main features of Java?",
      "What is the difference between JDK, JRE, and JVM?",
      "What is the difference between == and equals()?",
      "What is the difference between String, StringBuilder, and StringBuffer?",
      "What are checked and unchecked exceptions?",
    ],
    SQL: [
      "What is the difference between WHERE and HAVING?",
      "What is the difference between DELETE, DROP, and TRUNCATE?",
      "What are primary keys and foreign keys?",
      "Explain INNER JOIN and LEFT JOIN.",
      "What is the difference between GROUP BY and ORDER BY?",
    ],
    OOPs: [
      "What are the four pillars of OOP?",
      "What is the difference between method overloading and overriding?",
      "What is inheritance?",
      "What is abstraction and encapsulation?",
      "What is the difference between an interface and an abstract class in Java?",
    ],
    HR: [
      "Tell me about yourself.",
      "What are your strengths and weaknesses?",
      "Why should we hire you?",
      "Why do you want to join our company?",
      "Where do you see yourself in five years?",
    ],
    Technical: [
      "Explain your final-year or personal project.",
      "What is the difference between a stack and a queue?",
      "Explain time complexity with an example.",
      "What happens when you enter a URL in a browser?",
      "Explain the basics of REST APIs.",
    ],
  };
  const interviewAnswers = {
  Java: [
    "Java is object-oriented, platform-independent, secure, robust, and supports multithreading. It runs on the JVM and provides automatic memory management.",
    "JDK provides development tools, JRE provides the environment to run Java programs, and JVM executes Java bytecode.",
    "== compares primitive values or object references. equals() compares object contents when the class implements it accordingly.",
    "String is immutable. StringBuilder is mutable and faster for single-threaded modifications. StringBuffer is mutable and synchronized.",
    "Checked exceptions must be caught or declared. Unchecked exceptions, such as NullPointerException, do not require this."
  ],
  SQL: [
    "WHERE filters individual rows before grouping. HAVING filters groups after GROUP BY.",
    "DELETE removes rows and supports WHERE. TRUNCATE removes all rows. DROP removes the table itself and its data.",
    "A primary key uniquely identifies each row and cannot contain NULL. A foreign key references a key in another or the same table.",
    "INNER JOIN returns matching rows from both tables. LEFT JOIN returns all rows from the left table and matching rows from the right.",
    "GROUP BY groups rows for aggregate calculations. ORDER BY sorts the result."
  ],
  OOPs: [
    "The four pillars are encapsulation, abstraction, inheritance, and polymorphism.",
    "Overloading uses the same method name with different parameters. Overriding provides a subclass implementation of an inherited method.",
    "Inheritance allows one class to reuse and extend the properties and methods of another class.",
    "Abstraction hides implementation details. Encapsulation combines data and methods while controlling access to the data.",
    "An interface defines a contract that classes implement. An abstract class can contain fields, constructors, abstract methods, and implemented methods."
  ],
  HR: [
    "Introduce yourself, mention your education, relevant skills, projects, and career goals. Keep your answer relevant to the job.",
    "Give a genuine strength with an example. Mention a manageable weakness and explain how you are improving it.",
    "Connect your technical skills, projects, willingness to learn, and ability to contribute to the company's needs.",
    "Explain what interests you about the company and role. Research the company before the interview.",
    "Describe realistic career goals and the skills and responsibilities you hope to develop."
  ],
  Technical: [
    "Explain your project's purpose, your role, technologies used, main features, challenges, and how you solved them.",
    "A stack follows LIFO: Last In, First Out. A queue follows FIFO: First In, First Out.",
    "Time complexity describes how an algorithm's running time grows with input size. A single list traversal is usually O(n).",
    "The browser resolves the domain, connects to the server, sends an HTTP request, receives a response, and renders the content.",
    "REST APIs expose resources through HTTP endpoints. Common methods include GET, POST, PUT, PATCH, and DELETE. JSON is often used to exchange data."
  ]
};

  const [problems, setProblems] = useState([]);
  const [showProblemForm, setShowProblemForm] = useState(false);
  const [editingProblem, setEditingProblem] = useState(null);

  const [problemForm, setProblemForm] = useState({
    name: "",
    platform: "LeetCode",
    difficulty: "Easy",
    status: "To Do",
  });

  const [formData, setFormData] = useState({
    company: "",
    role: "",
    location: "",
    status: "Applied",
  });

  const resetForm = () => {
    setFormData({
      company: "",
      role: "",
      location: "",
      status: "Applied",
    });
    setEditingJob(null);
    setShowForm(false);
  };

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const url = editingJob
        ? `http://localhost:5000/api/jobs/${editingJob._id}`
        : "http://localhost:5000/api/jobs";

      const response = await fetch(url, {
        method: editingJob ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to save application");
      }

      const savedJob = await response.json();

      if (editingJob) {
        setJobs((prev) =>
          prev.map((job) =>
            job._id === savedJob._id ? savedJob : job
          )
        );
      } else {
        setJobs((prev) => [...prev, savedJob]);
      }

      resetForm();
    } catch (error) {
      console.error("Error saving application:", error);
      alert("Could not save the application. Please try again.");
    }
  }

  const handleEditClick = (job) => {
    setEditingJob(job);
    setFormData({
      company: job.company,
      role: job.role,
      location: job.location || "",
      status: job.status,
    });
    setShowForm(true);
  };

  const handleAddClick = () => {
    setEditingJob(null);
    setFormData({
      company: "",
      role: "",
      location: "",
      status: "Applied",
    });
    setShowForm(true);
  };

  const handleDelete = async (job) => {
    if (
      !window.confirm(
        `Are you sure you want to delete ${job.company}?`
      )
    ) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/jobs/${job._id}`,
        { method: "DELETE" }
      );

      if (!response.ok) {
        throw new Error("Failed to delete application");
      }

      setJobs((prev) =>
        prev.filter((item) => item._id !== job._id)
      );
    } catch (error) {
      console.error("Delete error:", error);
      alert("Failed to delete application.");
    }
  };

  const resetProblemForm = () => {
    setProblemForm({
      name: "",
      platform: "LeetCode",
      difficulty: "Easy",
      status: "To Do",
    });
    setEditingProblem(null);
    setShowProblemForm(false);
  };

  const handleProblemSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = editingProblem
        ? `http://localhost:5000/api/problems/${editingProblem._id}`
        : "http://localhost:5000/api/problems";

      const response = await fetch(url, {
        method: editingProblem ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(problemForm),
      });

      if (!response.ok) {
        throw new Error("Failed to save problem");
      }

      const savedProblem = await response.json();

      if (editingProblem) {
        setProblems((prev) =>
          prev.map((p) =>
            p._id === savedProblem._id ? savedProblem : p
          )
        );
      } else {
        setProblems((prev) => [savedProblem, ...prev]);
      }

      resetProblemForm();
    } catch (error) {
      console.error("Error saving problem:", error);
      alert("Could not save the problem. Please try again.");
    }
  };

  const handleEditProblem = (problem) => {
    setEditingProblem(problem);
    setProblemForm({
      name: problem.name,
      platform: problem.platform || "LeetCode",
      difficulty: problem.difficulty,
      status: problem.status,
    });
    setShowProblemForm(true);
  };

  const handleDeleteProblem = async (problem) => {
    if (!window.confirm(`Delete "${problem.name}"?`)) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/problems/${problem._id}`,
        { method: "DELETE" }
      );

      if (!response.ok) {
        throw new Error("Failed to delete problem");
      }

      setProblems((prev) =>
        prev.filter((p) => p._id !== problem._id)
      );
    } catch (error) {
      console.error("Error deleting problem:", error);
      alert("Could not delete the problem. Please try again.");
    }
  };

  useEffect(() => {
    async function fetchJobs() {
      try {
        const response = await fetch(
          "http://localhost:5000/api/jobs"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch applications");
        }

        setJobs(await response.json());
      } catch (error) {
        console.error("Failed to fetch jobs:", error);
      }
    }

    fetchJobs();
  }, []);

  useEffect(() => {
    async function fetchProblems() {
      try {
        const response = await fetch(
          "http://localhost:5000/api/problems"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch DSA problems");
        }

        setProblems(await response.json());
      } catch (error) {
        console.error("Failed to fetch DSA problems:", error);
      }
    }

    fetchProblems();
  }, []);

  const filteredJobs = jobs.filter((job) => {
    const search = searchTerm.trim().toLowerCase();

    const matchesSearch =
      (job.company || "").toLowerCase().includes(search) ||
      (job.role || "").toLowerCase().includes(search);

    const matchesStatus =
      statusFilter === "All" || job.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="logo">PlaceMate</h2>

        <nav>
          {["Dashboard", "My Applications", "DSA Tracker", "Interview Prep"].map(
            (page) => (
              <p
                key={page}
                className={activePage === page ? "active" : ""}
                onClick={() => {
                  setActivePage(page);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                {page}
              </p>
            )
          )}
        </nav>

        <div className="sidebar-bottom">
          <p>Placement Season 2026</p>
        </div>
      </aside>

      <main className="main-content">
        {activePage === "DSA Tracker" ? (
          <>
            <header className="topbar">
              <div>
                <h1>DSA Tracker</h1>
                <p>Track your coding practice and progress.</p>
              </div>

              <button
                className="primary-button"
                onClick={() => {
                  setEditingProblem(null);
                  setProblemForm({
                    name: "",
                    platform: "LeetCode",
                    difficulty: "Easy",
                    status: "To Do",
                  });
                  setShowProblemForm(true);
                }}
              >
                + Add Problem
              </button>
            </header>

            <section className="stats">
              <div className="stat-card">
                <p>Total Problems</p>
                <h2>{problems.length}</h2>
              </div>
              <div className="stat-card">
                <p>Solved</p>
                <h2>
                  {problems.filter((p) => p.status === "Solved").length}
                </h2>
              </div>
              <div className="stat-card">
                <p>Attempting</p>
                <h2>
                  {problems.filter((p) => p.status === "Attempting").length}
                </h2>
              </div>
              <div className="stat-card">
                <p>To Do</p>
                <h2>
                  {problems.filter((p) => p.status === "To Do").length}
                </h2>
              </div>
            </section>

            {showProblemForm && (
              <section className="applications">
                <h2>
                  {editingProblem ? "Edit Problem" : "Add DSA Problem"}
                </h2>

                <form onSubmit={handleProblemSubmit}>
                  <input
                    type="text"
                    placeholder="Problem name (e.g. Two Sum)"
                    value={problemForm.name}
                    onChange={(e) =>
                      setProblemForm({
                        ...problemForm,
                        name: e.target.value,
                      })
                    }
                    required
                  />

                  <select
                    value={problemForm.platform}
                    onChange={(e) =>
                      setProblemForm({
                        ...problemForm,
                        platform: e.target.value,
                      })
                    }
                  >
                    <option value="LeetCode">LeetCode</option>
                    <option value="GeeksforGeeks">GeeksforGeeks</option>
                    <option value="CodeStudio">CodeStudio</option>
                    <option value="Other">Other</option>
                  </select>

                  <select
                    value={problemForm.difficulty}
                    onChange={(e) =>
                      setProblemForm({
                        ...problemForm,
                        difficulty: e.target.value,
                      })
                    }
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>

                  <select
                    value={problemForm.status}
                    onChange={(e) =>
                      setProblemForm({
                        ...problemForm,
                        status: e.target.value,
                      })
                    }
                  >
                    <option value="To Do">To Do</option>
                    <option value="Attempting">Attempting</option>
                    <option value="Solved">Solved</option>
                  </select>

                  <button type="submit" className="primary-button">
                    {editingProblem ? "Update Problem" : "Save Problem"}
                  </button>

                  <button type="button" onClick={resetProblemForm}>
                    Cancel
                  </button>
                </form>
              </section>
            )}

            <section className="applications">
              <div className="section-heading">
                <div>
                  <h2>My Problems</h2>
                  <p>Your saved coding practice problems.</p>
                </div>
              </div>

              {problems.length === 0 ? (
                <div className="empty-state">
                  <h3>No problems yet</h3>
                  <p>
                    Click Add Problem to start tracking your DSA practice.
                  </p>
                </div>
              ) : (
                <div className="job-list">
                  {problems.map((problem) => (
                    <div className="job-row" key={problem._id}>
                      <div>
                        <h3>{problem.name}</h3>
                        <p>{problem.platform}</p>
                        <p>Difficulty: {problem.difficulty}</p>
                        <p>Status: {problem.status}</p>
                      </div>

                      <div className="job-actions">
                        <button
                          className="edit-button"
                          onClick={() => handleEditProblem(problem)}
                        >
                          Edit
                        </button>
                        <button
                          className="delete-button"
                          onClick={() => handleDeleteProblem(problem)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        ) : activePage === "Interview Prep" ? (
          <>
            <header className="topbar">
              <div>
                <h1>Interview Prep</h1>
                <p>
                  Prepare for Java, SQL, OOPs, HR, and technical interviews.
                </p>
              </div>
            </header>

            <section className="applications">
              <h2>Choose a Category</h2>

              <div className="filter-controls">
                {interviewCategories.map((category) => (
                  <button
                    key={category}
                    className={
                      activeInterviewCategory === category
                        ? "primary-button"
                        : "edit-button"
                    }
                    onClick={() => setActiveInterviewCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <h2>{activeInterviewCategory} Interview Questions</h2>

              <div className="job-list">
  {interviewQuestions[activeInterviewCategory].map(
    (question, index) => {
      const questionId = `${activeInterviewCategory}-${index}`;
      const isExpanded = expandedQuestion === questionId;

      return (
        <div className="job-row" key={question}>
          <div style={{ width: "100%" }}>
            <button
              type="button"
              className="question-toggle"
              onClick={() =>
                setExpandedQuestion(isExpanded ? null : questionId)
              }
            >
              <span>
                <strong>Question {index + 1}:</strong> {question}
              </span>
              <span>{isExpanded ? "−" : "+"}</span>
            </button>

            {isExpanded && (
              <p className="question-answer">
                <strong>Answer:</strong>{" "}
                {interviewAnswers[activeInterviewCategory][index]}
              </p>
            )}
          </div>
        </div>
      );
    }
  )}
</div>
            </section>
          </>
        ) : (
          <>
            <header className="topbar">
              <div>
                <h1>
                  {activePage === "My Applications"
                    ? "My Applications"
                    : "Dashboard"}
                </h1>
                <p>Track your placement journey in one place.</p>
              </div>

              <button className="profile-button">Student</button>
            </header>

            {activePage === "Dashboard" && (
              <section className="welcome">
                <h2>Welcome to PlaceMate 👋</h2>
                <p>
                  Stay organized, track applications, and prepare for your
                  dream job.
                </p>
              </section>
            )}

            <section className="stats">
              <div className="stat-card">
                <p>Total Applications</p>
                <h2>{jobs.length}</h2>
              </div>
              <div className="stat-card">
                <p>Interviews</p>
                <h2>
                  {jobs.filter((job) => job.status === "Interview").length}
                </h2>
              </div>
              <div className="stat-card">
                <p>Offers</p>
                <h2>
                  {jobs.filter((job) => job.status === "Offer").length}
                </h2>
              </div>
              <div className="stat-card">
                <p>Rejected</p>
                <h2>
                  {jobs.filter((job) => job.status === "Rejected").length}
                </h2>
              </div>
            </section>

            {showForm && (
              <section className="applications">
                <h2>
                  {editingJob ? "Edit Job Application" : "Add Job Application"}
                </h2>

                <form onSubmit={handleSubmit}>
                  <input
                    type="text"
                    placeholder="Company Name"
                    value={formData.company}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        company: e.target.value,
                      })
                    }
                    required
                  />

                  <input
                    type="text"
                    placeholder="Job Role"
                    value={formData.role}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        role: e.target.value,
                      })
                    }
                    required
                  />

                  <input
                    type="text"
                    placeholder="Location"
                    value={formData.location}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        location: e.target.value,
                      })
                    }
                  />

                  <select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        status: e.target.value,
                      })
                    }
                  >
                    <option value="Applied">Applied</option>
                    <option value="Interview">Interview</option>
                    <option value="Offer">Offer</option>
                    <option value="Rejected">Rejected</option>
                  </select>

                  <button type="submit" className="primary-button">
                    {editingJob ? "Update Application" : "Save Application"}
                  </button>

                  <button type="button" onClick={resetForm}>
                    Cancel
                  </button>
                </form>
              </section>
            )}

            <section className="applications">
              <div className="section-heading">
                <div>
                  <h2>Recent Applications</h2>
                  <p>Your latest job application activity.</p>
                </div>

                <button className="primary-button" onClick={handleAddClick}>
                  + Add Application
                </button>
              </div>

              <div className="filter-controls">
                <input
                  type="text"
                  placeholder="Search company or role..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="All">All Statuses</option>
                  <option value="Applied">Applied</option>
                  <option value="Interview">Interview</option>
                  <option value="Offer">Offer</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              {jobs.length === 0 ? (
                <div className="empty-state">
                  <h3>No applications yet</h3>
                  <p>Your tracked job applications will appear here.</p>
                </div>
              ) : filteredJobs.length === 0 ? (
                <div className="empty-state">
                  <h3>No matching applications</h3>
                  <p>Try another search term or select a different status.</p>
                  <button
                    className="primary-button"
                    onClick={() => {
                      setSearchTerm("");
                      setStatusFilter("All");
                    }}
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                <div className="job-list">
                  {filteredJobs.map((job) => (
                    <div className="job-row" key={job._id}>
                      <div>
                        <h3>{job.role}</h3>
                        <p>{job.company}</p>
                        <p>{job.location || "Location not specified"}</p>
                      </div>

                      <div className="job-actions">
                        <span className="status">{job.status}</span>

                        <button
                          className="edit-button"
                          onClick={() => handleEditClick(job)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-button"
                          onClick={() => handleDelete(job)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default App;

