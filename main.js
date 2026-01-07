let role = "Admin";
const adminPanel = document.getElementById("adminPanel");
const list = document.getElementById("announcementList");
const toast = document.getElementById("toast");

let announcements = [
  {
    title: "School Resumes",
    message: "School resumes on Monday.",
    visibility: "All",
    date: new Date().toLocaleDateString(),
  },
  {
    title: "PTA Meeting",
    message: "PTA meeting on Friday.",
    visibility: "Parents",
    date: new Date().toLocaleDateString(),
  },
];

function changeRole() {
  role = document.getElementById("userRole").value;
  adminPanel.style.display = role === "Admin" ? "block" : "none";
  render();
}

function saveAnnouncement() {
  const title = document.getElementById("title").value;
  const message = document.getElementById("message").value;
  const visibility = document.getElementById("visibility").value;
  const editIndex = document.getElementById("editIndex").value;

  if (!title || !message) return alert("Fill all fields");

  const data = {
    title,
    message,
    visibility,
    date: new Date().toLocaleDateString(),
  };

  if (editIndex === "") {
    announcements.unshift(data);
    showToast("New announcement posted");
  } else {
    announcements[editIndex] = data;
    showToast("Announcement updated");
  }

  document.getElementById("editIndex").value = "";
  document.getElementById("title").value = "";
  document.getElementById("message").value = "";

  render();
}

function editAnnouncement(index) {
  const a = announcements[index];
  document.getElementById("title").value = a.title;
  document.getElementById("message").value = a.message;
  document.getElementById("visibility").value = a.visibility;
  document.getElementById("editIndex").value = index;
}

function deleteAnnouncement(index) {
  announcements.splice(index, 1);
  showToast("Announcement deleted");
  render();
}

function render() {
  list.innerHTML = "";
  let filtered = announcements.filter(
    (a) =>
      a.visibility === "All" ||
      (a.visibility === "Students" && role === "Student") ||
      (a.visibility === "Parents" && role === "Parent") ||
      role === "Admin"
  );

  filtered.forEach((a, i) => {
    list.innerHTML += `
      <div class="announcement">
        <h4>${a.title}</h4>
        <p>${a.message}</p>
        <span class="badge">${a.visibility}</span>
        <small> • ${a.date}</small>
        ${
          role === "Admin"
            ? `
        <div class="actions">
          <button class="edit" onclick="editAnnouncement(${i})">Edit</button>
          <button class="delete" onclick="deleteAnnouncement(${i})">Delete</button>
        </div>`
            : ""
        }
      </div>
    `;
  });

  document.getElementById("totalCount").innerText = announcements.length;
  document.getElementById("latestTitle").innerText =
    announcements[0]?.title || "---";
}

function showToast(msg) {
  toast.innerText = msg;
  toast.style.display = "block";
  setTimeout(() => (toast.style.display = "none"), 3000);
}

changeRole();
