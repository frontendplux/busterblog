export function createPostds() {
    return /*html*/`
        <div class="bg-white border-bottom py-3 mb-4">
            <div class="container-fluid px-lg-5 d-flex justify-content-between align-items-center">
                <nav aria-label="breadcrumb">
                    <ol class="breadcrumb mb-0 small fw-bold text-uppercase">
                        <li class="breadcrumb-item"><a href="#" class="text-danger text-decoration-none">Dashboard</a></li>
                        <li class="breadcrumb-item active">New Story</li>
                    </ol>
                </nav>
                <div class="d-flex gap-2">
                    <button class="btn btn-outline-dark btn-sm rounded-0 fw-bold text-uppercase px-3">Save Draft</button>
                    <button class="btn btn-danger btn-sm rounded-0 fw-bold text-uppercase px-3">Preview</button>
                </div>
            </div>
        </div>

        <main class="container-fluid px-lg-5 pb-5">
            <div class="row g-4">
                <div class="col-lg-8">
                    <div class="card border-0 shadow-sm rounded-0">
                        <div class="card-body p-4 p-md-5">
                            <div class="mb-4">
                                <label class="small fw-black text-uppercase text-muted mb-2">Headline</label>
                                <textarea class="form-control rounded-0 border-0 border-bottom border-dark fs-2 fw-black p-0 shadow-none" 
                                          rows="2" placeholder="The headline goes here..." 
                                          style="resize: none;"></textarea>
                                <div class="form-text text-end x-small fw-bold">0 / 110 CHARACTERS</div>
                            </div>

                            <div class="mb-5">
                                <label class="small fw-black text-uppercase text-muted mb-2">Sub-headline (Excerpt)</label>
                                <textarea class="form-control rounded-0 border-light-subtle bg-light small" 
                                          rows="3" placeholder="A brief summary for the homepage..."></textarea>
                            </div>

                            <div class="d-flex gap-2 mb-2 bg-light border p-2">
                                <button class="btn btn-sm btn-white border shadow-sm"><i class="bi bi-type-bold"></i></button>
                                <button class="btn btn-sm btn-white border shadow-sm"><i class="bi bi-type-italic"></i></button>
                                <button class="btn btn-sm btn-white border shadow-sm"><i class="bi bi-link-45deg"></i></button>
                                <button class="btn btn-sm btn-white border shadow-sm"><i class="bi bi-quote"></i></button>
                                <button class="btn btn-sm btn-white border shadow-sm"><i class="bi bi-list-ul"></i></button>
                                <div class="vr mx-2"></div>
                                <button class="btn btn-sm btn-white border shadow-sm"><i class="bi bi-image"></i> Add Media</button>
                            </div>

                            <div class="mb-4">
                                <textarea class="form-control rounded-0 border-0 shadow-none fs-5" 
                                          style="min-height: 500px;" 
                                          placeholder="Start your story..."></textarea>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="col-lg-4">
                    <div class="position-sticky" style="top: 2rem;">
                        
                        <div class="card border-0 shadow-sm rounded-0 mb-4">
                            <div class="card-header bg-dark text-white py-3">
                                <h6 class="fw-black text-uppercase m-0 small">Featured Media</h6>
                            </div>
                            <div class="card-body">
                                <div class="border border-2 border-dashed d-flex flex-column align-items-center justify-content-center p-4 text-muted" 
                                     style="min-height: 200px; border-style: dashed !important;">
                                    <i class="bi bi-cloud-arrow-up fs-1 mb-2"></i>
                                    <p class="small fw-bold mb-0">Click to upload image</p>
                                    <span class="x-small">Recommended: 1600 x 900px</span>
                                </div>
                                <input type="text" class="form-control form-control-sm rounded-0 mt-3" placeholder="Image Credit / Caption">
                            </div>
                        </div>

                        <div class="card border-0 shadow-sm rounded-0 mb-4">
                            <div class="card-header bg-white border-bottom border-3 border-danger py-3">
                                <h6 class="fw-black text-uppercase m-0 small">Story Settings</h6>
                            </div>
                            <div class="card-body">
                                <div class="mb-3">
                                    <label class="x-small fw-black text-uppercase text-muted d-block mb-1">Primary Category</label>
                                    <select class="form-select form-select-sm rounded-0 border-dark">
                                        <option>Select Category</option>
                                        <option>World</option>
                                        <option>Politics</option>
                                        <option>Business</option>
                                        <option>Tech</option>
                                    </select>
                                </div>
                                <div class="mb-3">
                                    <label class="x-small fw-black text-uppercase text-muted d-block mb-1">Tags (Comma separated)</label>
                                    <input type="text" class="form-control form-control-sm rounded-0 border-dark" placeholder="e.g. Economy, Trade, Breaking">
                                </div>
                                <div class="form-check form-switch mb-3">
                                    <input class="form-check-input rounded-0" type="checkbox" id="breakingSwitch">
                                    <label class="form-check-label small fw-bold" for="breakingSwitch">Mark as Breaking News</label>
                                </div>
                                <hr>
                                <div class="d-grid">
                                    <button class="btn btn-danger rounded-0 py-3 fw-black text-uppercase shadow">Submit to Editor</button>
                                    <p class="x-small text-center text-muted mt-3 italic">
                                        Submitting will lock the story for review. <br>Approved stories earn <strong>$5.00</strong>.
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </main>

        <style>
            .border-dashed { border: 2px dashed #dee2e6 !important; }
            .x-small { font-size: 0.65rem; }
            .fw-black { font-weight: 900; }
            .form-control:focus { border-color: #000; }
        </style>
    `;
}