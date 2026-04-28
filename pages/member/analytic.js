export function analytics() {
    return /*html*/`
        <main class="container-fluid px-lg-5 py-5 bg-light min-vh-100">
            <div class="row mb-5 align-items-center">
                <div class="col-md-7">
                    <h5 class="text-danger fw-black text-uppercase mb-1">Performance Metrics</h5>
                    <h1 class="display-5 fw-black text-uppercase m-0">Content <span class="text-danger">Analytics</span></h1>
                </div>
                <div class="col-md-5 text-md-end mt-3 mt-md-0">
                    <div class="btn-group shadow-sm">
                        <button class="btn btn-white border-dark rounded-0 fw-bold small">Last 7 Days</button>
                        <button class="btn btn-dark rounded-0 fw-bold small active">Last 30 Days</button>
                        <button class="btn btn-white border-dark rounded-0 fw-bold small">Year to Date</button>
                    </div>
                </div>
            </div>

            <div class="row g-3 mb-4">
                <div class="col-md-3">
                    <div class="card border-0 shadow-sm rounded-0 border-top border-4 border-dark h-100">
                        <div class="card-body">
                            <h6 class="text-muted small fw-black text-uppercase mb-3">Total Reach</h6>
                            <h2 class="fw-black mb-1">842.5k</h2>
                            <span class="text-success small fw-bold"><i class="bi bi-arrow-up-short"></i> 14.2%</span>
                        </div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="card border-0 shadow-sm rounded-0 border-top border-4 border-danger h-100">
                        <div class="card-body">
                            <h6 class="text-muted small fw-black text-uppercase mb-3">Avg. Read Time</h6>
                            <h2 class="fw-black mb-1">4m 12s</h2>
                            <span class="text-success small fw-bold"><i class="bi bi-arrow-up-short"></i> 0m 45s</span>
                        </div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="card border-0 shadow-sm rounded-0 border-top border-4 border-dark h-100">
                        <div class="card-body">
                            <h6 class="text-muted small fw-black text-uppercase mb-3">Conversion Rate</h6>
                            <h2 class="fw-black mb-1">3.8%</h2>
                            <span class="text-danger small fw-bold"><i class="bi bi-arrow-down-short"></i> 0.2%</span>
                        </div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="card border-0 shadow-sm rounded-0 border-top border-4 border-success h-100">
                        <div class="card-body">
                            <h6 class="text-muted small fw-black text-uppercase mb-3">Revenue Share</h6>
                            <h2 class="fw-black mb-1">$1,240</h2>
                            <span class="text-success small fw-bold"><i class="bi bi-arrow-up-short"></i> $120.50</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="row g-4">
                <div class="col-lg-8">
                    <div class="card border-0 shadow-sm rounded-0 h-100">
                        <div class="card-header bg-white border-bottom border-3 border-dark py-3 d-flex justify-content-between align-items-center">
                            <h6 class="fw-black text-uppercase m-0">Traffic Distribution</h6>
                            <i class="bi bi-fullscreen text-muted" style="cursor:pointer"></i>
                        </div>
                        <div class="card-body d-flex align-items-center justify-content-center bg-white" style="height: 350px;">
                            <div class="text-center text-muted">
                                <i class="bi bi-graph-up display-1 opacity-25"></i>
                                <p class="small fw-bold text-uppercase mt-2">Visual Analytics Engine Active</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4">
                    <div class="card border-0 shadow-sm rounded-0 h-100">
                        <div class="card-header bg-dark text-white py-3">
                            <h6 class="fw-black text-uppercase m-0 small">Reader Demographics</h6>
                        </div>
                        <div class="card-body">
                            <div class="mb-4">
                                <div class="d-flex justify-content-between mb-1 small fw-bold">
                                    <span>United States</span>
                                    <span>65%</span>
                                </div>
                                <div class="progress rounded-0" style="height: 8px;">
                                    <div class="progress-bar bg-danger" style="width: 65%"></div>
                                </div>
                            </div>
                            <div class="mb-4">
                                <div class="d-flex justify-content-between mb-1 small fw-bold">
                                    <span>United Kingdom</span>
                                    <span>15%</span>
                                </div>
                                <div class="progress rounded-0" style="height: 8px;">
                                    <div class="progress-bar bg-dark" style="width: 15%"></div>
                                </div>
                            </div>
                            <div class="mb-4">
                                <div class="d-flex justify-content-between mb-1 small fw-bold">
                                    <span>Canada</span>
                                    <span>10%</span>
                                </div>
                                <div class="progress rounded-0" style="height: 8px;">
                                    <div class="progress-bar bg-secondary" style="width: 10%"></div>
                                </div>
                            </div>
                            <div class="p-3 bg-light border mt-5">
                                <h6 class="fw-black text-uppercase x-small mb-2">Device Breakdown</h6>
                                <div class="d-flex justify-content-around text-center">
                                    <div><i class="bi bi-phone fs-4"></i><div class="x-small fw-bold">72%</div></div>
                                    <div><i class="bi bi-laptop fs-4"></i><div class="x-small fw-bold">22%</div></div>
                                    <div><i class="bi bi-tablet fs-4"></i><div class="x-small fw-bold">6%</div></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="col-12 mt-4">
                    <h4 class="fw-black text-uppercase border-bottom border-3 border-dark pb-2 mb-4">Top Performing Stories</h4>
                    <div class="bg-white border shadow-sm">
                        <div class="table-responsive">
                            <table class="table align-middle mb-0">
                                <thead class="table-light small text-uppercase">
                                    <tr>
                                        <th class="ps-4">Article Title</th>
                                        <th>Status</th>
                                        <th>Views</th>
                                        <th>Avg. Stay</th>
                                        <th class="text-end pe-4">Earnings</th>
                                    </tr>
                                </thead>
                                <tbody class="small">
                                    <tr>
                                        <td class="ps-4">
                                            <div class="fw-bold">Global Markets React to New Trade Deal</div>
                                            <div class="x-small text-muted text-uppercase">Business • Published 2d ago</div>
                                        </td>
                                        <td><span class="badge bg-success rounded-0 px-2">TRENDING</span></td>
                                        <td class="fw-bold">42,105</td>
                                        <td>5m 14s</td>
                                        <td class="text-end pe-4 fw-black text-danger">+$125.00</td>
                                    </tr>
                                    <tr>
                                        <td class="ps-4">
                                            <div class="fw-bold">The Future of AI in Modern Newsrooms</div>
                                            <div class="x-small text-muted text-uppercase">Technology • Published 5d ago</div>
                                        </td>
                                        <td><span class="badge bg-dark rounded-0 px-2">STABLE</span></td>
                                        <td class="fw-bold">18,400</td>
                                        <td>3m 45s</td>
                                        <td class="text-end pe-4 fw-black text-danger">+$45.20</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </main>
        <style>
            .x-small { font-size: 0.65rem; }
        </style>
    `;
}