export function mySubmissions() {
    return /*html*/`
        <main class="container-fluid px-lg-5 py-5 bg-white min-vh-100">
            <div class="row align-items-center mb-5 border-bottom border-5 border-dark pb-3">
                <div class="col-md-6">
                    <h5 class="text-danger fw-black text-uppercase mb-1">Journalist Archive</h5>
                    <h1 class="display-5 fw-black text-uppercase m-0">My <span class="text-danger">Submissions</span></h1>
                </div>
                <div class="col-md-6 mt-3 mt-md-0">
                    <div class="d-flex gap-2 justify-content-md-end">
                        <button class="btn btn-dark rounded-0 fw-bold small text-uppercase px-3 py-2">All</button>
                        <button class="btn btn-outline-dark rounded-0 fw-bold small text-uppercase px-3 py-2">Published</button>
                        <button class="btn btn-outline-dark rounded-0 fw-bold small text-uppercase px-3 py-2">Pending</button>
                        <button class="btn btn-outline-dark rounded-0 fw-bold small text-uppercase px-3 py-2">Drafts</button>
                    </div>
                </div>
            </div>

            <div class="row g-0">
                <div class="col-12">
                    
                    <div class="row g-0 border-bottom py-4 align-items-center hover-bg-light transition">
                        <div class="col-md-2 small fw-black text-muted text-uppercase mb-2 mb-md-0">
                            APR 24, 2026
                        </div>
                        <div class="col-md-7">
                            <h4 class="fw-bold h5 mb-1">
                                <a href="#" class="text-dark text-decoration-none">Global Markets React to New Trade Deal</a>
                            </h4>
                            <div class="d-flex align-items-center gap-3">
                                <span class="badge bg-success rounded-0 text-uppercase small px-2">Live</span>
                                <span class="small text-muted fw-bold text-uppercase">Category: Business</span>
                                <span class="small text-muted fw-bold text-uppercase"><i class="bi bi-eye me-1"></i> 12.4k Views</span>
                            </div>
                        </div>
                        <div class="col-md-3 text-md-end mt-3 mt-md-0">
                            <button class="btn btn-sm btn-outline-dark rounded-0 fw-bold text-uppercase px-3 me-2">View Live</button>
                            <button class="btn btn-sm btn-light border rounded-0 px-2"><i class="bi bi-three-dots"></i></button>
                        </div>
                    </div>

                    <div class="row g-0 border-bottom py-4 align-items-center">
                        <div class="col-md-2 small fw-black text-muted text-uppercase mb-2 mb-md-0">
                            APR 26, 2026
                        </div>
                        <div class="col-md-7">
                            <h4 class="fw-bold h5 mb-1 text-muted">
                                The Rise of Solar Energy in Northern Regions
                            </h4>
                            <div class="d-flex align-items-center gap-3">
                                <span class="badge bg-warning text-dark rounded-0 text-uppercase small px-2">Under Review</span>
                                <span class="small text-muted fw-bold text-uppercase">Category: World</span>
                                <span class="small text-info fw-bold text-uppercase"><i class="bi bi-clock-history me-1"></i> Est: 2h remaining</span>
                            </div>
                        </div>
                        <div class="col-md-3 text-md-end mt-3 mt-md-0">
                            <button class="btn btn-sm btn-outline-secondary rounded-0 fw-bold text-uppercase px-3 disabled">Edit Story</button>
                        </div>
                    </div>

                    <div class="row g-0 border-bottom py-4 align-items-center opacity-75">
                        <div class="col-md-2 small fw-black text-muted text-uppercase mb-2 mb-md-0">
                            APR 20, 2026
                        </div>
                        <div class="col-md-7">
                            <h4 class="fw-bold h5 mb-1 text-decoration-line-through">
                                Understanding the 2026 Election Cycle
                            </h4>
                            <div class="d-flex align-items-center gap-3">
                                <span class="badge bg-danger rounded-0 text-uppercase small px-2">Needs Revision</span>
                                <span class="small text-muted fw-bold text-uppercase">Category: Politics</span>
                                <span class="small text-danger fw-bold text-uppercase"><i class="bi bi-exclamation-triangle-fill me-1"></i> Fact-check required</span>
                            </div>
                        </div>
                        <div class="col-md-3 text-md-end mt-3 mt-md-0">
                            <button class="btn btn-sm btn-danger rounded-0 fw-bold text-uppercase px-3">Fix Errors</button>
                        </div>
                    </div>

                    <div class="row g-0 border-bottom py-4 align-items-center">
                        <div class="col-md-2 small fw-black text-muted text-uppercase mb-2 mb-md-0">
                            MAR 12, 2026
                        </div>
                        <div class="col-md-7">
                            <h4 class="fw-bold h5 mb-1">
                                [Draft] Why Decentralized Finance...
                            </h4>
                            <div class="d-flex align-items-center gap-3">
                                <span class="badge bg-secondary rounded-0 text-uppercase small px-2">Draft</span>
                                <span class="small text-muted fw-bold text-uppercase text-italic">Last edited 2 weeks ago</span>
                            </div>
                        </div>
                        <div class="col-md-3 text-md-end mt-3 mt-md-0">
                            <button class="btn btn-sm btn-outline-dark rounded-0 fw-bold text-uppercase px-3 me-2">Resume</button>
                            <button class="btn btn-sm btn-link text-danger"><i class="bi bi-trash"></i></button>
                        </div>
                    </div>

                </div>
            </div>

            <nav class="mt-5">
                <ul class="pagination pagination-sm justify-content-center">
                    <li class="page-item disabled"><a class="page-link rounded-0 border-dark text-dark" href="#">Previous</a></li>
                    <li class="page-item active"><a class="page-link rounded-0 bg-dark border-dark" href="#">1</a></li>
                    <li class="page-item"><a class="page-link rounded-0 border-dark text-dark" href="#">2</a></li>
                    <li class="page-item"><a class="page-link rounded-0 border-dark text-dark" href="#">Next</a></li>
                </ul>
            </nav>
        </main>

        <style>
            .transition { transition: all 0.2s ease-in-out; }
            .hover-bg-light:hover { background-color: #f8f9fa; }
            .x-small { font-size: 0.7rem; }
        </style>
    `;
}