export function login() {
    return /*html*/`
        <div class="container-fluid min-vh-100 d-flex align-items-center bg-light">
            <div class="row g-0 w-100 shadow-lg bg-white m-0 m-md-5" style="min-height: 80vh;">
                
                <div class="col-lg-6 d-none d-lg-flex bg-dark text-white p-5 flex-column justify-content-between position-relative overflow-hidden">
                    <div class="position-absolute opacity-10 fw-black display-1 text-uppercase" style="top:-20px; left:-10px; font-size: 15rem; pointer-events: none;">
                        NEWS
                    </div>
                    
                    <div class="position-relative">
                        <h2 class="fw-black text-uppercase border-start border-5 border-danger ps-3">The World's <br>Reliable Source.</h2>
                    </div>
                    
                    <div class="position-relative">
                        <p class="lead text-white-50">Log in to access your personalized news feed, save articles for later, and manage your newsletters.</p>
                        <div class="d-flex gap-3 mt-4">
                            <div class="small fw-bold text-uppercase border-end border-secondary pe-3">Exclusive Interviews</div>
                            <div class="small fw-bold text-uppercase border-end border-secondary pe-3">In-depth Analysis</div>
                            <div class="small fw-bold text-uppercase">Live Coverage</div>
                        </div>
                    </div>
                </div>

                <div class="col-lg-6 p-4 p-md-5 d-flex flex-column justify-content-center">
                    <div class="mx-auto w-100" style="max-width: 400px;">
                        <div class="text-center d-lg-none mb-4">
                            <h2 class="fw-black text-uppercase bg-danger text-white d-inline-block px-3 py-1 m-0">NEWS</h2>
                        </div>

                        <h3 class="fw-black text-uppercase mb-1">Log In</h3>
                        <p class="text-muted small mb-4">Welcome back. Enter your credentials to continue.</p>

                        <div class="d-grid gap-2 mb-4">
                            <button class="btn btn-outline-dark rounded-0 fw-bold small text-uppercase py-2 d-flex align-items-center justify-content-center">
                                <i class="bi bi-google me-2"></i> Continue with Google
                            </button>
                            <button class="btn btn-outline-dark rounded-0 fw-bold small text-uppercase py-2 d-flex align-items-center justify-content-center">
                                <i class="bi bi-apple me-2"></i> Continue with Apple
                            </button>
                        </div>

                        <div class="d-flex align-items-center my-4">
                            <hr class="flex-grow-1 text-muted">
                            <span class="mx-3 text-muted small fw-bold text-uppercase">OR</span>
                            <hr class="flex-grow-1 text-muted">
                        </div>

                        <form>
                            <div class="mb-3">
                                <label class="small fw-black text-uppercase text-muted mb-1">Email Address</label>
                                <input type="email" class="form-control rounded-0 border-dark py-2" placeholder="name@example.com">
                            </div>
                            <div class="mb-3">
                                <div class="d-flex justify-content-between">
                                    <label class="small fw-black text-uppercase text-muted mb-1">Password</label>
                                    <a href="#" class="text-danger small fw-bold text-decoration-none">Forgot?</a>
                                </div>
                                <input type="password" class="form-control rounded-0 border-dark py-2">
                            </div>
                            
                            <div class="mb-4 form-check">
                                <input type="checkbox" class="form-check-input rounded-0 shadow-none border-dark" id="remember">
                                <label class="form-check-label small fw-bold" for="remember">Keep me logged in</label>
                            </div>

                            <button type="submit" class="btn btn-danger w-100 rounded-0 py-2 fw-bold text-uppercase mb-4">Sign In</button>
                        </form>

                        <p class="text-center small text-muted">
                            Don't have a subscription? 
                            <a href="#" class="text-dark fw-bold text-decoration-none border-bottom border-danger">Create an account</a>
                        </p>
                    </div>
                </div>
            </div>
        </div>

        <div class="container text-center py-4">
            <a href="#" class="text-muted small fw-bold text-uppercase text-decoration-none">
                <i class="bi bi-arrow-left me-1"></i> Back to the Newsroom
            </a>
        </div>
    `
}