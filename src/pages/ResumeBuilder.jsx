import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router"; // 
import { API } from "./api";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";

const C = {
  teal: "#007575",
  tealHover: "#005a5a",
  bg: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  card: "#fff",
  light: "#f8f9fa",
  danger: "#ef4444",
  dangerHover: "#dc2626",
  success: "#10b981",
  successHover: "#059669",
  secondary: "#6366f1",
  logout: "#64748b",
};

const S = {
  page: { minHeight: "100vh", padding: "32px 16px" },
  container: { maxWidth: 960, margin: "0 auto" },
  header: {
    background: C.card,
    padding: 24,
    borderRadius: 16,
    boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
    marginBottom: 24,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 16,
  },
  title: {
    color: C.teal,
    fontSize: 28,
    fontWeight: 700,
    letterSpacing: "-0.5px",
    margin: 0,
  },
  card: {
    background: C.card,
    padding: 32,
    borderRadius: 16,
    boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
    marginBottom: 24,
  },
  sectionTitle: {
    color: C.teal,
    borderBottom: `3px solid ${C.teal}`,
    paddingBottom: 12,
    marginBottom: 24,
    marginTop: 32,
    fontSize: 22,
    fontWeight: 700,
  },
  label: {
    display: "block",
    marginBottom: 8,
    marginTop: 16,
    fontWeight: 600,
    color: "#333",
    fontSize: 14,
  },
  input: {
    width: "100%",
    padding: "14px 16px",
    border: "2px solid #e0e0e0",
    borderRadius: 10,
    fontSize: 15,
    outline: "none",
    background: "#fafafa",
    transition: "all 0.2s ease",
    boxSizing: "border-box",
  },
  inputFocus: {
    border: `2px solid ${C.teal}`,
    background: "#fff",
  },
  textarea: {
    width: "100%",
    padding: "14px 16px",
    border: "2px solid #e0e0e0",
    borderRadius: 10,
    fontSize: 15,
    outline: "none",
    background: "#fafafa",
    transition: "all 0.2s ease",
    resize: "vertical",
    minHeight: 100,
    boxSizing: "border-box",
    fontFamily: "inherit",
  },
  listItem: {
    background: C.light,
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
    border: "2px solid #e5e7eb",
  },
  btn: {
    background: C.teal,
    color: "#fff",
    padding: "12px 24px",
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
    fontSize: 15,
    fontWeight: 600,
    transition: "all 0.2s ease",
    boxShadow: "0 4px 12px rgba(0,117,117,0.2)",
  },
  btnHover: {
    background: C.tealHover,
    transform: "translateY(-2px)",
    boxShadow: "0 6px 16px rgba(0,117,117,0.3)",
  },
  btnSuccess: {
    background: C.success,
    color: "#fff",
    border: "none",
    borderRadius: 10,
    padding: "10px 20px",
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 600,
    transition: "all 0.2s ease",
    boxShadow: "0 4px 12px rgba(16,185,129,0.2)",
  },
  btnSuccessHover: {
    background: C.successHover,
    transform: "translateY(-2px)",
    boxShadow: "0 6px 16px rgba(16,185,129,0.3)",
  },
  btnDanger: {
    background: C.danger,
    color: "#fff",
    border: "none",
    borderRadius: 8,
    padding: "8px 16px",
    cursor: "pointer",
    fontSize: 13,
    fontWeight: 600,
    marginTop: 12,
    transition: "all 0.2s ease",
  },
  btnDangerHover: {
    background: C.dangerHover,
    transform: "translateY(-1px)",
  },
  btnSecondary: {
    background: C.secondary,
    boxShadow: "0 4px 12px rgba(99,102,241,0.2)",
  },
  btnLogout: {
    background: C.logout,
    boxShadow: "0 4px 12px rgba(100,116,139,0.2)",
  },
  row2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 },
  controls: { display: "flex", gap: 12, flexWrap: "wrap" },
  previewHeader: {
    display: "flex",
    gap: 20,
    alignItems: "flex-start",
    marginBottom: 24,
  },
  previewName: {
    fontSize: 32,
    fontWeight: 700,
    margin: 0,
    color: "#1f2937",
  },
  previewTitle: {
    color: "#6b7280",
    fontSize: 18,
    marginTop: 4,
  },
  previewContact: {
    marginTop: 8,
    fontSize: 14,
    color: "#4b5563",
  },
  previewSection: { marginBottom: 24 },
  previewSectionTitle: {
    color: C.teal,
    fontSize: 20,
    fontWeight: 700,
    borderBottom: `2px solid ${C.teal}`,
    paddingBottom: 8,
    marginBottom: 16,
  },
  previewItem: { marginBottom: 16, lineHeight: 1.6 },
};

