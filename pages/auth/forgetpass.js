export function forgotPassword() {
    return /*html*/`
        <div class="container-fluid min-vh-100 d-flex align-items-center bg-light">
            <div class="mx-auto w-100 bg-white shadow-sm border-top border-5 border-danger p-4 p-md-5" style="max-width: 500px;">
                <div class="text-center mb-4">
                    <h2 class="fw-black text-uppercase bg-danger text-white d-inline-block px-3 py-1 mb-4">NEWS</h2>
                    <h1 class="fw-black text-uppercase h3">Account Recovery</h1>
                    <p class="text-muted small">Enter the email address associated with your account and we'll send you a 6-digit verification code.</p>
                </div>

                <form>
                    <div class="mb-4">
                        <label class="small fw-black text-uppercase text-muted mb-1">Registered Email</label>
                        <input type="email" class="form-control rounded-0 border-dark py-3 shadow-none" placeholder="name@example.com" required>
                    </div>

                    <button type="submit" class="btn btn-danger w-100 rounded-0 py-3 fw-bold text-uppercase mb-4 shadow">Send Reset Code</button>
                    
                    <div class="text-center">
                        <a href="#" class="text-dark small fw-bold text-decoration-none border-bottom border-dark">Return to Login</a>
                    </div>
                </form>
            </div>
        </div>
    `
}


export function verifyPin() {
    return /*html*/`
        <div class="container-fluid min-vh-100 d-flex align-items-center bg-light">
            <div class="mx-auto w-100 bg-white shadow-sm border-bottom border-5 border-dark p-4 p-md-5 text-center" style="max-width: 500px;">
                <div class="mb-4">
                    <div class="d-inline-flex align-items-center justify-content-center bg-danger text-white rounded-circle" style="width: 80px; height: 80px;">
                        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" class="bi bi-shield-lock" viewBox="0 0 16 16">
                            <path d="M5.338 1.59a.5.5 0 0 1 .42.494v.1c0 .276-.224.5-.5.5s-.5-.224-.5-.5v-.1a.5.5 0 0 1 .42-.494m3.324 0a.5.5 0 0 1 .42.494v.1c0 .276-.224.5-.5.5s-.5-.224-.5-.5v-.1a.5.5 0 0 1 .42-.494m3.324 0a.5.5 0 0 1 .42.494v.1c0 .276-.224.5-.5.5s-.5-.224-.5-.5v-.1a.5.5 0 0 1 .42-.494M1.172 3.557a.5.5 0 0 1 .481.039L5.5 6.214l3.847-2.618a.5.5 0 1 1 .554.83l-4.125 2.812a.5.5 0 0 1-.554 0L1.093 4.427a.5.5 0 0 1 .079-.87"/>
                            <path d="M8 1a7 7 0 0 1 2 13.713V15a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-1.287A7 7 0 0 1 8 1m0 1.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11"/>
                        </svg>
                    </div>
                </div>

                <h1 class="fw-black text-uppercase h3">Check Your Email</h1>
                <p class="text-muted small mb-5">We've sent a 6-digit security pin to <span class="text-dark fw-bold">j***e@example.com</span>. It expires in 10 minutes.</p>

                <form>
                    <div class="d-flex justify-content-between gap-2 mb-5">
                        <input type="text" maxlength="1" class="form-control form-control-lg rounded-0 border-dark text-center fw-bold fs-2 py-3 shadow-none" style="width: 15%;">
                        <input type="text" maxlength="1" class="form-control form-control-lg rounded-0 border-dark text-center fw-bold fs-2 py-3 shadow-none" style="width: 15%;">
                        <input type="text" maxlength="1" class="form-control form-control-lg rounded-0 border-dark text-center fw-bold fs-2 py-3 shadow-none" style="width: 15%;">
                        <input type="text" maxlength="1" class="form-control form-control-lg rounded-0 border-dark text-center fw-bold fs-2 py-3 shadow-none" style="width: 15%;">
                        <input type="text" maxlength="1" class="form-control form-control-lg rounded-0 border-dark text-center fw-bold fs-2 py-3 shadow-none" style="width: 15%;">
                        <input type="text" maxlength="1" class="form-control form-control-lg rounded-0 border-dark text-center fw-bold fs-2 py-3 shadow-none" style="width: 15%;">
                    </div>

                    <button type="submit" class="btn btn-dark w-100 rounded-0 py-3 fw-bold text-uppercase mb-4">Verify Identity</button>
                    
                    <p class="small text-muted">
                        Didn't receive a code? 
                        <a href="#" class="text-danger fw-bold text-decoration-none">Resend in 0:59</a>
                    </p>
                </form>
            </div>
        </div>
    `
}