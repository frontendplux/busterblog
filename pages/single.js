import { company, formatNewsDate, SEO } from "../module.js";
import header, { footer } from "./headers.js";

export async function Read(slug) {
    // 1. Fetch Single Article Data
    const res = await fetch(company.server, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            action: 'fetch_post',
            slug: slug
        })
    })
    .then(res => res.text())
    const response = JSON.parse(res);
    

    if (!response.success) {
        return `${header()}
            <main class="container py-5 text-center">
                <h2 class="fw-bold">404</h2>
                <p>Article not found or has been removed.</p>
                <a href="/" class="btn btn-dark rounded-pill">Back to Home</a>
            </main>
        ${footer()}`;
    }

    const article = response.data;
    const related = response.data.related || [];
    const categories = response.categories || [];

        SEO({
        title: company.name + ' | ' + article.title,
        description: company.name + ': ' + article.description,
        keywords:company.name+', '+ article.keywords,
        image: `/uploads/${article.thumbnail}`,
        url: window.location.href
    });

    return /*html*/`
        ${header({ category: categories })}

        <main class="container px-lg-5 mt-5">
            <div class="row g-5">
                <div class="col-lg-8">
                    
                    <nav aria-label="breadcrumb" class="mb-3">
                        <ol class="breadcrumb small text-uppercase fw-bold">
                            <li class="breadcrumb-item"><a href="/" class="text-decoration-none text-muted">Home</a></li>
                            <li class="breadcrumb-item active text-danger" aria-current="page">${article.category}</li>
                        </ol>
                    </nav>

                    <h1 class="display-5 fw-black text-dark mb-4" style="line-height: 1.1;">
                        ${article.title}
                    </h1>

                    <div class="d-flex align-items-center mb-4 py-3 border-top border-bottom border-light">
                        <img src="/uploads/${article.profile_pic_url ?? 'default-profile.jpg'}" 
                             class="rounded-circle me-3" width="50" height="50" alt="Author">
                        <div>
                            <p class="mb-0 fw-bold">By ${article.firstname} ${article.lastname}</p>
                            <small class="text-muted">${formatNewsDate(article.created_at)} • 5 min read</small>
                        </div>
                        <div class="ms-auto d-flex gap-2">
                            <button class="btn btn-light btn-sm rounded-circle" onclick="window.print()"><i class="bi bi-printer"></i></button>
                            <button class="btn btn-light btn-sm rounded-circle" id="shareBtn"><i class="bi bi-share"></i></button>
                        </div>
                    </div>

                    <figure class="mb-5">
                        <img src="/uploads/${article.thumbnail}" class="img-fluid w-100 rounded-2 shadow-sm" alt="${article.title}">
                        ${article.caption ? `<figcaption class="text-center small text-muted mt-2">${article.caption}</figcaption>` : ''}
                    </figure>

                    <article class="article-content fs-5 text-secondary mb-5" style="line-height: 1.8;">
                        ${article.content}
                    </article>

                    <hr class="my-5">

                    <h4 class="fw-bold mb-4">Related Stories</h4>
                    <div class="row g-4">
                        ${related.slice(0, 3).map(item => `
                            <div class="col-md-4">
                                <a href="/${item.slug}" class="text-decoration-none">
                                    <img src="/uploads/${item.thumbnail}" class="img-fluid rounded-3 mb-2" style="height: 120px; width: 100%; object-fit: cover;">
                                    <h6 class="text-dark fw-bold small line-clamp-2">${item.title}</h6>
                                </a>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="col-lg-4">
                    <div class="sticky-aside">
                        <div class="card border-0 bg-light rounded-4 p-4 mb-4">
                            <h5 class="fw-bold mb-3">Newsletter</h5>
                            <p class="small text-muted">Get the latest updates from ${company.name} delivered to your inbox.</p>
                            <input type="email" class="form-control mb-2" placeholder="Email Address">
                            <button class="btn btn-dark w-100 fw-bold">Subscribe</button>
                        </div>

                        <div class="border-top border-4 border-dark pt-2 mb-4">
                            <h4 class="fw-black text-uppercase fs-5">Trending in ${article.category}</h4>
                        </div>

                        ${related.map(item => `
                            <a href="/${item.slug}" class="d-flex align-items-start mb-3 text-decoration-none group">
                                <div class="me-3">
                                    <h2 class="text-light fw-black mb-0" style="font-size: 2rem; opacity: 0.5;">0${related.indexOf(item) + 1}</h2>
                                </div>
                                <div>
                                    <h6 class="text-dark fw-bold mb-1 small">${item.title}</h6>
                                    <span class="text-muted extra-small">${formatNewsDate(item.created_at)}</span>
                                </div>
                            </a>
                        `).join('')}
                    </div>
                </div>
            </div>
        </main>

        <style>
            .fw-black { font-weight: 900; }
            .sticky-aside { position: sticky; top: 100px; }
            .article-content p { margin-bottom: 1.5rem; }
            .extra-small { font-size: 0.75rem; }
            .line-clamp-2 {
                display: -webkit-box;
                -webkit-line-clamp: 2;
                -webkit-box-orient: vertical;
                overflow: hidden;
            }
        </style>
        ${footer()}
    `;
}

export function readFunction() {
    // Handle Share functionality
    const shareBtn = document.querySelector('#shareBtn');
    if (shareBtn) {
        shareBtn.addEventListener('click', () => {
            if (navigator.share) {
                navigator.share({
                    title: document.title,
                    url: window.location.href
                });
            } else {
                alert('URL copied to clipboard!');
                navigator.clipboard.writeText(window.location.href);
            }
        });
    }
}