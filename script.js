const API_URL = "http://localhost:5000/api";

// Navbar login/logout
function logout(){ localStorage.removeItem("loggedIn"); localStorage.removeItem("userId"); window.location.href="login.html"; }
if(localStorage.getItem("loggedIn")){ document.getElementById("loginLink").style.display="none"; } else{ document.getElementById("logoutLink").style.display="none"; }

// Signup
async function signupUser(e){
  e.preventDefault();
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const res = await fetch(`${API_URL}/auth/signup`,{
    method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({username,password})
  });
  const data = await res.json();
  alert(data.message);
  if(res.ok) window.location.href="login.html";
}

// Login
async function loginUser(e){
  e.preventDefault();
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const res = await fetch(`${API_URL}/auth/login`,{
    method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({username,password})
  });
  const data = await res.json();
  if(res.ok){ localStorage.setItem("loggedIn",true); localStorage.setItem("userId",data.userId); alert(data.message); window.location.href="dashboard.html"; } 
  else alert(data.message);
}

// Detect Disease
document.getElementById("imageInput")?.addEventListener("change", function(){
  const file = this.files[0]; const preview = document.getElementById("previewImage");
  if(file){ preview.style.display="block"; preview.src = URL.createObjectURL(file); }
});

async function detectDisease(){
  const fileInput = document.getElementById("imageInput");
  const file = fileInput.files[0];
  if(!file) return alert("Please select an image");
  const formData = new FormData();
  formData.append("image",file);
  formData.append("userId",localStorage.getItem("userId"));
  const res = await fetch(`${API_URL}/detect`,{ method:"POST", body:formData });
  const data = await res.json();
  document.getElementById("result").innerText = "Disease Detected: "+data.disease;
}

// Load Detection History
async function loadHistory(){
  const userId = localStorage.getItem("userId");
  if(!userId) return alert("Please login"); 
  const res = await fetch(`${API_URL}/detect/history/${userId}`);
  const history = await res.json();
  const table = document.getElementById("historyTable");
  history.forEach(item=>{
    table.innerHTML += `<tr><td>${item.disease}</td><td>${new Date(item.date).toLocaleString()}</td></tr>`;
  });
}

// Feedback
async function sendFeedback(e){
  e.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;
  const res = await fetch(`${API_URL}/feedback`,{
    method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({name,email,message})
  });
  const data = await res.json();
  alert(data.message);
}
