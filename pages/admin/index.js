import { company } from "../../module.js";

export function adminLogin() {
    return /*html*/`
        <div class="container-fluid py-5 h-100 d-flex align-items-center justify-content-center bg-dark" 
             style="background-image: linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.8)), url('https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1200&q=80'); background-size: cover; background-position: center;">
            
            <div class="card rounded-0 border-0 shadow-lg overflow-hidden" style="max-width: 450px; width: 100%;">
                <div class="bg-danger py-4 text-center">
                    <h2 class="fw-black text-white text-uppercase m-0" style="letter-spacing: 2px;">Newsroom <span class="opacity-50">Admin</span></h2>
                </div>
                
                <div class="card-body p-5 bg-white">
                    <div class="text-center mb-4">
                        <i class="bi bi-shield-lock-fill text-dark display-4"></i>
                        <h4 class="fw-black text-uppercase mt-2">Authorized Access</h4>
                        <p class="text-muted small">Systems access is monitored and logged.</p>
                    </div>

                    <form id="adminLoginForm">
    <div class="mb-3">
        <label class="x-small fw-black text-uppercase text-muted mb-1">Admin Credentials</label>
        <div class="input-group">
            <span class="input-group-text bg-white border-dark rounded-0">
                <i class="bi bi-person-badge"></i>
            </span>
            <input 
                type="text" 
                name="identifier"
                class="form-control rounded-0 border-dark shadow-none py-2" 
                placeholder="Admin ID or Email"
                required
            >
        </div>
    </div>

    <div class="mb-4">
        <label class="x-small fw-black text-uppercase text-muted mb-1">Secure Password</label>
        <div class="input-group">
            <span class="input-group-text bg-white border-dark rounded-0">
                <i class="bi bi-key"></i>
            </span>
            <input 
                type="password" 
                name="password"
                class="form-control rounded-0 border-dark shadow-none py-2" 
                placeholder="••••••••"
                required
                minlength="6"
            >
        </div>
    </div>

    <button type="submit" class="btn btn-dark w-100 rounded-0 py-3 fw-black text-uppercase shadow mb-3">
        Enter Control Center
    </button>
</form>
                </div>

                <div class="card-footer bg-light border-0 py-3 text-center">
                    <span class="x-small fw-bold text-muted text-uppercase">
                        IP Logged: <span class="text-dark">${window.location.hostname}</span>
                    </span>
                </div>
            </div>
        </div>

        <style>
            .fw-black { font-weight: 900; }
            .x-small { font-size: 0.65rem; }
            .input-group-text { border-right: none !important; }
            .form-control { border-left: none !important; }
            .form-control:focus { border-color: #000; }
        </style>
    `;
}


export function adminLoginFunction() {

    const form = document.getElementById("adminLoginForm");

    if (!form) return;

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const formData = new FormData(form);

        const identifier = formData.get("identifier").trim();
        const password = formData.get("password").trim();

        // ✅ Basic validation
        if (!identifier) {
            alert("Admin ID or Email is required");
            return;
        }

        if (!password) {
            alert("Password is required");
            return;
        }

        if (password.length < 6) {
            alert("Password must be at least 6 characters");
            return;
        }

        // ✅ Email validation
        if (identifier.includes("@")) {
            const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier);
            if (!emailValid) {
                alert("Invalid email format");
                return;
            }
        }

        // 🔥 NO TRY/CATCH (for debugging)

        const res = await fetch(company.server, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                action: "admin_login",
                identifier,
                password
            })
        });


        const text = await res.text(); // 👈 helps debug invalid JSON
        const data = JSON.parse(text); // 👈 will throw error if JSON is bad

        if (!data.success) {
            alert(data.message || "Login failed");
            return;
        }

        // alert("Login successful");
        localStorage.setItem('user_id', data.data.id);
        sessionStorage.setItem('uid',data.data.uid);
        window.location.href = "/admin/home/";
    });
}