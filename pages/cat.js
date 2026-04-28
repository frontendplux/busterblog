import { company, formatNewsDate, SEO } from "../module.js";
import header, { footer } from "./headers.js";

export async function Category(slug) {
    const res = await fetch(company.server, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            action: 'category',
            category: slug,
            offset: 0,
            limit: 10
        })
    })
    .then(res => res.json())
    console.log(res);
    

    if (!res.success) {
        return `${header()}
            <main class="container py-5 text-center">
                <h4 class="text-muted">Unable to load category content</h4>
                <a href="/" class="btn btn-dark mt-3 rounded-pill">Return Home</a>
            </main>
        ${footer()}`;
    }

    const articles = res.data?.blogs || [];
    const categoryInfo = res.data?.category_info || { name: slug };
    const categories = res.data?.categories || [];

    SEO({
        title: company.name + ' | ' + categoryInfo.name,
        description: company.name + ': Latest news and updates in ' + categoryInfo.name,
        image: `/uploads/${articles[0]?.thumbnail ?? 'default.jpg'}`,
        url: window.location.href
    });

    return /*html*/`
        ${header({ category: categories })}

        <div class="bg-dark text-white py-5 mb-5">
            <div class="container px-lg-5">
                <div class="row align-items-center">
                    <div class="col-md-8">
                        <h6 class="text-success fw-bold text-uppercase mb-2" style="letter-spacing: 2px;">Browsing Category</h6>
                        <h1 class="display-4 fw-black text-capitalize">${categoryInfo.name}</h1>
                        <p class="lead opacity-75 mb-0">The latest stories and updates regarding ${categoryInfo.name}.</p>
                    </div>
                </div>
            </div>
        </div>

        <main class="container px-lg-5">
            <div class="row g-4">
                <div class="col-xl-8 col-lg-7" id="categoryArticles">
                    ${articles.length > 0 ? articles.map(article => `
                        <div class="row g-3 mb-5 article-item">
                            <div class="col-md-5">
                                <div class="overflow-hidden rounded-3">
                                    <img src="/uploads/${article.thumbnail ?? 'default.jpg'}" 
                                         class="img-fluid hover-zoom" 
                                         alt="${article.title}"
                                         style="transition: transform 0.3s ease;">
                                </div>
                            </div>
                            <div class="col-md-7">
                                <h3 class="fw-bold mb-2">
                                    <a href="/${article.slug}" class="text-dark text-decoration-none">${article.title}</a>
                                </h3>
                                <p class="text-secondary small mb-3">${article.description}</p>
                                <div class="d-flex align-items-center mt-auto">
                                    <img src="/uploads/${article.profile_pic_url ?? 'default-profile.jpg'}" 
                                         class="rounded-circle me-2" width="24" height="24">
                                    <span class="extra-small fw-bold me-2">${article.firstname} ${article.lastname}</span>
                                    <span class="extra-small text-muted ms-auto">${formatNewsDate(article.created_at)}</span>
                                </div>
                            </div>
                        </div>
                    `).join('') : `
                        <div class="text-center py-5">
                            <i class="bi bi-folder2-open display-1 text-light"></i>
                            <p class="text-muted mt-3">No articles found in this category yet.</p>
                        </div>
                    `}

                    ${articles.length >= 10 ? `
                        <button id="loadMoreCategory" data-category="${slug}" class="btn btn-outline-dark w-100 py-3 rounded-pill fw-bold mt-4">
                            Explore More in ${categoryInfo.name}
                        </button>
                    ` : ''}
                </div>

                <div class="col-xl-4 col-lg-5">
                    <div class="sticky-aside">
                        <div class="border-top border-4 border-success pt-2 mb-4">
                            <h4 class="fw-black text-uppercase fs-5">Other Categories</h4>
                        </div>
                        <div class="d-flex flex-wrap gap-2">
                            ${categories.map(cat => `
                                <a href="/category/${cat.slug}" class="btn btn-light btn-sm rounded-pill px-3 border text-capitalize">
                                    ${cat.name}
                                </a>
                            `).join('')}
                        </div>

                        <div class="mt-5 p-4 bg-light rounded-4">
                            <h5 class="fw-bold">Stay Updated</h5>
                            <p class="small text-muted">Never miss a story in ${categoryInfo.name}. Follow our daily updates.</p>
                            <div class="d-flex gap-2">
                                <a href="${company.social_space.twitter}" class="btn btn-dark btn-sm rounded-circle"><i class="bi bi-twitter-x"></i></a>
                                <a href="${company.social_space.facebook}" class="btn btn-dark btn-sm rounded-circle"><i class="bi bi-facebook"></i></a>
                                <a href="${company.social_space.instagram}" class="btn btn-dark btn-sm rounded-circle"><i class="bi bi-instagram"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>

        <style>
            .fw-black { font-weight: 900; }
            .extra-small { font-size: 0.75rem; }
            .sticky-aside { position: sticky; top: 100px; }
            .hover-zoom:hover { transform: scale(1.05); }
            .article-item { border-bottom: 1px solid #eee; padding-bottom: 2rem; }
            .article-item:last-child { border-bottom: none; }
        </style>

        ${footer()}
    `;
}

export function categoryFunction() {
    let offset = 10;
    const limit = 10;
    let loading = false;

    document.addEventListener("click", async (e) => {
        if (e.target.id === "loadMoreCategory") {
            if (loading) return;
            
            const btn = e.target;
            const slug = btn.getAttribute('data-category');
            loading = true;
            btn.innerText = "Searching for more...";

            try {
                const res = await fetch(company.server, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        action: 'category',
                        category: slug,
                        offset,
                        limit
                    })
                });

                const result = await res.json();
                const container = document.querySelector("#categoryArticles");
                const newArticles = result.data.blogs || [];

                if (newArticles.length > 0) {
                    const html = newArticles.map(article => `
                         <div class="row g-3 mb-5 article-item animate-in">
                            <div class="col-md-5">
                                <img src="/uploads/${article.thumbnail ?? 'default.jpg'}" class="img-fluid rounded-3">
                            </div>
                            <div class="col-md-7">
                                <h3 class="fw-bold mb-2">
                                    <a href="/${article.slug}" class="text-dark text-decoration-none">${article.title}</a>
                                </h3>
                                <p class="text-secondary small mb-3">${article.description}</p>
                            </div>
                        </div>
                    `).join('');
                    
                    const temp = document.createElement('div');
                    temp.innerHTML = html;
                    [...temp.children].forEach(el => btn.before(el));
                    
                    offset += limit;
                }

                if (newArticles.length < limit) {
                    btn.remove();
                } else {
                    btn.innerText = `Explore More in ${slug}`;
                }
            } catch (err) {
                btn.innerText = "Error loading more";
            } finally {
                loading = false;
            }
        }
    });
}