export function authorProfile(authorName = "Sarah Jenkins") {
    return /*html*/`
        <section class="bg-light border-bottom py-5">
            <div class="container-fluid px-lg-5">
                <div class="row align-items-center">
                    <div class="col-md-auto text-center mb-4 mb-md-0">
                        <img src="https://i.pravatar.cc/150?u=4" 
                             class="rounded-circle border border-4 border-white shadow" 
                             width="180" height="180" alt="${authorName}">
                    </div>
                    <div class="col-md ps-md-5">
                        <div class="d-flex align-items-center mb-2">
                            <h1 class="fw-black text-uppercase m-0 me-3">${authorName}</h1>
                            <span class="badge bg-danger rounded-0 px-3 py-2 fw-bold small">CORRESPONDENT</span>
                        </div>
                        <p class="lead fw-bold text-dark mb-2">Senior Business & Technology Reporter, CNN</p>
                        <p class="text-secondary mb-4" style="max-width: 700px;">
                            Sarah Jenkins covers the intersection of global markets and emerging technology. 
                            Prior to joining the network in 2018, she spent a decade reporting from London and Hong Kong 
                            on digital migration and economic policy.
                        </p>
                        <div class="d-flex gap-3">
                            <a href="#" class="btn btn-dark rounded-0 px-4 fw-bold small text-uppercase">Follow</a>
                            <div class="d-flex align-items-center gap-3 ms-3">
                                <a href="#" class="text-dark"><i class="bi bi-twitter-x"></i></a>
                                <a href="#" class="text-dark"><i class="bi bi-linkedin"></i></a>
                                <a href="#" class="text-dark"><i class="bi bi-envelope"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <div class="bg-white border-bottom py-3">
            <div class="container-fluid px-lg-5">
                <div class="d-flex gap-5 text-uppercase small fw-black">
                    <div><span class="text-danger">842</span> Articles</div>
                    <div><span class="text-danger">12</span> Special Reports</div>
                    <div><span class="text-danger">2018</span> Joined CNN</div>
                </div>
            </div>
        </div>

        <main class="container-fluid px-lg-5 mt-5">
            <div class="row g-5">
                <div class="col-lg-8">
                    <h4 class="fw-black text-uppercase border-bottom border-3 border-dark pb-2 mb-4">Latest from ${authorName}</h4>
                    
                    <article class="row mb-5 g-4">
                        <div class="col-md-4">
                            <div class="ratio ratio-16x9 ratio-md-4x3">
                                <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80" 
                                     class="img-fluid object-fit-cover shadow-sm" alt="Tech">
                            </div>
                        </div>
                        <div class="col-md-8">
                            <span class="text-danger fw-bold x-small text-uppercase">Technology</span>
                            <h3 class="fw-bold my-2">
                                <a href="#" class="text-dark text-decoration-none">The semi-conductor shortage is finally over—but at what cost?</a>
                            </h3>
                            <p class="text-secondary small">As production ramp-ups across Asia reach full capacity, the global supply chain is facing a new, unexpected challenge: a surplus of legacy chips.</p>
                            <span class="text-muted x-small fw-bold text-uppercase">April 24, 2026</span>
                        </div>
                    </article>

                    <article class="row mb-5 g-4 pt-4 border-top border-secondary-subtle">
                        <div class="col-md-4">
                            <div class="ratio ratio-16x9 ratio-md-4x3">
                                <img src="https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&q=80" 
                                     class="img-fluid object-fit-cover shadow-sm" alt="Business">
                            </div>
                        </div>
                        <div class="col-md-8">
                            <span class="text-danger fw-bold x-small text-uppercase">Business</span>
                            <h3 class="fw-bold my-2">
                                <a href="#" class="text-dark text-decoration-none">Why decentralised finance (DeFi) is making a comeback in 2026.</a>
                            </h3>
                            <p class="text-secondary small">After years of regulatory scrutiny, new frameworks are providing the stability institutional investors have been waiting for.</p>
                            <span class="text-muted x-small fw-bold text-uppercase">April 20, 2026</span>
                        </div>
                    </article>

                    <div class="text-center py-4">
                        <button class="btn btn-outline-dark rounded-0 px-5 fw-bold text-uppercase">Show More Articles</button>
                    </div>
                </div>

                <div class="col-lg-4">
                    <div class="position-sticky" style="top: 2rem;">
                        <div class="border-top border-4 border-danger pt-3 mb-5">
                            <h4 class="fw-black text-uppercase fs-5">Featured Coverage</h4>
                            <div class="mt-3">
                                <div class="mb-4">
                                    <h6 class="fw-bold text-danger text-uppercase x-small">Series</h6>
                                    <h5 class="fw-bold small"><a href="#" class="text-dark text-decoration-none">The Silicon migration: A 5-part investigation into rural tech hubs.</a></h5>
                                </div>
                                <div class="mb-4">
                                    <h6 class="fw-bold text-danger text-uppercase x-small">Documentary</h6>
                                    <h5 class="fw-bold small"><a href="#" class="text-dark text-decoration-none">Watch: The Last Analog City — How a town in Oregon said no to the internet.</a></h5>
                                </div>
                            </div>
                        </div>

                        <div class="bg-white border p-4">
                            <h5 class="fw-black text-uppercase border-bottom pb-2 mb-3">Topics Covered</h5>
                            <div class="d-flex flex-wrap gap-2">
                                <span class="badge text-bg-light border rounded-0 text-uppercase">Crypto</span>
                                <span class="badge text-bg-light border rounded-0 text-uppercase">AI Ethics</span>
                                <span class="badge text-bg-light border rounded-0 text-uppercase">Global Markets</span>
                                <span class="badge text-bg-light border rounded-0 text-uppercase">Supply Chain</span>
                                <span class="badge text-bg-light border rounded-0 text-uppercase">Automation</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    `;
}