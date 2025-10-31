const form = document.getElementById("resume-form");
const resumeOutput = document.getElementById("resume-output");
const resumeContent = document.getElementById("resume-content");

let photoData = "";

// 🖼️ Handle photo upload
document.getElementById("photo").addEventListener("change", function (e) {
    const reader = new FileReader();
    reader.onload = function () {
        photoData = reader.result;
    };
    reader.readAsDataURL(e.target.files[0]);
});

// 🧾 Generate Resume
document.getElementById("generate-btn").addEventListener("click", function () {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const education = document.getElementById("education").value;
    const experience = document.getElementById("experience").value;
    const skills = document.getElementById("skills").value;
    const template = document.getElementById("template").value;

    let templateStyle = "";
    if (template === "classic") {
        templateStyle = "border-left: 5px solid #007bff; padding-left: 10px;";
    } else if (template === "modern") {
        templateStyle = "background: #e3f2fd; border-radius: 10px; padding: 15px;";
    } else {
        templateStyle = "border: 1px dashed #999; padding: 10px;";
    }

    const resumeHTML = `
    <div style="${templateStyle}">
          ${photoData ? `<img src="${photoData}" alt="Profile Photo">` : ""}
    <h2>${name}</h2>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>

    <h3>Education</h3>
    <p>${education.replace(/\n/g, "<br>")}</p>

    <h3>Experience</h3>
    <p>${experience.replace(/\n/g, "<br>")}</p>

    <h3>Skills</h3>
    <p>${skills.replace(/\n/g, "<br>")}</p>
    </div>
  `;

    resumeContent.innerHTML = resumeHTML;
    resumeOutput.classList.remove("hidden");
});

// 💾 Save Data to LocalStorage
document.getElementById("save-btn").addEventListener("click", () => {
    const formData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        education: document.getElementById("education").value,
        experience: document.getElementById("experience").value,
        skills: document.getElementById("skills").value,
        template: document.getElementById("template").value,
        photoData: photoData
    };
    localStorage.setItem("resumeData", JSON.stringify(formData));
    alert("✅ Data saved successfully!");
});

// 📂 Load Data
document.getElementById("load-btn").addEventListener("click", () => {
    const data = JSON.parse(localStorage.getItem("resumeData"));
    if (!data) return alert("No saved data found!");
    document.getElementById("name").value = data.name;
    document.getElementById("email").value = data.email;
    document.getElementById("phone").value = data.phone;
    document.getElementById("education").value = data.education;
    document.getElementById("experience").value = data.experience;
    document.getElementById("skills").value = data.skills;
    document.getElementById("template").value = data.template;
    photoData = data.photoData;
    alert("📥 Data loaded successfully!");
});

// 🌙 Dark Mode Toggle
document.getElementById("dark-mode-btn").addEventListener("click", () => {
    document.body.classList.toggle("dark");
});


// 📄 Download Resume as PDF
document.getElementById("download-btn").addEventListener("click", () => {
    const element = document.getElementById("resume-content");
    const opt = {
        margin: 0.5,
        filename: "My_Resume.pdf",
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: "in", format: "letter", orientation: "portrait" }
    };
    html2pdf().set(opt).from(element).save();
});
