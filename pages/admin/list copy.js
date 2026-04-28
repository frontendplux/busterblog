export function adminPostList() {
    return /*html*/`
        <header class="bg-dark text-white py-4 border-bottom border-danger border-5">
            <div class="container-fluid px-lg-5 d-flex justify-content-between align-items-center">
                <div>
                    <h5 class="text-danger fw-black text-uppercase small mb-1">Editorial Control</h5>
                    <h1 class="h3 fw-black text-uppercase m-0">Article <span class="text-danger">Queue</span></h1>
                </div>
                <div class="d-flex gap-3">
                    <div class="bg-white text-dark px-3 py-2 shadow-sm">
                        <span class="x-small fw-black text-uppercase d-block text-muted">Pending Review</span>
                        <span class="h4 fw-black mb-0">12</span>
                    </div>
                    <div class="bg-white text-dark px-3 py-2 shadow-sm">
                        <span class="x-small fw-black text-uppercase d-block text-muted">Flagged</span>
                        <span class="h4 fw-black mb-0 text-danger">03</span>
                    </div>
                </div>
            </div>
        </header>

        <main class="container-fluid px-lg-5 py-5 bg-light min-vh-100">
            <div class="row g-3 mb-4 align-items-center">
                <div class="col-md-4">
                    <div class="input-group border shadow-sm">
                        <span class="input-group-text bg-white border-0"><i class="bi bi-search"></i></span>
                        <input type="text" class="form-control border-0 py-2 shadow-none" placeholder="Search by headline or author...">
                    </div>
                </div>
                <div class="col-md-8">
                    <div class="d-flex gap-2 justify-content-md-end">
                        <select class="form-select rounded-0 border-dark-subtle w-auto small fw-bold text-uppercase">
                            <option>Bulk Actions</option>
                            <option>Approve Selected</option>
                            <option>Reject Selected</option>
                            <option>Delete Selected</option>
                        </select>
                        <button class="btn btn-dark rounded-0 fw-bold text-uppercase px-4">Apply</button>
                    </div>
                </div>
            </div>

            <div class="card border-0 shadow-sm rounded-0">
                <div class="table-responsive">
                    <table class="table table-hover align-middle mb-0">
                        <thead class="table-dark small text-uppercase">
                            <tr>
                                <th class="ps-4" style="width: 40px;">
                                    <input type="checkbox" class="form-check-input border-secondary shadow-none">
                                </th>
                                <th>Headline & Category</th>
                                <th>Author</th>
                                <th>Submitted</th>
                                <th>Status</th>
                                <th class="text-end pe-4">Action</th>
                            </tr>
                        </thead>
                        <tbody class="bg-white">
                            <tr class="table-warning border-start border-4 border-warning">
                                <td class="ps-4"><input type="checkbox" class="form-check-input border-dark shadow-none"></td>
                                <td>
                                    <div class="fw-bold text-dark mb-1">Breaking: Major Tech Merger Announced in Silicon Valley</div>
                                    <span class="badge bg-dark rounded-0 x-small text-uppercase">Technology</span>
                                    <span class="ms-2 x-small text-danger fw-black"><i class="bi bi-lightning-fill"></i> BREAKING</span>
                                </td>
                                <td>
                                    <div class="small fw-bold">David Goldman</div>
                                    <div class="x-small text-muted">ID: #4421</div>
                                </td>
                                <td class="small fw-bold text-muted">2 Mins Ago</td>
                                <td><span class="badge bg-warning text-dark rounded-0 px-3">PENDING</span></td>
                                <td class="text-end pe-4">
                                    <div class="btn-group shadow-sm">
                                        <button class="btn btn-success btn-sm rounded-0 px-3"><i class="bi bi-check-lg"></i></button>
                                        <button class="btn btn-danger btn-sm rounded-0 px-3"><i class="bi bi-x-lg"></i></button>
                                        <button class="btn btn-light btn-sm border rounded-0 px-3"><i class="bi bi-eye"></i></button>
                                    </div>
                                </td>
                            </tr>

                            <tr>
                                <td class="ps-4"><input type="checkbox" class="form-check-input border-dark shadow-none"></td>
                                <td>
                                    <div class="fw-bold text-dark mb-1">How 2026 Climate Goals are Shaping Urban Design</div>
                                    <span class="badge bg-secondary rounded-0 x-small text-uppercase">World</span>
                                </td>
                                <td>
                                    <div class="small fw-bold">Sarah Jenkins</div>
                                    <div class="x-small text-muted">ID: #8832</div>
                                </td>
                                <td class="small fw-bold text-muted">45 Mins Ago</td>
                                <td><span class="badge bg-warning text-dark rounded-0 px-3">PENDING</span></td>
                                <td class="text-end pe-4">
                                    <div class="btn-group">
                                        <button class="btn btn-success btn-sm rounded-0 px-3"><i class="bi bi-check-lg"></i></button>
                                        <button class="btn btn-danger btn-sm rounded-0 px-3"><i class="bi bi-x-lg"></i></button>
                                        <button class="btn btn-light btn-sm border rounded-0 px-3"><i class="bi bi-eye"></i></button>
                                    </div>
                                </td>
                            </tr>

                            <tr class="opacity-75">
                                <td class="ps-4"><input type="checkbox" class="form-check-input border-dark shadow-none"></td>
                                <td>
                                    <div class="fw-bold text-dark mb-1">Market Analysis: The Decline of Traditional Retail</div>
                                    <span class="badge bg-secondary rounded-0 x-small text-uppercase">Business</span>
                                </td>
                                <td>
                                    <div class="small fw-bold">Robert Strauss</div>
                                    <div class="x-small text-muted">ID: #1021</div>
                                </td>
                                <td class="small fw-bold text-muted">5 Hours Ago</td>
                                <td><span class="badge bg-success rounded-0 px-3">PUBLISHED</span></td>
                                <td class="text-end pe-4">
                                    <button class="btn btn-sm btn-outline-dark rounded-0 fw-bold text-uppercase">Retract</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                
                <div class="card-footer bg-white border-top-0 py-3">
                    <div class="d-flex justify-content-between align-items-center">
                        <span class="x-small fw-bold text-muted text-uppercase">Showing 1 to 10 of 142 submissions</span>
                        <nav>
                            <ul class="pagination pagination-sm m-0">
                                <li class="page-item"><a class="page-link rounded-0 border-dark text-dark px-3" href="#">Prev</a></li>
                                <li class="page-item active"><a class="page-link rounded-0 bg-dark border-dark px-3" href="#">1</a></li>
                                <li class="page-item"><a class="page-link rounded-0 border-dark text-dark px-3" href="#">Next</a></li>
                            </ul>
                        </nav>
                    </div>
                </div>
            </div>
        </main>

        <style>
            .x-small { font-size: 0.65rem; }
            .fw-black { font-weight: 900; }
            .table-hover tbody tr:hover { background-color: #fff9e6; transition: 0.2s; }
            .badge { letter-spacing: 0.5px; }
        </style>
    `;
}