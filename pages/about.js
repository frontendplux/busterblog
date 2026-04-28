export function about() {
    return /*html*/`
        <section class="bg-dark text-white py-5">
            <div class="container-fluid px-lg-5 py-5 text-center">
                <h1 class="display-1 fw-black text-uppercase m-0" style="letter-spacing: -3px;">
                    Our <span class="text-danger">Mission</span>
                </h1>
                <p class="lead mx-auto mt-3 border-top border-danger pt-3 border-4 d-inline-block" style="max-width: 600px;">
                    To inform, engage, and empower the world through relentless truth-seeking and global storytelling.
                </p>
            </div>
        </section>

        <main class="container-fluid px-lg-5 mt-5">
            <div class="row g-5">
                <div class="col-lg-8">
                    <h2 class="fw-black text-uppercase border-bottom border-3 border-dark pb-2 mb-4">Inside the Newsroom</h2>
                    <p class="lead text-secondary">
                        Since our founding, we have been at the forefront of every major global event. From local election coverage to international conflict reporting, our network provides 24/7 access to the news that matters most.
                    </p>
                    <div class="row mt-5 g-4">
                        <div class="col-md-6">
                            <div class="border-start border-4 border-danger ps-3">
                                <h4 class="fw-bold text-uppercase h5">Integrity First</h4>
                                <p class="small text-muted">Every story we publish undergoes a rigorous multi-stage verification process to ensure accuracy and objectivity.</p>
                            </div>
                        </div>
                        <div class="col-md-6">
                            <div class="border-start border-4 border-danger ps-3">
                                <h4 class="fw-bold text-uppercase h5">Global Presence</h4>
                                <p class="small text-muted">With bureaus in over 40 countries, we are on the ground where the news is happening, when it's happening.</p>
                            </div>
                        </div>
                    </div>

                    <div class="mt-5 py-5 border-top">
                        <h3 class="fw-black text-uppercase mb-4">Our History</h3>
                        <div class="list-group list-group-flush">
                            <div class="list-group-item bg-transparent px-0 py-3 d-flex border-secondary-subtle">
                                <span class="fw-black text-danger h3 me-4">2010</span>
                                <div>
                                    <h6 class="fw-bold mb-0">The Foundation</h6>
                                    <p class="small mb-0 text-muted">Launched as a digital-first startup focusing on tech and policy news.</p>
                                </div>
                            </div>
                            <div class="list-group-item bg-transparent px-0 py-3 d-flex border-secondary-subtle">
                                <span class="fw-black text-danger h3 me-4">2018</span>
                                <div>
                                    <h6 class="fw-bold mb-0">Global Expansion</h6>
                                    <p class="small mb-0 text-muted">Opened bureaus in London, Hong Kong, and Nairobi.</p>
                                </div>
                            </div>
                            <div class="list-group-item bg-transparent px-0 py-3 d-flex border-0">
                                <span class="fw-black text-danger h3 me-4">2026</span>
                                <div>
                                    <h6 class="fw-bold mb-0">AI Integration</h6>
                                    <p class="small mb-0 text-muted">Pioneered real-time AI verification tools for investigative journalism.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4">
                    <div class="bg-light p-4 mb-5 shadow-sm">
                        <h5 class="fw-black text-uppercase border-bottom border-2 border-dark pb-2 mb-4">By The Numbers</h5>
                        <div class="mb-4">
                            <h2 class="fw-black mb-0">2.5B</h2>
                            <p class="small text-danger fw-bold text-uppercase">Monthly Active Readers</p>
                        </div>
                        <div class="mb-4">
                            <h2 class="fw-black mb-0">450+</h2>
                            <p class="small text-danger fw-bold text-uppercase">Award-winning Journalists</p>
                        </div>
                        <div>
                            <h2 class="fw-black mb-0">24/7</h2>
                            <p class="small text-danger fw-bold text-uppercase">Global News Cycle</p>
                        </div>
                    </div>

                    <h5 class="fw-black text-uppercase border-bottom border-2 border-danger pb-2 mb-4">Leadership</h5>
                    <div class="d-flex align-items-center mb-4">
                        <img src="https://i.pravatar.cc/150?u=exec1" class="rounded-circle me-3" width="60" height="60">
                        <div>
                            <h6 class="mb-0 fw-bold">Robert Strauss</h6>
                            <p class="small text-muted mb-0">Chief Executive Officer</p>
                        </div>
                    </div>
                    <div class="d-flex align-items-center mb-4">
                        <img src="https://i.pravatar.cc/150?u=exec2" class="rounded-circle me-3" width="60" height="60">
                        <div>
                            <h6 class="mb-0 fw-bold">Helena Vane</h6>
                            <p class="small text-muted mb-0">Executive Editor-in-Chief</p>
                        </div>
                    </div>
                </div>
            </div>
        </main>

        <section class="bg-danger text-white py-5 mt-5">
            <div class="container text-center py-4">
                <h2 class="fw-black text-uppercase display-5">Work With Us</h2>
                <p class="lead mb-4">Are you a journalist, developer, or storyteller looking to make an impact?</p>
                <div class="d-flex justify-content-center gap-3">
                    <button class="btn btn-white bg-white text-danger fw-bold px-4 py-2 rounded-0 text-uppercase">Careers</button>
                    <button class="btn btn-outline-light fw-bold px-4 py-2 rounded-0 text-uppercase">Contact Press</button>
                </div>
            </div>
        </section>
    `;
}