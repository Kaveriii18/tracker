import { useState } from "react";
import type { ChangeEvent } from "react";
import "./index.css";

type Drive = {
  id: number;
  company: string;
  role: string;
  package: string;
  eligibility: string;
  branch: string;
};

type Student = {
  id: number;
  name: string;
  branch: string;
  cgpa: number;
  status: string;
  company: string;
};

type Company = {
  id: number;
  name: string;
  package: string;
  role: string;
};

type Applicant = {
  id: number;
  driveId: number;
  studentName: string;
  email: string;
  branch: string;
  cgpa: number;
  status: string;
};

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [selectedRole, setSelectedRole] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [activePage, setActivePage] = useState("Dashboard");

  const [isEditing, setIsEditing] = useState(false);
  const [resumeName, setResumeName] = useState("");
  const [resumeFileName, setResumeFileName] = useState("");
  const [resumeUploaded, setResumeUploaded] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const [profile, setProfile] = useState({
    name: "",
    college: "",
    branch: "",
    cgpa: "",
    skills: "",
  });

  const [appliedDrives, setAppliedDrives] = useState<number[]>([]);

  const [students, setStudents] = useState<Student[]>([
    { id: 1, name: "Kaveri", branch: "CSE", cgpa: 8.79, status: "Placed", company: "Google" },
    { id: 2, name: "Rahul", branch: "CSE", cgpa: 8.2, status: "Not Placed", company: "" },
    { id: 3, name: "Priya", branch: "IT", cgpa: 9.1, status: "Placed", company: "Microsoft" },
    { id: 4, name: "Arjun", branch: "ECE", cgpa: 7.8, status: "Not Placed", company: "" },
    { id: 5, name: "Sneha", branch: "CSE", cgpa: 8.5, status: "Not Placed", company: "" },
  ]);

  const [companies, setCompanies] = useState<Company[]>([
    { id: 1, name: "Google", package: "12 LPA", role: "Software Engineer" },
    { id: 2, name: "Microsoft", package: "10 LPA", role: "Frontend Developer" },
    { id: 3, name: "Amazon", package: "9 LPA", role: "Graduate Engineer" },
    { id: 4, name: "Infosys", package: "6 LPA", role: "Systems Engineer" },
  ]);

  const [drives, setDrives] = useState<Drive[]>([
    { id: 1, company: "Google", role: "Software Engineer", package: "12 LPA", eligibility: "7.5 CGPA", branch: "CSE, IT" },
    { id: 2, company: "Microsoft", role: "Frontend Developer", package: "10 LPA", eligibility: "7.0 CGPA", branch: "CSE, IT, ECE" },
    { id: 3, company: "Amazon", role: "Graduate Engineer", package: "9 LPA", eligibility: "7.0 CGPA", branch: "CSE, IT" },
    { id: 4, company: "Infosys", role: "Systems Engineer", package: "6 LPA", eligibility: "6.0 CGPA", branch: "All eligible branches" },
  ]);

  const [applicants, setApplicants] = useState<Applicant[]>([]);

  const [newDrive, setNewDrive] = useState({
    company: "",
    role: "",
    package: "",
    eligibility: "",
    branch: "",
  });

  const [companyProfile, setCompanyProfile] = useState({
    name: "",
    industry: "",
    website: "",
    description: "",
  });

  const studentMenu = [
    "Dashboard",
    "Placement Drives",
    "My Profile",
    "Applications",
    "AI Resume Analysis",
  ];

  const tpoMenu = [
    "Dashboard",
    "Student Management",
    "Company Management",
    "Manage Drives",
    "Eligible Students",
    "Placement Statistics",
  ];

  const recruiterMenu = [
    "Dashboard",
    "Company Profile",
    "Post Job Openings",
    "View Applicants",
    "Shortlisted Students",
    "Interview Management",
  ];

  const isTPO = selectedRole === "Placement Officer";
  const isRecruiter = selectedRole === "Recruiter";
  const isStudent = selectedRole === "Student";

  const menuItems = isTPO
    ? tpoMenu
    : isRecruiter
      ? recruiterMenu
      : studentMenu;

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      alert("Please enter Email and Password");
      return;
    }

    setIsLoggedIn(true);
    setShowLogin(false);
    setActivePage("Dashboard");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setShowLogin(false);
    setSelectedRole("");
    setEmail("");
    setPassword("");
    setIsEditing(false);
  };

  // Student applies for a drive.
  const handleApply = (driveId: number) => {
    if (appliedDrives.includes(driveId)) {
      alert("You have already applied for this drive!");
      return;
    }

    const drive = drives.find((item) => item.id === driveId);

    if (!drive) return;

    const applicant: Applicant = {
      id: Date.now(),
      driveId,
      studentName: profile.name.trim() || email.split("@")[0],
      email,
      branch: profile.branch || "Not provided",
      cgpa: Number(profile.cgpa) || 0,
      status: "Applied",
    };

    setApplicants((previous) => [...previous, applicant]);
    setAppliedDrives((previous) => [...previous, driveId]);

    alert("Application submitted successfully!");
  };

  const updateApplicantStatus = (applicantId: number, newStatus: string) => {
    setApplicants((previous) =>
      previous.map((applicant) =>
        applicant.id === applicantId
          ? { ...applicant, status: newStatus }
          : applicant
      )
    );
  };

  const updateStudentStatus = (studentId: number, newStatus: string) => {
    setStudents((previous) =>
      previous.map((student) =>
        student.id === studentId
          ? {
              ...student,
              status: newStatus,
              company: newStatus === "Not Placed" ? "" : student.company,
            }
          : student
      )
    );
  };

  const updateStudentCompany = (studentId: number, companyName: string) => {
    setStudents((previous) =>
      previous.map((student) =>
        student.id === studentId
          ? { ...student, company: companyName }
          : student
      )
    );
  };

  const handleProfileChange = (
    field: keyof typeof profile,
    value: string
  ) => {
    setProfile((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleResumeUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    setUploadError("");
    setShowAnalysis(false);

    if (!file) {
      setResumeFileName("");
      setResumeUploaded(false);
      return;
    }

    const allowed = [".pdf", ".doc", ".docx"];
    const valid = allowed.some((ext) =>
      file.name.toLowerCase().endsWith(ext)
    );

    if (!valid) {
      setResumeFileName("");
      setResumeUploaded(false);
      setUploadError("Please select a PDF, DOC or DOCX file.");
      event.target.value = "";
      return;
    }

    setResumeFileName(file.name);
    setResumeUploaded(true);
  };

  const handleResumeAnalysis = () => {
    if (!resumeUploaded) {
      setUploadError("Please select your resume first.");
      return;
    }

    setShowAnalysis(true);
  };

  const addDrive = () => {
    const { company, role, package: salary, eligibility, branch } = newDrive;

    if (!company || !role || !salary || !eligibility || !branch) {
      alert("Please fill all drive details.");
      return;
    }

    const newCompanyName = company.trim();

    setDrives((previous) => [
      ...previous,
      {
        id: Date.now(),
        company: newCompanyName,
        role,
        package: salary,
        eligibility,
        branch,
      },
    ]);

    setCompanies((previous) => {
      if (previous.some((item) => item.name.toLowerCase() === newCompanyName.toLowerCase())) {
        return previous;
      }

      return [
        ...previous,
        {
          id: Date.now(),
          name: newCompanyName,
          package: salary,
          role,
        },
      ];
    });

    setNewDrive({
      company: "",
      role: "",
      package: "",
      eligibility: "",
      branch: "",
    });

    alert("Placement drive added successfully!");
  };

  // Recruiter posts a job. Students can see it in Placement Drives.
  const addRecruiterJob = () => {
    const { company, role, package: salary, eligibility, branch } = newDrive;

    if (!company.trim() || !role.trim() || !salary.trim() || !eligibility.trim() || !branch.trim()) {
      alert("Please fill all job details.");
      return;
    }

    const companyName = company.trim();

    setDrives((previous) => [
      ...previous,
      {
        id: Date.now(),
        company: companyName,
        role: role.trim(),
        package: salary.trim(),
        eligibility: eligibility.trim(),
        branch: branch.trim(),
      },
    ]);

    setCompanies((previous) => {
      if (previous.some((item) => item.name.toLowerCase() === companyName.toLowerCase())) {
        return previous;
      }

      return [
        ...previous,
        {
          id: Date.now(),
          name: companyName,
          package: salary.trim(),
          role: role.trim(),
        },
      ];
    });

    setNewDrive({
      company: "",
      role: "",
      package: "",
      eligibility: "",
      branch: "",
    });

    alert("Job posted successfully! Students can now view this job.");
  };

  const saveCompanyProfile = () => {
    if (!companyProfile.name.trim()) {
      alert("Please enter your company name.");
      return;
    }

    alert("Company profile saved successfully!");
  };

  const studentSkills = profile.skills
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);

  const eligibleStudents = students.filter((student) => student.cgpa >= 7);

  const placedCount = students.filter(
    (student) => student.status === "Placed"
  ).length;

  const notPlacedCount = students.length - placedCount;

  const placementRate =
    students.length > 0
      ? Math.round((placedCount / students.length) * 100)
      : 0;

  const shortlistedApplicants = applicants.filter(
    (applicant) =>
      applicant.status === "Shortlisted" ||
      applicant.status === "Interview Scheduled" ||
      applicant.status === "Selected"
  );

  const recruiterJobs = drives.filter(
    (drive) =>
      drive.company.toLowerCase() ===
      (companyProfile.name.trim() || email.split("@")[1]?.split(".")[0] || "").toLowerCase()
  );

  return (
    <div className="app">
      {!isLoggedIn ? (
        <>
          <nav className="navbar">
            <h2>PlaceMate</h2>
            <div>
              <button className="login-btn" onClick={() => setShowLogin(true)}>
                Login
              </button>
              <button className="primary-btn" onClick={() => setShowLogin(true)}>
                Get Started
              </button>
            </div>
          </nav>

          <section className="hero">
            <p className="tag">AI Powered Placement Platform</p>
            <h1>
              Your Career.<br />
              Your Future.<br />
              <span>One Place.</span>
            </h1>
            <p className="description">
              Manage placements, discover opportunities,
              and prepare for your dream job with PlaceMate.
            </p>
            <button className="primary-btn big" onClick={() => setShowLogin(true)}>
              Explore PlaceMate →
            </button>
          </section>
        </>
      ) : (
        <div className="dashboard-layout">
          <aside className="sidebar">
            <h2>PlaceMate</h2>
            <p className="sidebar-label">
              {isTPO
                ? "PLACEMENT OFFICER MENU"
                : isRecruiter
                  ? "RECRUITER MENU"
                  : "STUDENT MENU"}
            </p>

            {menuItems.map((item) => (
              <button
                key={item}
                className={activePage === item ? "menu-item active" : "menu-item"}
                onClick={() => setActivePage(item)}
              >
                {item}
              </button>
            ))}

            <button className="menu-item logout" onClick={handleLogout}>
              Logout
            </button>
          </aside>

          <main className="dashboard-main">
            <div className="dashboard-header">
              <div>
                <h1>{activePage}</h1>
                <p>
                  Welcome, {email}!
                  {isTPO ? " Placement Officer" : isRecruiter ? " Recruiter" : " Student"}
                </p>
              </div>
              <div className="profile-circle">
                {isTPO ? "T" : isRecruiter ? "R" : "S"}
              </div>
            </div>

            {/* STUDENT DASHBOARD */}
            {isStudent && activePage === "Dashboard" && (
              <>
                <h2 className="section-title">Overview</h2>
                <div className="stats-grid">
                  <div className="stat-card">
                    <h3>{drives.length}</h3>
                    <p>Available Drives</p>
                  </div>
                  <div className="stat-card">
                    <h3>{appliedDrives.length}</h3>
                    <p>Applications</p>
                  </div>
                  <div className="stat-card">
                    <h3>{applicants.filter((a) => a.email === email && a.status === "Shortlisted").length}</h3>
                    <p>Shortlisted</p>
                  </div>
                  <div className="stat-card">
                    <h3>85%</h3>
                    <p>Profile Completion</p>
                  </div>
                </div>
                <div className="welcome-card">
                  <h2>Your Placement Journey Starts Here!</h2>
                  <p>
                    Explore opportunities, track applications and prepare
                    for your dream job with PlaceMate.
                  </p>
                  <button className="primary-btn" onClick={() => setActivePage("Placement Drives")}>
                    Explore Drives
                  </button>
                </div>
              </>
            )}

            {isStudent && activePage === "Placement Drives" && (
              <div className="drives-section">
                <h2>Available Placement Drives</h2>
                <p className="drives-subtitle">
                  Explore opportunities and apply for your dream job.
                </p>
                <div className="drives-grid">
                  {drives.map((drive) => (
                    <div className="drive-card" key={drive.id}>
                      <h2>{drive.company}</h2>
                      <p className="job-role">{drive.role}</p>
                      <p>Package: {drive.package}</p>
                      <p>Eligibility: {drive.eligibility}</p>
                      <p>Branch: {drive.branch}</p>
                      <button
                        className="primary-btn"
                        onClick={() => handleApply(drive.id)}
                        disabled={appliedDrives.includes(drive.id)}
                      >
                        {appliedDrives.includes(drive.id) ? "Applied" : "Apply Now"}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {isStudent && activePage === "My Profile" && (
              <div className="content-card profile-card">
                <div className="profile-heading">
                  <div>
                    <h2>Student Profile</h2>
                    <p>Manage your personal and academic information.</p>
                  </div>
                  <button className="primary-btn" onClick={() => setIsEditing(!isEditing)}>
                    {isEditing ? "Cancel" : "Edit Profile"}
                  </button>
                </div>

                <div className="profile-form">
                  <div className="profile-field">
                    <label>Full Name</label>
                    <input value={profile.name} placeholder="Enter your full name"
                      disabled={!isEditing}
                      onChange={(e) => handleProfileChange("name", e.target.value)} />
                  </div>
                  <div className="profile-field">
                    <label>Email Address</label>
                    <input value={email} type="email" disabled />
                  </div>
                  <div className="profile-field">
                    <label>College Name</label>
                    <input value={profile.college} placeholder="Enter your college name"
                      disabled={!isEditing}
                      onChange={(e) => handleProfileChange("college", e.target.value)} />
                  </div>
                  <div className="profile-field">
                    <label>Branch</label>
                    <input value={profile.branch} placeholder="Example: CSE"
                      disabled={!isEditing}
                      onChange={(e) => handleProfileChange("branch", e.target.value)} />
                  </div>
                  <div className="profile-field">
                    <label>CGPA</label>
                    <input type="number" min="0" max="10" step="0.01"
                      value={profile.cgpa} placeholder="Enter your CGPA"
                      disabled={!isEditing}
                      onChange={(e) => handleProfileChange("cgpa", e.target.value)} />
                  </div>
                  <div className="profile-field">
                    <label>Technical Skills</label>
                    <textarea value={profile.skills}
                      placeholder="Java, HTML, CSS, JavaScript"
                      disabled={!isEditing}
                      onChange={(e) => handleProfileChange("skills", e.target.value)} />
                  </div>
                  <div className="profile-field full-width">
                    <label>Upload Resume</label>
                    <input type="file" accept=".pdf,.doc,.docx" disabled={!isEditing}
                      onChange={(e) => setResumeName(e.target.files?.[0]?.name || "")} />
                    {resumeName && <p>Selected Resume: {resumeName}</p>}
                  </div>
                </div>

                {isEditing && (
                  <button className="primary-btn save-btn" onClick={() => {
                    if (profile.cgpa && (Number(profile.cgpa) < 0 || Number(profile.cgpa) > 10)) {
                      alert("CGPA must be between 0 and 10");
                      return;
                    }
                    setIsEditing(false);
                    alert("Profile updated successfully!");
                  }}>
                    Save Changes
                  </button>
                )}
              </div>
            )}

            {isStudent && activePage === "Applications" && (
              <div className="content-card">
                <h2>My Applications</h2>
                {appliedDrives.length === 0 ? (
                  <p>You have not applied for any placement drives yet.</p>
                ) : (
                  appliedDrives.map((id) => {
                    const drive = drives.find((item) => item.id === id);
                    const application = applicants.find(
                      (item) => item.driveId === id && item.email === email
                    );

                    return (
                      <div className="application-row" key={id}>
                        <div>
                          <h3>{drive?.company}</h3>
                          <p>{drive?.role}</p>
                        </div>
                        <span className="status">
                          {application?.status || "Applied"}
                        </span>
                      </div>
                    );
                  })
                )}
              </div>
            )}

            {isStudent && activePage === "AI Resume Analysis" && (
              <div className="content-card resume-analysis">
                <h2>AI Resume Analysis</h2>
                <p>Upload your resume to view a demo placement-readiness report.</p>
                <div className="resume-upload-area">
                  <h3>Upload Your Resume</h3>
                  <p>Supported formats: PDF, DOC, DOCX</p>
                  <input type="file" accept=".pdf,.doc,.docx" onChange={handleResumeUpload} />
                  {uploadError && <p className="upload-error">{uploadError}</p>}
                  {resumeUploaded && (
                    <div className="upload-success">
                      <p>✓ Resume selected successfully!</p>
                      <p><strong>File:</strong> {resumeFileName}</p>
                    </div>
                  )}
                  <button className="primary-btn analyze-btn"
                    onClick={handleResumeAnalysis} disabled={!resumeUploaded}>
                    Analyze Resume
                  </button>
                </div>

                {showAnalysis && (
                  <div className="analysis-results">
                    <h2>Resume Analysis Report</h2>
                    <p className="demo-note">
                      Demo report only. The uploaded file is not actually read by an AI model yet.
                    </p>
                    <div className="readiness-card">
                      <h3>Placement Readiness Score</h3>
                      <div className="readiness-score">70%</div>
                      <p>Sample demonstration score</p>
                    </div>
                    <div className="analysis-grid">
                      <div className="analysis-box">
                        <h3>Your Listed Skills</h3>
                        {studentSkills.length ? studentSkills.map((skill) => (
                          <span className="skill-tag" key={skill}>{skill}</span>
                        )) : <p>Add your skills in My Profile.</p>}
                      </div>
                      <div className="analysis-box">
                        <h3>Suggested Skills to Learn</h3>
                        {["React", "SQL", "Git"].map((skill) => (
                          <span className="skill-tag suggested" key={skill}>{skill}</span>
                        ))}
                      </div>
                    </div>
                    <div className="analysis-box strengths-box">
                      <h3>Recommended Next Steps</h3>
                      <ul>
                        <li>Improve Java programming skills.</li>
                        <li>Build practical React projects.</li>
                        <li>Practice SQL and database concepts.</li>
                        <li>Prepare for technical interviews.</li>
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TPO DASHBOARD */}
            {isTPO && activePage === "Dashboard" && (
              <>
                <h2 className="section-title">Placement Overview</h2>
                <div className="stats-grid">
                  <div className="stat-card"><h3>{students.length}</h3><p>Total Students</p></div>
                  <div className="stat-card"><h3>{companies.length}</h3><p>Companies</p></div>
                  <div className="stat-card"><h3>{drives.length}</h3><p>Placement Drives</p></div>
                  <div className="stat-card"><h3>{placedCount}</h3><p>Placed Students</p></div>
                </div>
                <div className="welcome-card">
                  <h2>Welcome to Placement Officer Portal!</h2>
                  <p>Manage student information, companies, placement drives and eligibility.</p>
                  <button className="primary-btn" onClick={() => setActivePage("Student Management")}>
                    View Students
                  </button>
                </div>
              </>
            )}

            {isTPO && activePage === "Student Management" && (
              <div className="content-card tpo-content">
                <h2>Student Management</h2>
                <p>View student details and update their placement status.</p>
                <div className="table-wrapper">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Student ID</th><th>Name</th><th>Branch</th>
                        <th>CGPA</th><th>Placement Status</th><th>Company Name</th>
                      </tr>
                    </thead>
                    <tbody>
                      {students.map((student) => (
                        <tr key={student.id}>
                          <td>{student.id}</td>
                          <td>{student.name}</td>
                          <td>{student.branch}</td>
                          <td>{student.cgpa}</td>
                          <td>
                            <select value={student.status}
                              onChange={(e) => updateStudentStatus(student.id, e.target.value)}>
                              <option value="Placed">Placed</option>
                              <option value="Not Placed">Not Placed</option>
                            </select>
                          </td>
                          <td>
                            {student.status === "Placed" ? (
                              <input type="text" placeholder="Enter company"
                                value={student.company}
                                onChange={(e) => updateStudentCompany(student.id, e.target.value)} />
                            ) : "Not applicable"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="demo-note">Changes are reflected in this demo while the app remains open.</p>
              </div>
            )}

            {isTPO && activePage === "Company Management" && (
              <div className="content-card tpo-content">
                <h2>Company Management</h2>
                <p>Companies participating in campus recruitment.</p>
                <div className="company-grid">
                  {companies.map((company) => (
                    <div className="drive-card" key={company.id}>
                      <h2>{company.name}</h2>
                      <p>Job Role: {company.role}</p>
                      <p>Package: {company.package}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {isTPO && activePage === "Manage Drives" && (
              <div className="content-card tpo-content">
                <h2>Manage Placement Drives</h2>
                <p>Add a new company placement opportunity.</p>
                <div className="drive-form">
                  <input placeholder="Company Name" value={newDrive.company}
                    onChange={(e) => setNewDrive({ ...newDrive, company: e.target.value })} />
                  <input placeholder="Job Role" value={newDrive.role}
                    onChange={(e) => setNewDrive({ ...newDrive, role: e.target.value })} />
                  <input placeholder="Package (Example: 8 LPA)" value={newDrive.package}
                    onChange={(e) => setNewDrive({ ...newDrive, package: e.target.value })} />
                  <input placeholder="Minimum CGPA (Example: 7.0)" value={newDrive.eligibility}
                    onChange={(e) => setNewDrive({ ...newDrive, eligibility: e.target.value })} />
                  <input placeholder="Eligible Branches" value={newDrive.branch}
                    onChange={(e) => setNewDrive({ ...newDrive, branch: e.target.value })} />
                  <button className="primary-btn" onClick={addDrive}>Add Placement Drive</button>
                </div>
                <h3 className="drive-list-title">Existing Placement Drives</h3>
                <div className="table-wrapper">
                  <table className="data-table">
                    <thead>
                      <tr><th>Company</th><th>Role</th><th>Package</th><th>Eligibility</th><th>Branch</th></tr>
                    </thead>
                    <tbody>
                      {drives.map((drive) => (
                        <tr key={drive.id}>
                          <td>{drive.company}</td><td>{drive.role}</td><td>{drive.package}</td>
                          <td>{drive.eligibility}</td><td>{drive.branch}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {isTPO && activePage === "Eligible Students" && (
              <div className="content-card tpo-content">
                <h2>Eligible Students</h2>
                <p>Demo eligibility rule: CGPA of 7.0 or above.</p>
                <div className="table-wrapper">
                  <table className="data-table">
                    <thead><tr><th>Name</th><th>Branch</th><th>CGPA</th><th>Eligibility</th></tr></thead>
                    <tbody>
                      {eligibleStudents.map((student) => (
                        <tr key={student.id}>
                          <td>{student.name}</td><td>{student.branch}</td>
                          <td>{student.cgpa}</td><td><span className="status">Eligible</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {isTPO && activePage === "Placement Statistics" && (
              <div className="content-card tpo-content">
                <h2>Placement Statistics</h2>
                <p>Sample placement data for demonstration.</p>
                <div className="stats-grid statistics-grid">
                  <div className="stat-card"><h3>{students.length}</h3><p>Total Students</p></div>
                  <div className="stat-card"><h3>{placedCount}</h3><p>Placed Students</p></div>
                  <div className="stat-card"><h3>{notPlacedCount}</h3><p>Not Yet Placed</p></div>
                  <div className="stat-card"><h3>{placementRate}%</h3><p>Placement Rate</p></div>
                </div>
                <div className="welcome-card">
                  <h3>Placement Summary</h3>
                  <p>{placedCount} out of {students.length} sample students are marked as placed in this demo.</p>
                </div>
              </div>
            )}

            {/* RECRUITER DASHBOARD */}
            {isRecruiter && activePage === "Dashboard" && (
              <>
                <h2 className="section-title">Recruiter Overview</h2>
                <div className="stats-grid">
                  <div className="stat-card"><h3>{drives.length}</h3><p>Total Job Openings</p></div>
                  <div className="stat-card"><h3>{applicants.length}</h3><p>Total Applicants</p></div>
                  <div className="stat-card"><h3>{shortlistedApplicants.length}</h3><p>Shortlisted</p></div>
                  <div className="stat-card">
                    <h3>{applicants.filter((a) => a.status === "Interview Scheduled").length}</h3>
                    <p>Interviews Scheduled</p>
                  </div>
                </div>
                <div className="welcome-card">
                  <h2>Welcome to Recruiter Portal!</h2>
                  <p>Post job opportunities, view student applications and manage recruitment.</p>
                  <button className="primary-btn" onClick={() => setActivePage("Post Job Openings")}>
                    Post a Job
                  </button>
                </div>
              </>
            )}

            {isRecruiter && activePage === "Company Profile" && (
              <div className="content-card tpo-content">
                <h2>Company Profile</h2>
                <p>Enter and manage your company information.</p>
                <div className="drive-form">
                  <input placeholder="Company Name" value={companyProfile.name}
                    onChange={(e) => setCompanyProfile({ ...companyProfile, name: e.target.value })} />
                  <input placeholder="Industry" value={companyProfile.industry}
                    onChange={(e) => setCompanyProfile({ ...companyProfile, industry: e.target.value })} />
                  <input placeholder="Company Website" value={companyProfile.website}
                    onChange={(e) => setCompanyProfile({ ...companyProfile, website: e.target.value })} />
                  <input placeholder="Company Description" value={companyProfile.description}
                    onChange={(e) => setCompanyProfile({ ...companyProfile, description: e.target.value })} />
                  <button className="primary-btn" onClick={saveCompanyProfile}>Save Company Profile</button>
                </div>
                <p className="demo-note">Demo profile data is stored in frontend state only.</p>
              </div>
            )}

            {isRecruiter && activePage === "Post Job Openings" && (
              <div className="content-card tpo-content">
                <h2>Post Job Openings</h2>
                <p>Add a new job opportunity for students.</p>
                <div className="drive-form">
                  <input placeholder="Company Name" value={newDrive.company}
                    onChange={(e) => setNewDrive({ ...newDrive, company: e.target.value })} />
                  <input placeholder="Job Role" value={newDrive.role}
                    onChange={(e) => setNewDrive({ ...newDrive, role: e.target.value })} />
                  <input placeholder="Package (Example: 8 LPA)" value={newDrive.package}
                    onChange={(e) => setNewDrive({ ...newDrive, package: e.target.value })} />
                  <input placeholder="Minimum CGPA (Example: 7.0)" value={newDrive.eligibility}
                    onChange={(e) => setNewDrive({ ...newDrive, eligibility: e.target.value })} />
                  <input placeholder="Eligible Branches (Example: CSE, IT)" value={newDrive.branch}
                    onChange={(e) => setNewDrive({ ...newDrive, branch: e.target.value })} />
                  <button className="primary-btn" onClick={addRecruiterJob}>Publish Job Opening</button>
                </div>
                <h3 className="drive-list-title">All Available Job Openings</h3>
                <div className="table-wrapper">
                  <table className="data-table">
                    <thead>
                      <tr><th>Company</th><th>Role</th><th>Package</th><th>Eligibility</th><th>Branch</th></tr>
                    </thead>
                    <tbody>
                      {drives.map((drive) => (
                        <tr key={drive.id}>
                          <td>{drive.company}</td><td>{drive.role}</td><td>{drive.package}</td>
                          <td>{drive.eligibility}</td><td>{drive.branch}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {isRecruiter && activePage === "View Applicants" && (
              <div className="content-card tpo-content">
                <h2>View Applicants</h2>
                <p>Students who applied for available job openings.</p>
                {applicants.length === 0 ? (
                  <p>No applications yet. Students need to apply for a job first.</p>
                ) : (
                  <div className="table-wrapper">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Student Name</th><th>Email</th><th>Applied Job</th>
                          <th>Branch</th><th>CGPA</th><th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {applicants.map((applicant) => {
                          const drive = drives.find((d) => d.id === applicant.driveId);
                          return (
                            <tr key={applicant.id}>
                              <td>{applicant.studentName}</td>
                              <td>{applicant.email}</td>
                              <td>{drive?.role || "Job"}</td>
                              <td>{applicant.branch}</td>
                              <td>{applicant.cgpa || "Not provided"}</td>
                              <td>{applicant.status}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {isRecruiter && activePage === "Shortlisted Students" && (
              <div className="content-card tpo-content">
                <h2>Shortlisted Students</h2>
                <p>Students selected for the next recruitment stage.</p>
                {shortlistedApplicants.length === 0 ? (
                  <p>No students have been shortlisted yet.</p>
                ) : (
                  <div className="table-wrapper">
                    <table className="data-table">
                      <thead>
                        <tr><th>Name</th><th>Email</th><th>Branch</th><th>Job Role</th><th>Status</th></tr>
                      </thead>
                      <tbody>
                        {shortlistedApplicants.map((applicant) => {
                          const drive = drives.find((d) => d.id === applicant.driveId);
                          return (
                            <tr key={applicant.id}>
                              <td>{applicant.studentName}</td>
                              <td>{applicant.email}</td>
                              <td>{applicant.branch}</td>
                              <td>{drive?.role}</td>
                              <td>{applicant.status}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {isRecruiter && activePage === "Interview Management" && (
              <div className="content-card tpo-content">
                <h2>Interview Management</h2>
                <p>Update applicant recruitment status.</p>
                {applicants.length === 0 ? (
                  <p>No applicants available. Wait for students to apply.</p>
                ) : (
                  <div className="table-wrapper">
                    <table className="data-table">
                      <thead>
                        <tr><th>Student</th><th>Job Role</th><th>Email</th><th>Update Status</th></tr>
                      </thead>
                      <tbody>
                        {applicants.map((applicant) => {
                          const drive = drives.find((d) => d.id === applicant.driveId);
                          return (
                            <tr key={applicant.id}>
                              <td>{applicant.studentName}</td>
                              <td>{drive?.role}</td>
                              <td>{applicant.email}</td>
                              <td>
                                <select value={applicant.status}
                                  onChange={(e) => updateApplicantStatus(applicant.id, e.target.value)}>
                                  <option value="Applied">Applied</option>
                                  <option value="Shortlisted">Shortlisted</option>
                                  <option value="Interview Scheduled">Interview Scheduled</option>
                                  <option value="Selected">Selected</option>
                                  <option value="Rejected">Rejected</option>
                                </select>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </main>
        </div>
      )}

      {showLogin && !isLoggedIn && (
        <div className="modal">
          <div className="modal-content">
            {selectedRole === "" ? (
              <>
                <h2>Welcome to PlaceMate</h2>
                <p>Select your role to continue</p>
                <button onClick={() => setSelectedRole("Student")}>Student</button>
                <button onClick={() => setSelectedRole("Placement Officer")}>Placement Officer</button>
                <button onClick={() => setSelectedRole("Recruiter")}>Recruiter</button>
              </>
            ) : (
              <>
                <h2>{selectedRole} Login</h2>
                <p>Please enter your login details</p>
                <input type="email" placeholder="Enter Email" value={email}
                  onChange={(e) => setEmail(e.target.value)} />
                <input type="password" placeholder="Enter Password" value={password}
                  onChange={(e) => setPassword(e.target.value)} />
                <button className="primary-btn" onClick={handleLogin}>Login</button>
                <button onClick={() => setSelectedRole("")}>Back</button>
              </>
            )}
            <button onClick={() => {
              setShowLogin(false);
              setSelectedRole("");
              setEmail("");
              setPassword("");
            }}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
   
import * as pdfjsLib from "pdfjs-dist";
import mammoth from "mammoth/mammoth.browser";

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

export async function extractResumeText(file: File): Promise<string> {
  const extension = file.name.split(".").pop()?.toLowerCase();

  if (extension === "pdf") {
    const buffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;

    let extractedText = "";

    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
      const page = await pdf.getPage(pageNumber);
      const content = await page.getTextContent();

      extractedText +=
        content.items
          .map((item) => ("str" in item ? item.str : ""))
          .join(" ") + "\n";
    }

    return extractedText;
  }

  if (extension === "docx") {
    const buffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer: buffer });
    return result.value;
  }

  throw new Error("Please upload a PDF or DOCX resume.");
}