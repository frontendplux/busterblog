export function adminDashboard() {
    return /*html*/`
        <nav class="navbar navbar-expand-lg navbar-dark bg-black py-2 border-bottom border-danger">
            <div class="container-fluid px-lg-5">
                <span class="navbar-brand fw-black text-uppercase border-end pe-3 me-3">ADMIN <span class="text-danger">PANEL</span></span>
                <div class="d-flex align-items-center ms-auto">
                    <div class="badge bg-danger rounded-0 me-3 pulse">LIVE UPDATES</div>
                    <span class="text-white-50 small fw-bold">Admin: Chief Editor</span>
                </div>
            </div>
        </nav>

        <main class="container-fluid px-lg-5 py-4 bg-light min-vh-100">
            <div class="row g-3 mb-4">
                <div class="col-md-3">
                    <div class="card border-0 shadow-sm rounded-0 p-3">
                        <h6 class="x-small fw-black text-muted text-uppercase mb-1">Total Revenue Payout</h6>
                        <h3 class="fw-black m-0">$12,450.00</h3>
                        <div class="progress mt-2" style="height: 4px;">
                            <div class="progress-bar bg-success" style="width: 70%"></div>
                        </div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="card border-0 shadow-sm rounded-0 p-3">
                        <h6 class="x-small fw-black text-muted text-uppercase mb-1">Active Contributors</h6>
                        <h3 class="fw-black m-0">1,248</h3>
                        <span class="text-success x-small fw-bold">+12 Today</span>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="card border-0 shadow-sm rounded-0 p-3">
                        <h6 class="x-small fw-black text-muted text-uppercase mb-1">Pending Approval</h6>
                        <h3 class="fw-black m-0 text-danger">42</h3>
                        <span class="text-muted x-small fw-bold">Avg. Wait: 1.5 hrs</span>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="card border-0 shadow-sm rounded-0 p-3">
                        <h6 class="x-small fw-black text-muted text-uppercase mb-1">Total Site Traffic</h6>
                        <h3 class="fw-black m-0">2.4M</h3>
                        <span class="text-primary x-small fw-bold">Daily Unique Visitors</span>
                    </div>
                </div>
            </div>

            <div class="row g-4">
                <div class="col-lg-8">
                    <div class="bg-white border shadow-sm">
                        <div class="p-3 border-bottom d-flex justify-content-between align-items-center">
                            <h6 class="fw-black text-uppercase m-0">Editorial Queue</h6>
                            <a href="#" class="btn btn-sm btn-outline-dark rounded-0 fw-bold x-small">VIEW ALL</a>
                        </div>
                        <div class="list-group list-group-flush">
                            <div class="list-group-item p-3 border-start border-4 border-danger">
                                <div class="d-flex justify-content-between align-items-start">
                                    <div>
                                        <span class="badge bg-danger-subtle text-danger rounded-0 x-small mb-2">BREAKING</span>
                                        <h6 class="fw-bold mb-1">Unemployment rates hit 5-year low in Q1 report.</h6>
                                        <p class="x-small text-muted mb-0">Author: <span class="text-dark">James Wilson</span> • Submitted 5m ago</p>
                                    </div>
                                    <div class="btn-group">
                                        <button class="btn btn-sm btn-success rounded-0">Approve</button>
                                        <button class="btn btn-sm btn-dark rounded-0">Edit</button>
                                    </div>
                                </div>
                            </div>
                            <div class="list-group-item p-3">
                                <div class="d-flex justify-content-between align-items-start">
                                    <div>
                                        <span class="badge bg-dark rounded-0 x-small mb-2">TECHNOLOGY</span>
                                        <h6 class="fw-bold mb-1">The evolution of cloud computing in 2026.</h6>
                                        <p class="x-small text-muted mb-0">Author: <span class="text-dark">Elena Rossi</span> • Submitted 12m ago</p>
                                    </div>
                                    <div class="btn-group">
                                        <button class="btn btn-sm btn-success rounded-0">Approve</button>
                                        <button class="btn btn-sm btn-dark rounded-0">Edit</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4">
                    <div class="bg-dark text-white p-4 mb-4">
                        <h6 class="fw-black text-uppercase small mb-3">Global Controls</h6>
                        <div class="d-grid gap-2">
                            <button class="btn btn-danger btn-sm rounded-0 fw-bold">PUSH BREAKING ALERT</button>
                            <button class="btn btn-outline-light btn-sm rounded-0 fw-bold">BROADCAST SYSTEM MSG</button>
                        </div>
                    </div>

                    <div class="bg-white border p-3 shadow-sm mb-4">
                        <h6 class="fw-black text-uppercase small border-bottom pb-2 mb-3">Recent Payout Requests</h6>
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <div class="small fw-bold">Mark Thompson</div>
                            <div class="fw-black text-success">$540.00</div>
                            <button class="btn btn-link btn-sm text-danger p-0"><i class="bi bi-arrow-right-circle"></i></button>
                        </div>
                        <div class="d-flex justify-content-between align-items-center mb-2">
                            <div class="small fw-bold">Linda Chen</div>
                            <div class="fw-black text-success">$120.00</div>
                            <button class="btn btn-link btn-sm text-danger p-0"><i class="bi bi-arrow-right-circle"></i></button>
                        </div>
                    </div>

                    <div class="card border-0 shadow-sm rounded-0 bg-white">
                        <div class="card-body">
                            <h6 class="fw-black text-uppercase x-small text-muted mb-3">Server Load</h6>
                            <div class="d-flex align-items-end gap-1 mb-2" style="height: 40px;">
                                <div class="bg-success opacity-50 w-100" style="height: 40%;"></div>
                                <div class="bg-success opacity-50 w-100" style="height: 60%;"></div>
                                <div class="bg-success opacity-50 w-100" style="height: 30%;"></div>
                                <div class="bg-danger w-100" style="height: 90%;"></div>
                                <div class="bg-success opacity-50 w-100" style="height: 50%;"></div>
                            </div>
                            <p class="x-small fw-bold text-uppercase m-0">Uptime: <span class="text-success">99.99%</span></p>
                        </div>
                    </div>
                </div>
            </div>
        </main>

        <style>
            .fw-black { font-weight: 900; }
            .x-small { font-size: 0.65rem; }
            .pulse { animation: pulse-red 2s infinite; }
            @keyframes pulse-red {
                0% { opacity: 1; }
                50% { opacity: 0.5; }
                100% { opacity: 1; }
            }
        </style>
    `;
}