export default function ResumeBuilder() {
  const [full_name, setFullName] = useState("");
  const [contact, setContact] = useState("");
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [photoData, setPhotoData] = useState(""); // base64 data URL
  const [skillsSoft, setSkillsSoft] = useState("");
  const [skillsTech, setSkillsTech] = useState("");

  const [education, setEducation] = useState([
    { institute: "", degree: "", year: "", grade: "" },
  ]);
  const [experience, setExperience] = useState([
    { company: "", duration: "", responsibilities: "" },
  ]);
  const [projects, setProjects] = useState([{ title: "", description: "" }]);

  const [busy, setBusy] = useState(false);
  const [hoverStates, setHoverStates] = useState({});
  const navigate = useNavigate();
  const printRef = useRef(null);


  useEffect(() => {
    API.get("/api/resume")
      .then(({ data }) => {
        if (!data || !data.id) return;
        setFullName(data.full_name || "");
        setTitle(data.title || "");
        setSummary(data.summary || "");
        setEducation(
          data.education || [{ institute: "", degree: "", year: "", grade: "" }]
        );
        setExperience(
          data.experience || [
            { company: "", duration: "", responsibilities: "" },
          ]
        );
        setSkillsSoft(
          (data.skills || [])
            .filter((s) => s.startsWith("soft:"))
            .map((s) => s.replace("soft:", ""))
            .join(", ")
        );
        setSkillsTech(
          (data.skills || [])
            .filter((s) => s.startsWith("tech:"))
            .map((s) => s.replace("tech:", ""))
            .join(", ")
        );
        setPhotoData(data.photo_data || ""); 
      })
      .catch(() => {});
  }, []);

  // Image picker → base64 (with simple guards)
  const onPhoto = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;

    if (!/^image\/(png|jpe?g|webp)$/.test(f.type)) {
      alert("Please select a PNG/JPG/WEBP image.");
      return;
    }
    if (f.size > 1024 * 1024 * 2) {
      alert("Image must be under 2MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => setPhotoData(reader.result.toString());
    reader.readAsDataURL(f);
  };

  const addEdu = () =>
    setEducation([
      ...education,
      { institute: "", degree: "", year: "", grade: "" },
    ]);
  const rmEdu = (i) => setEducation(education.filter((_, idx) => idx !== i));

  const addExp = () =>
    setExperience([
      ...experience,
      { company: "", duration: "", responsibilities: "" },
    ]);
  const rmExp = (i) => setExperience(experience.filter((_, idx) => idx !== i));

  const addProj = () =>
    setProjects([...projects, { title: "", description: "" }]);
  const rmProj = (i) => setProjects(projects.filter((_, idx) => idx !== i));


  const save = async () => {
    setBusy(true);
    try {
      const skills = [
        ...skillsSoft
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
          .map((s) => `soft:${s}`),
        ...skillsTech
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
          .map((s) => `tech:${s}`),
      ];

      await API.post("/api/resume", {
        full_name,
        title,
        summary,
        education,
        experience,
        skills,
        photo_data: photoData, 
      });

      alert("Saved!");
    } catch {
      alert("Save failed");
    } finally {
      setBusy(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  };

  const downloadPDF = async () => {
    const node = printRef.current;
    if (!node) return;
    const canvas = await html2canvas(node, {
      scale: 2,
      backgroundColor: "#ffffff",
    });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "pt", "a4");
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = pageWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let y = 0;
    pdf.addImage(imgData, "PNG", 0, y, imgWidth, imgHeight);

    let remaining = imgHeight - pageHeight;
    while (remaining > 0) {
      y = y - pageHeight;
      pdf.addPage();
      pdf.addImage(imgData, "PNG", 0, y, imgWidth, imgHeight);
      remaining -= pageHeight;
    }

    pdf.save("resume.pdf");
  };

  const setHover = (key, val) => setHoverStates({ ...hoverStates, [key]: val });
  const getButtonStyle = (key, baseStyle, hoverStyle) => ({
    ...baseStyle,
    ...(hoverStates[key] ? hoverStyle : {}),
  });

  return (
    <div style={S.page}>
      <div style={S.container}>
        <div style={S.header}>
          <h1 style={S.title}>BuildMate</h1>
          <div style={S.controls}>
            <button
              style={getButtonStyle("save", S.btn, S.btnHover)}
              onMouseEnter={() => setHover("save", true)}
              onMouseLeave={() => setHover("save", false)}
              onClick={save}
              disabled={busy}
            >
              {busy ? "Saving..." : "Save"}
            </button>
            <button
              style={getButtonStyle("pdf", { ...S.btn, ...S.btnSecondary }, S.btnHover)}
              onMouseEnter={() => setHover("pdf", true)}
              onMouseLeave={() => setHover("pdf", false)}
              onClick={downloadPDF}
            >
              Download PDF
            </button>
            <button
              style={getButtonStyle("logout", { ...S.btn, ...S.btnLogout }, S.btnHover)}
              onMouseEnter={() => setHover("logout", true)}
              onMouseLeave={() => setHover("logout", false)}
              onClick={logout}
            >
              Logout
            </button>
          </div>
        </div>

        <div style={S.card}>
          <h2 style={S.sectionTitle}>Personal Information</h2>
          <div>
            <div style={S.label}>Full Name</div>
            <input
              style={S.input}
              value={full_name}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your Name"
            />
          </div>

            <div>
         <div style={S.label}>Title</div>
           <input
            style={S.input}
           value={title}
          onChange={(e) => setTitle(e.target.value)}
           placeholder="e.g., Frontend Developer | UI/UX"
         />
        </div>

          <div>
            <div style={S.label}>Contact Information (local-only)</div>
            <input
              style={S.input}
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="Email, Phone, Location"
            />
          </div>

          <div>
            <div style={S.label}>Upload Photo (JPG/PNG/WEBP)</div>
            <input type="file" accept="image/*" onChange={onPhoto} />
          </div>

          <div>
            <div style={S.label}>Short Bio</div>
            <textarea
              style={S.textarea}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Write an intro..."
            />
          </div>

          <h2 style={S.sectionTitle}>Skills</h2>
          <div style={S.row2}>
            <div>
              <div style={S.label}>Soft Skills</div>
              <textarea
                style={S.textarea}
                value={skillsSoft}
                onChange={(e) => setSkillsSoft(e.target.value)}
                placeholder="Communication, Leadership, Teamwork (comma-separated)"
              />
            </div>
            <div>
              <div style={S.label}>Technical Skills</div>
              <textarea
                style={S.textarea}
                value={skillsTech}
                onChange={(e) => setSkillsTech(e.target.value)}
                placeholder="HTML, CSS, JavaScript (comma-separated)"
              />
            </div>
          </div>

          <h2 style={S.sectionTitle}>Academic Background</h2>
          <div>
            {education.map((ed, i) => (
              <div key={i} style={S.listItem}>
                <div style={S.label}>Institute Name</div>
                <input
                  style={S.input}
                  value={ed.institute}
                  onChange={(e) => {
                    const v = [...education];
                    v[i].institute = e.target.value;
                    setEducation(v);
                  }}
                  placeholder="University/School Name"
                />

                <div style={S.label}>Degree</div>
                <input
                  style={S.input}
                  value={ed.degree}
                  onChange={(e) => {
                    const v = [...education];
                    v[i].degree = e.target.value;
                    setEducation(v);
                  }}
                  placeholder="Bachelor of Science"
                />

                <div style={S.label}>Year</div>
                <input
                  style={S.input}
                  value={ed.year}
                  onChange={(e) => {
                    const v = [...education];
                    v[i].year = e.target.value;
                    setEducation(v);
                  }}
                  placeholder="2020-2024"
                />

                <div style={S.label}>Grade/CGPA</div>
                <input
                  style={S.input}
                  value={ed.grade}
                  onChange={(e) => {
                    const v = [...education];
                    v[i].grade = e.target.value;
                    setEducation(v);
                  }}
                  placeholder="3.8/4.0"
                />

                {education.length > 1 && (
                  <button
                    style={getButtonStyle(`rmEdu${i}`, S.btnDanger, S.btnDangerHover)}
                    onMouseEnter={() => setHover(`rmEdu${i}`, true)}
                    onMouseLeave={() => setHover(`rmEdu${i}`, false)}
                    onClick={() => rmEdu(i)}
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            <button
              style={getButtonStyle("addEdu", S.btnSuccess, S.btnSuccessHover)}
              onMouseEnter={() => setHover("addEdu", true)}
              onMouseLeave={() => setHover("addEdu", false)}
              onClick={addEdu}
            >
              Add Education
            </button>
          </div>

          <h2 style={S.sectionTitle}>Work Experience</h2>
          <div>
            {experience.map((ex, i) => (
              <div key={i} style={S.listItem}>
                <div style={S.label}>Company Name</div>
                <input
                  style={S.input}
                  value={ex.company}
                  onChange={(e) => {
                    const v = [...experience];
                    v[i].company = e.target.value;
                    setExperience(v);
                  }}
                  placeholder="Company Name"
                />

                <div style={S.label}>Job Duration</div>
                <input
                  style={S.input}
                  value={ex.duration}
                  onChange={(e) => {
                    const v = [...experience];
                    v[i].duration = e.target.value;
                    setExperience(v);
                  }}
                  placeholder="Jan 2022 - Present"
                />

                <div style={S.label}>Job Responsibilities</div>
                <textarea
                  style={S.textarea}
                  value={ex.responsibilities}
                  onChange={(e) => {
                    const v = [...experience];
                    v[i].responsibilities = e.target.value;
                    setExperience(v);
                  }}
                  placeholder="Describe your responsibilities..."
                />

                {experience.length > 1 && (
                  <button
                    style={getButtonStyle(`rmExp${i}`, S.btnDanger, S.btnDangerHover)}
                    onMouseEnter={() => setHover(`rmExp${i}`, true)}
                    onMouseLeave={() => setHover(`rmExp${i}`, false)}
                    onClick={() => rmExp(i)}
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            <button
              style={getButtonStyle("addExp", S.btnSuccess, S.btnSuccessHover)}
              onMouseEnter={() => setHover("addExp", true)}
              onMouseLeave={() => setHover("addExp", false)}
              onClick={addExp}
            >
              Add Work Experience
            </button>
          </div>

          <h2 style={S.sectionTitle}>Projects/Publications</h2>
          <div>
            {projects.map((p, i) => (
              <div key={i} style={S.listItem}>
                <div style={S.label}>Project/Publication Title</div>
                <input
                  style={S.input}
                  value={p.title}
                  onChange={(e) => {
                    const v = [...projects];
                    v[i].title = e.target.value;
                    setProjects(v);
                  }}
                  placeholder="Project Name"
                />

                <div style={S.label}>Description</div>
                <textarea
                  style={S.textarea}
                  value={p.description}
                  onChange={(e) => {
                    const v = [...projects];
                    v[i].description = e.target.value;
                    setProjects(v);
                  }}
                  placeholder="Describe your project or publication..."
                />

                {projects.length > 1 && (
                  <button
                    style={getButtonStyle(`rmProj${i}`, S.btnDanger, S.btnDangerHover)}
                    onMouseEnter={() => setHover(`rmProj${i}`, true)}
                    onMouseLeave={() => setHover(`rmProj${i}`, false)}
                    onClick={() => rmProj(i)}
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            <button
              style={getButtonStyle("addProj", S.btnSuccess, S.btnSuccessHover)}
              onMouseEnter={() => setHover("addProj", true)}
              onMouseLeave={() => setHover("addProj", false)}
              onClick={addProj}
            >
              Add Project
            </button>
          </div>
        </div>

        <div ref={printRef} style={S.card}>
          <h2 style={S.sectionTitle}>Preview</h2>
          <div style={S.previewHeader}>
            {photoData && (
              <img
                src={photoData}
                alt="profile"
                style={{
                  width: 120,
                  height: 120,
                  objectFit: "cover",
                  borderRadius: 12,
                  border: "3px solid #e5e7eb",
                }}
              />
            )}
            <div>
              <h2 style={S.previewName}>{full_name || "Your Name"}</h2>
              <div style={S.previewTitle}>{title || "Your Title"}</div>
              <div style={S.previewContact}>
                {contact || "Email | Phone | Location"}
              </div>
            </div>
          </div>

          <div style={S.previewSection}>
            <h3 style={S.previewSectionTitle}>Bio</h3>
            <p style={{ margin: 0, lineHeight: 1.6 }}>
              {summary || "Write a short intro about yourself..."}
            </p>
          </div>

          <div style={S.previewSection}>
            <h3 style={S.previewSectionTitle}>Skills</h3>
            <p style={{ margin: "0 0 8px 0" }}>
              <strong>Soft:</strong> {skillsSoft || "-"}
            </p>
            <p style={{ margin: 0 }}>
              <strong>Technical:</strong> {skillsTech || "-"}
            </p>
          </div>

          <div style={S.previewSection}>
            <h3 style={S.previewSectionTitle}>Education</h3>
            {education.map((e, i) => (
              <div key={i} style={S.previewItem}>
                <strong>{e.institute || "Institute"}</strong> — {e.degree || "Degree"} ({e.year || "Year"}){" "}
                {e.grade ? `• ${e.grade}` : ""}
              </div>
            ))}
          </div>

          <div style={S.previewSection}>
            <h3 style={S.previewSectionTitle}>Experience</h3>
            {experience.map((x, i) => (
              <div key={i} style={S.previewItem}>
                <strong>{x.company || "Company"}</strong> — {x.duration || "Duration"}
                <div style={{ marginTop: 4 }}>{x.responsibilities || "Responsibilities"}</div>
              </div>
            ))}
          </div>

          <div style={S.previewSection}>
            <h3 style={S.previewSectionTitle}>Projects / Publications</h3>
            {projects.map((p, i) => (
              <div key={i} style={S.previewItem}>
                <strong>{p.title || "Project Title"}</strong>
                <div style={{ marginTop: 4 }}>{p.description || "Description"}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
