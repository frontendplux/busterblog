export function adminCategoryManager() {
    return /*html*/`
        <header class="bg-dark text-white py-4 border-bottom border-danger border-5">
            <div class="container-fluid px-lg-5 d-flex justify-content-between align-items-center">
                <span class="bi bi-arrow-left text-decoration-none text-white fs-3" onclick="window.history.back()"></span>
                <button class="btn btn-danger rounded-0 fw-bold text-uppercase px-4">
                    <i class="bi bi-plus-lg me-2"></i> New Category
                </button>
            </div>
        </header>

        <main class="container-fluid px-lg-5 py-5 bg-light min-vh-100">
            <div class="row g-4">
                
                <div class="col-lg-8">
                    <div class="card border-0 shadow-sm rounded-0">
                        <div class="table-responsive">
                            <table class="table table-hover align-middle mb-0">
                                <thead class="table-dark small text-uppercase">
                                    <tr>
                                        <th class="ps-4">Section Name</th>
                                        <th>Slug</th>
                                        <th>Post Count</th>
                                        <th>Brand Color</th>
                                        <th class="text-end pe-4">Actions</th>
                                    </tr>
                                </thead>
                                <tbody class="bg-white">
                                    <tr>
                                        <td class="ps-4">
                                            <div class="fw-black text-uppercase h6 mb-0">World</div>
                                            <span class="x-small text-muted fw-bold">Primary Global News</span>
                                        </td>
                                        <td><code>/world</code></td>
                                        <td class="fw-bold">1,420</td>
                                        <td>
                                            <span class="d-inline-block rounded-circle" style="width: 20px; height: 20px; background-color: #CC0000; border: 1px solid #000;"></span>
                                            <span class="ms-2 small text-muted">#CC0000</span>
                                        </td>
                                        <td class="text-end pe-4">
                                            <button class="btn btn-sm btn-outline-dark rounded-0 px-3 fw-bold">EDIT</button>
                                            <button class="btn btn-sm btn-link text-danger ms-2"><i class="bi bi-trash"></i></button>
                                        </td>
                                    </tr>

                                    <tr>
                                        <td class="ps-4">
                                            <div class="fw-black text-uppercase h6 mb-0">Politics</div>
                                            <span class="x-small text-muted fw-bold">Government & Elections</span>
                                        </td>
                                        <td><code>/politics</code></td>
                                        <td class="fw-bold">840</td>
                                        <td>
                                            <span class="d-inline-block rounded-circle" style="width: 20px; height: 20px; background-color: #000000; border: 1px solid #000;"></span>
                                            <span class="ms-2 small text-muted">#000000</span>
                                        </td>
                                        <td class="text-end pe-4">
                                            <button class="btn btn-sm btn-outline-dark rounded-0 px-3 fw-bold">EDIT</button>
                                            <button class="btn btn-sm btn-link text-danger ms-2"><i class="bi bi-trash"></i></button>
                                        </td>
                                    </tr>

                                    <tr>
                                        <td class="ps-4">
                                            <div class="fw-black text-uppercase h6 mb-0">Tech</div>
                                            <span class="x-small text-muted fw-bold">Digital & Future</span>
                                        </td>
                                        <td><code>/tech</code></td>
                                        <td class="fw-bold">512</td>
                                        <td>
                                            <span class="d-inline-block rounded-circle" style="width: 20px; height: 20px; background-color: #336699; border: 1px solid #000;"></span>
                                            <span class="ms-2 small text-muted">#336699</span>
                                        </td>
                                        <td class="text-end pe-4">
                                            <button class="btn btn-sm btn-outline-dark rounded-0 px-3 fw-bold">EDIT</button>
                                            <button class="btn btn-sm btn-link text-danger ms-2"><i class="bi bi-trash"></i></button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4">
                    <div class="card border-0 shadow-sm rounded-0 position-sticky" style="top: 2rem;">
                        <div class="card-header bg-white border-bottom border-3 border-danger py-3">
                            <h6 class="fw-black text-uppercase m-0 small">Create / Update Category</h6>
                        </div>
                        <div class="card-body">
                            <form>
                                <div class="mb-3">
                                    <label class="x-small fw-black text-uppercase text-muted mb-1">Section Title</label>
                                    <input type="text" class="form-control rounded-0 border-dark shadow-none fw-bold" placeholder="e.g. Entertainment">
                                </div>
                                <div class="mb-3">
                                    <label class="x-small fw-black text-uppercase text-muted mb-1">URL Slug</label>
                                    <div class="input-group">
                                        <span class="input-group-text bg-light rounded-0 border-dark small">/</span>
                                        <input type="text" class="form-control rounded-0 border-dark shadow-none" placeholder="entertainment">
                                    </div>
                                </div>
                                <div class="mb-3">
                                    <label class="x-small fw-black text-uppercase text-muted mb-1">Brand Color (HEX)</label>
                                    <div class="d-flex gap-2">
                                        <input type="color" class="form-control form-control-color border-dark rounded-0 shadow-none" value="#CC0000" title="Choose color">
                                        <input type="text" class="form-control rounded-0 border-dark shadow-none" value="#CC0000">
                                    </div>
                                </div>
                                <div class="mb-4">
                                    <label class="x-small fw-black text-uppercase text-muted mb-1">Short Description</label>
                                    <textarea class="form-control rounded-0 border-dark shadow-none small" rows="3"></textarea>
                                </div>
                                <div class="d-grid gap-2">
                                    <button type="submit" class="btn btn-dark rounded-0 py-2 fw-bold text-uppercase">Update Section</button>
                                    <button type="button" class="btn btn-link text-muted small fw-bold text-decoration-none">Clear Form</button>
                                </div>
                            </form>
                        </div>
                        <div class="card-footer bg-light x-small text-muted py-3">
                            <i class="bi bi-info-circle me-1"></i> Changes to brand colors will reflect instantly on the public section index.
                        </div>
                    </div>
                </div>

            </div>
        </main>

        <style>
            .fw-black { font-weight: 900; }
            .x-small { font-size: 0.65rem; }
            code { background: #f8f9fa; padding: 2px 5px; color: #d63384; font-size: 0.85em; }
            .form-control-color { width: 50px; }
        </style>
    `;
}