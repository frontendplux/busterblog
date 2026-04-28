export function register() {
    return /*html*/`
        <div class="container-fluid min-vh-100 d-flex align-items-center bg-white">
            <div class="row g-0 w-100 m-0">
                
                <div class="col-lg-5 bg-light border-end d-none d-lg-flex flex-column justify-content-center p-5">
                    <div class="mx-auto" style="max-width: 450px;">
                        <h2 class="display-5 fw-black text-uppercase mb-4" style="line-height: 0.9;">
                            Unlock the <span class="text-danger">Full Story</span>
                        </h2>
                        <p class="lead text-secondary mb-5">Join millions of readers who rely on us for world-class journalism and real-time analysis.</p>
                        
                        <div class="mb-4 d-flex align-items-start">
                            <i class="bi bi-check-lg text-danger fs-4 me-3"></i>
                            <div>
                                <h6 class="fw-bold mb-1">Breaking News Alerts</h6>
                                <p class="small text-muted">Be the first to know with push notifications from our global bureaus.</p>
                            </div>
                        </div>

                        <div class="mb-4 d-flex align-items-start">
                            <i class="bi bi-check-lg text-danger fs-4 me-3"></i>
                            <div>
                                <h6 class="fw-bold mb-1">Personalized Feed</h6>
                                <p class="small text-muted">Follow specific authors and topics like Politics, Tech, or Business.</p>
                            </div>
                        </div>

                        <div class="mb-4 d-flex align-items-start">
                            <i class="bi bi-check-lg text-danger fs-4 me-3"></i>
                            <div>
                                <h6 class="fw-bold mb-1">Exclusive Newsletters</h6>
                                <p class="small text-muted">Access member-only briefings like 'Reliable Sources' and 'The Point'.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="col-lg-7 p-4 p-md-5 d-flex flex-column justify-content-center bg-white">
                    <div class="mx-auto w-100" style="max-width: 500px;">
                        
                        <div class="mb-5">
                            <h2 class="fw-black text-uppercase bg-danger text-white d-inline-block px-3 py-1 mb-3">NEWS</h2>
                            <h1 class="fw-black text-uppercase h3">Create Your Account</h1>
                            <p class="text-muted">Already have an account? <a href="#" class="text-danger fw-bold text-decoration-none">Log in</a></p>
                        </div>

                        <form class="row g-3">
                            <div class="col-md-6">
                                <label class="small fw-black text-uppercase text-muted mb-1">First Name</label>
                                <input type="text" class="form-control rounded-0 border-dark py-2 shadow-none" placeholder="Jane">
                            </div>
                            <div class="col-md-6">
                                <label class="small fw-black text-uppercase text-muted mb-1">Last Name</label>
                                <input type="text" class="form-control rounded-0 border-dark py-2 shadow-none" placeholder="Doe">
                            </div>
                            <div class="col-12">
                                <label class="small fw-black text-uppercase text-muted mb-1">Email Address</label>
                                <input type="email" class="form-control rounded-0 border-dark py-2 shadow-none" placeholder="jane.doe@example.com">
                            </div>
                            <div class="col-12">
                                <label class="small fw-black text-uppercase text-muted mb-1">Password</label>
                                <input type="password" class="form-control rounded-0 border-dark py-2 shadow-none">
                                <div class="form-text small">Must be at least 8 characters with one number.</div>
                            </div>

                            <div class="col-12 mt-4">
                                <div class="form-check mb-3">
                                    <input class="form-check-input rounded-0 border-dark" type="checkbox" id="terms" required>
                                    <label class="form-check-label small text-muted" for="terms">
                                        I agree to the <a href="#" class="text-dark fw-bold">Terms of Use</a> and acknowledge the <a href="#" class="text-dark fw-bold">Privacy Policy</a>.
                                    </label>
                                </div>
                                <div class="form-check mb-4">
                                    <input class="form-check-input rounded-0 border-dark" type="checkbox" id="marketing" checked>
                                    <label class="form-check-label small text-muted" for="marketing">
                                        Yes, send me the 'Daily Briefing' and breaking news alerts.
                                    </label>
                                </div>
                            </div>

                            <div class="col-12">
                                <button type="submit" class="btn btn-danger w-100 rounded-0 py-3 fw-bold text-uppercase fs-5 shadow">Create My Account</button>
                            </div>
                        </form>

                        <div class="mt-5 pt-4 border-top text-center">
                            <p class="small text-muted text-uppercase fw-bold mb-3">Or Join With</p>
                            <div class="d-flex justify-content-center gap-3">
                                <button class="btn btn-outline-dark rounded-0 px-4"><i class="bi bi-google"></i></button>
                                <button class="btn btn-outline-dark rounded-0 px-4"><i class="bi bi-apple"></i></button>
                                <button class="btn btn-outline-dark rounded-0 px-4"><i class="bi bi-facebook"></i></button>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    `
}