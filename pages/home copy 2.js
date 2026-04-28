import { company } from "../module.js";
import header, { footer } from "./headers.js";

export async function home(){
    const checkers = await fetch(company.server, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({action: 'home'})
    }).then(res => res.json()).catch(err => {
        console.error('Error fetching home data:', err);
        return {};
    });

 if (!checkers.success) {
    return `${header()}
        <main class="container py-5 text-center">
            <h4>Failed to load content</h4>
        </main>
    ${footer()}`;
}
    const articles = checkers.data?.blogs || [];
    const mostViewed = checkers.data?.most_viewed || [];
    const categories = checkers.data?.categories || [];
   
   if (articles.length === 0) {
    return `${header()}
        <main class="container py-5 text-center">
            <h4>No articles available</h4>
        </main>
    ${footer()}`;
}
    return /*html*/`
        ${header()}
        <div class="border-bottom border-light shadow-sm">
            <div class="container px-lg-5 py-2 d-flex align-items-center">
                <span class="text-danger fw-bold me-2 small d-flex gap-2 align-items-center"><span class="d-inline-block bg-danger rounded-circle me-1" style="width:8px; height:8px;"></span>&nbsp;LIVE&nbsp;UPDATES</span>
                <marquee class="w-100"><a href="#" class="text-dark text-decoration-none small fw-bold text-truncate">Global markets react to new climate policy; Central banks signal interest rate hold.</a></marquee>
            </div>
        </div>

<div class="bg-light border-bottom py-2 d-none d-md-block">
    <div class="container px-lg-5">
        <div class="d-flex justify-content-between align-items-center small fw-bold">
            <div class="d-flex gap-4">
                <span>S&P 500 <span class="text-success">+1.24% <i class="bi bi-caret-up-fill"></i></span></span>
                <span>Nasdaq <span class="text-success">+0.85% <i class="bi bi-caret-up-fill"></i></span></span>
                <span>Crude Oil <span class="text-danger">-2.10% <i class="bi bi-caret-down-fill"></i></span></span>
                <span>Bitcoin <span class="text-success">+4.56% <i class="bi bi-caret-up-fill"></i></span></span>
            </div>
            <div class="text-muted">Markets Archive</div>
        </div>
    </div>
</div>

        <main class="container px-lg-5 mt-4">
            <div class="row g-4">
                <div class="col-xl-8 col-lg-7">
                   <a href="/${articles[0].slug}" class="position-relative mb-4">
                        <img src="/uploads/${articles[0].image}" class="img-fluid w-100 shadow-sm" alt="Feature">
                        <div class="mt-3">
                            <h1 class="display-6 fw-bold text-dark mb-2" style="line-height: 1;">${articles[0].title}</h1>
                            <p class="lead text-secondary mb-3">${articles[0].description}</p>

                            <div class="d-flex align-items-center pb-3 border-bottom border-secondary-subtle">
                                <img src="https://i.pravatar.cc/150?u=4" class="rounded-circle me-2" width="32" height="32">
                                <span class="small fw-bold me-2">By ${articles[0].author},</span>
                                <span class="small text-muted text-uppercase">${articles[0].source}</span>
                                <span class="ms-auto small text-muted">Updated ${articles[0].updated}</span>
                            </div>
                        </div>
                    </a>

                    ${articles.slice(1).map((article) => `
                        <div class="row g-3 mb-4">
                            <div class="col-md-4 col-12">
                                <img src="/uploads/${article.image}" class="img-fluid" alt="...">
                            </div>
                            <div class="col-md-8 col-12">
                                <h6 class="fw-bold mb-1"><a href="/${article.slug}" class="text-dark text-decoration-none">${article.title}</a></h6>
                                <p>${article.description}</p>
                                <div class="d-flex align-items-center pb-3 border-bottom border-secondary-subtle">
                                    <img src="https://i.pravatar.cc/150?u=4" class="rounded-circle me-2" width="32" height="32">
                                    <span class="small fw-bold me-2">By ${article.author},</span>
                                    <span class="small text-muted text-uppercase">${article.source}</span>
                                    <span class="ms-auto small text-muted">Updated ${article.updated}</span>
                                </div>
                            </div>
                        </div>`).join('')}
                </div>

                <div class="col-xl-4 col-lg-5">
                  <div class="sticky-aside">
                    <div class="border-top border-4 border-danger pt-2 mb-4">
                        <h4 class="fw-black text-uppercase fs-5">Most viewed</h4>
                    </div>

                    <div class="list-group list-group-flush">
                        
                    ${mostViewed.slice(0, 5).map((article) => `
                            <div class="list-group-item px-0 py-3 border-secondary-subtle bg-transparent">
                                <div class="row g-0">
                                    <div class="col-4">
                                        <img src="/uploads/${article.image}" class="img-fluid" alt="${article.title}">
                                    </div>
                                    <div class="col-8 ps-3">
                                        <h6 class="fw-bold mb-1">${article.title}</h6>
                                        <span class="text-danger small fw-bold text-uppercase">${article.source}</span>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>

                    <div class="bg-light p-3 mt-4">
                        <p class="text-center text-muted x-small text-uppercase mb-2" style="font-size: 0.7rem;">Paid Partner Content</p>
                        <img src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=400&q=80" class="img-fluid mb-2">
                        <h6 class="fw-bold">How these mortgage rates could save you thousands this year</h6>
                    </div>
                    </div>
                </div>
            </div>


        </main>
        <style>
            .sticky-aside {
                position: sticky;
                top: 80px;
            }
        </style>

${footer()}
 `
}

