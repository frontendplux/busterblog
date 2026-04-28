export function dashboard() {
    return /*html*/`
        <nav class="navbar navbar-expand-lg navbar-dark bg-dark py-3">
            <div class="container-fluid px-lg-5">
                <span class="navbar-brand fw-black text-uppercase border-start border-4 border-danger ps-3">CONTRIBUTOR <span class="text-danger">HUB</span></span>
                <div class="d-flex align-items-center">
                    <div class="text-white me-3 d-none d-md-block text-end">
                        <small class="d-block text-muted text-uppercase fw-bold" style="font-size: 0.65rem;">Account Balance</small>
                        <span class="fw-bold text-success">$142.50</span>
                    </div>
                    <img src="https://i.pravatar.cc/150?u=user1" class="rounded-circle border border-2 border-danger" width="40" height="40">
                </div>
            </div>
        </nav>

        <main class="container-fluid px-lg-5 py-4">
            <div class="row g-4">
                <div class="col-lg-3">
                    <div class="list-group list-group-flush border shadow-sm bg-white">
                        <a href="#" class="list-group-item list-group-item-action active bg-danger border-danger py-3 fw-bold">
                            <i class="bi bi-speedometer2 me-2"></i> Overview
                        </a>
                        <a href="#" class="list-group-item list-group-item-action py-3 fw-bold">
                            <i class="bi bi-pencil-square me-2"></i> Create New Post
                        </a>
                        <a href="#" class="list-group-item list-group-item-action py-3 fw-bold">
                            <i class="bi bi-wallet2 me-2"></i> Earnings & Rewards
                        </a>
                        <a href="#" class="list-group-item list-group-item-action py-3 fw-bold">
                            <i class="bi bi-journal-text me-2"></i> My Submissions
                        </a>
                        <a href="#" class="list-group-item list-group-item-action py-3 fw-bold text-danger">
                            <i class="bi bi-box-arrow-left me-2"></i> Sign Out
                        </a>
                    </div>

                    <div class="card mt-4 border-0 bg-dark text-white rounded-0 shadow">
                        <div class="card-body">
                            <h6 class="fw-black text-uppercase text-danger small">Earning Tip</h6>
                            <p class="small mb-0">Verified investigative pieces earn 2x more rewards. Ensure your sources are cited!</p>
                        </div>
                    </div>
                </div>

                <div class="col-lg-9">
                    <div class="row g-3 mb-4">
                        <div class="col-md-4">
                            <div class="p-4 bg-white border-top border-4 border-danger shadow-sm text-center">
                                <h6 class="text-muted fw-bold text-uppercase small">Posts Pending</h6>
                                <h2 class="fw-black m-0">04</h2>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="p-4 bg-white border-top border-4 border-dark shadow-sm text-center">
                                <h6 class="text-muted fw-bold text-uppercase small">Total Earnings</h6>
                                <h2 class="fw-black m-0">$428.10</h2>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="p-4 bg-white border-top border-4 border-success shadow-sm text-center">
                                <h6 class="text-muted fw-bold text-uppercase small">Articles Read</h6>
                                <h2 class="fw-black m-0">1,240</h2>
                            </div>
                        </div>
                    </div>

                    <div class="card border-0 shadow-sm rounded-0 mb-4">
                        <div class="card-header bg-white border-bottom border-3 border-dark py-3">
                            <h5 class="fw-black text-uppercase m-0">Submit News Story</h5>
                        </div>
                        <div class="card-body p-4">
                            <div class="mb-4">
                                <label class="small fw-black text-uppercase text-muted mb-2">Headline</label>
                                <input type="text" class="form-control rounded-0 border-dark py-2 fs-4 fw-bold" placeholder="Enter an impactful headline...">
                            </div>
                            <div class="row g-3 mb-4">
                                <div class="col-md-6">
                                    <label class="small fw-black text-uppercase text-muted mb-2">Category</label>
                                    <select class="form-select rounded-0 border-dark">
                                        <option selected>Select Category</option>
                                        <option>Politics</option>
                                        <option>Business</option>
                                        <option>Technology</option>
                                        <option>World</option>
                                    </select>
                                </div>
                                <div class="col-md-6">
                                    <label class="small fw-black text-uppercase text-muted mb-2">Featured Image</label>
                                    <input type="file" class="form-control rounded-0 border-dark">
                                </div>
                            </div>
                            <div class="mb-4">
                                <label class="small fw-black text-uppercase text-muted mb-2">Story Content</label>
                                <textarea class="form-control rounded-0 border-dark" rows="10" placeholder="Start writing your news piece..."></textarea>
                            </div>
                            <div class="alert alert-secondary rounded-0 small d-flex align-items-center">
                                <i class="bi bi-info-circle-fill me-3 fs-4"></i>
                                <span>Your post will be submitted to the **Editorial Board** for review. This typically takes 2–4 hours. You will earn $5.00 per approved post.</span>
                            </div>
                            <button class="btn btn-danger rounded-0 px-5 py-2 fw-bold text-uppercase mt-2">Submit for Approval</button>
                        </div>
                    </div>

                    <div class="bg-white border shadow-sm">
                        <div class="p-3 border-bottom bg-light">
                            <h6 class="fw-black text-uppercase m-0">Recent Submissions</h6>
                        </div>
                        <div class="table-responsive">
                            <table class="table align-middle mb-0">
                                <thead class="table-dark small text-uppercase">
                                    <tr>
                                        <th class="ps-3">Headline</th>
                                        <th>Status</th>
                                        <th>Earnings</th>
                                        <th class="text-end pe-3">Date</th>
                                    </tr>
                                </thead>
                                <tbody class="small">
                                    <tr>
                                        <td class="ps-3 fw-bold">The Rise of Solar Energy in Northern Regions</td>
                                        <td><span class="badge bg-warning text-dark rounded-0 px-3 py-1">PENDING</span></td>
                                        <td class="fw-bold text-muted">$0.00</td>
                                        <td class="text-end pe-3">April 26, 2026</td>
                                    </tr>
                                    <tr>
                                        <td class="ps-3 fw-bold">Global Markets React to New Trade Deal</td>
                                        <td><span class="badge bg-success rounded-0 px-3 py-1">APPROVED</span></td>
                                        <td class="fw-bold text-success">+$5.00</td>
                                        <td class="text-end pe-3">April 24, 2026</td>
                                    </tr>
                                    <tr>
                                        <td class="ps-3 fw-bold">Understanding the 2026 Election Cycle</td>
                                        <td><span class="badge bg-danger rounded-0 px-3 py-1">REJECTED</span></td>
                                        <td class="fw-bold text-muted">$0.00</td>
                                        <td class="text-end pe-3">April 22, 2026</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    `
}