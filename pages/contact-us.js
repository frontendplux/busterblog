export function contactUs() {
    return /*html*/`
        <header class="bg-white border-bottom py-5">
            <div class="container-fluid px-lg-5">
                <div class="border-start border-5 border-danger ps-4">
                    <h1 class="display-3 fw-black text-uppercase m-0" style="letter-spacing: -2px;">Contact <span class="text-danger">Us</span></h1>
                    <p class="lead text-secondary mb-0">Connecting the world to our newsroom, 24 hours a day.</p>
                </div>
            </div>
        </header>

        <main class="container-fluid px-lg-5 py-5">
            <div class="row g-5">
                <div class="col-lg-7">
                    <div class="bg-light p-4 p-md-5 shadow-sm border border-secondary-subtle">
                        <h2 class="fw-black text-uppercase h3 mb-4">Send a Message</h2>
                        <form>
                            <div class="row g-3">
                                <div class="col-md-6">
                                    <label class="small fw-bold text-uppercase mb-1">First Name</label>
                                    <input type="text" class="form-control rounded-0 border-dark-subtle" placeholder="John">
                                </div>
                                <div class="col-md-6">
                                    <label class="small fw-bold text-uppercase mb-1">Last Name</label>
                                    <input type="text" class="form-control rounded-0 border-dark-subtle" placeholder="Doe">
                                </div>
                                <div class="col-12">
                                    <label class="small fw-bold text-uppercase mb-1">Email Address</label>
                                    <input type="email" class="form-control rounded-0 border-dark-subtle" placeholder="name@example.com">
                                </div>
                                <div class="col-12">
                                    <label class="small fw-bold text-uppercase mb-1">Subject</label>
                                    <select class="form-select rounded-0 border-dark-subtle">
                                        <option selected>General Inquiry</option>
                                        <option>News Tip / Breaking News</option>
                                        <option>Advertising & Partnerships</option>
                                        <option>Technical Support</option>
                                        <option>Press & Media Relations</option>
                                    </select>
                                </div>
                                <div class="col-12">
                                    <label class="small fw-bold text-uppercase mb-1">Message</label>
                                    <textarea class="form-control rounded-0 border-dark-subtle" rows="6" placeholder="How can we help you?"></textarea>
                                </div>
                                <div class="col-12 mt-4">
                                    <button type="submit" class="btn btn-danger rounded-0 px-5 py-2 fw-bold text-uppercase">Submit Message</button>
                                </div>
                            </div>
                        </form>
                    </div>

                    <div class="mt-5">
                        <h4 class="fw-black text-uppercase border-bottom border-3 border-dark pb-2 mb-4">Global Bureaus</h4>
                        <div class="row g-4">
                            <div class="col-md-4">
                                <h6 class="fw-bold text-danger text-uppercase mb-1">New York</h6>
                                <p class="small text-muted mb-0">123 News Plaza<br>Manhattan, NY 10001<br>+1 (212) 555-0199</p>
                            </div>
                            <div class="col-md-4">
                                <h6 class="fw-bold text-danger text-uppercase mb-1">London</h6>
                                <p class="small text-muted mb-0">10 Old Bailey<br>London EC4M 7NG<br>+44 20 7946 0000</p>
                            </div>
                            <div class="col-md-4">
                                <h6 class="fw-bold text-danger text-uppercase mb-1">Hong Kong</h6>
                                <p class="small text-muted mb-0">One Pacific Place<br>88 Queensway<br>+852 2511 0000</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="col-lg-5">
                    <div class="border-top border-4 border-danger pt-3">
                        <h4 class="fw-black text-uppercase mb-4">Department Directory</h4>
                        
                        <div class="list-group list-group-flush border-bottom border-secondary-subtle">
                            <div class="list-group-item bg-transparent px-0 py-3">
                                <h6 class="fw-bold mb-1">News Tips</h6>
                                <p class="small text-muted mb-1">Got a breaking story or a document to share?</p>
                                <a href="mailto:tips@modernnews.com" class="text-danger small fw-bold text-decoration-none">tips@modernnews.com</a>
                            </div>
                            <div class="list-group-item bg-transparent px-0 py-3">
                                <h6 class="fw-bold mb-1">Advertising & Sponsorships</h6>
                                <p class="small text-muted mb-1">Connect with our global audience across all platforms.</p>
                                <a href="mailto:ads@modernnews.com" class="text-danger small fw-bold text-decoration-none">ads@modernnews.com</a>
                            </div>
                            <div class="list-group-item bg-transparent px-0 py-3">
                                <h6 class="fw-bold mb-1">Press Inquiries</h6>
                                <p class="small text-muted mb-1">Media requests for our correspondents and experts.</p>
                                <a href="mailto:press@modernnews.com" class="text-danger small fw-bold text-decoration-none">press@modernnews.com</a>
                            </div>
                            <div class="list-group-item bg-transparent px-0 py-3">
                                <h6 class="fw-bold mb-1">Career Opportunities</h6>
                                <p class="small text-muted mb-1">Join the most trusted name in news.</p>
                                <a href="mailto:hr@modernnews.com" class="text-danger small fw-bold text-decoration-none">hr@modernnews.com</a>
                            </div>
                        </div>

                        <div class="mt-5 p-4 bg-dark text-white shadow-sm">
                            <h5 class="fw-black text-uppercase small mb-3">Help Center</h5>
                            <p class="small text-white-50">Common questions regarding subscriptions, app troubleshooting, and newsletter management.</p>
                            <a href="#" class="btn btn-outline-light btn-sm rounded-0 w-100 fw-bold mt-2">VISIT HELP CENTER</a>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    `;
}