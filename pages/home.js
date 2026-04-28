import { company, formatNewsDate, SEO } from "../module.js";
import header, { footer } from "./headers.js";

export async function home(){

    const checkers = await fetch(company.server, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
    action: 'home',
    offset: 0,
    limit: 10
})
    })
    .then(res => res.json())
    .catch(err => {
        console.error('Error fetching home data:', err);
        return { success: false };
    });

    console.log(checkers);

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

    const first = articles[0];
    SEO({
    title: company.name + ' | ' + first.title,
    description: company.name + ': ' + first.description,
    image: `/uploads/${first.thumbnail}`,
    url: window.location.href
});

    return /*html*/`
        ${header({category: categories})}

        <div class="border-bottom border-light shadow-sm">
            <div class="container px-lg-5 py-2 d-flex align-items-center">
                <span class="text-danger fw-bold me-2 small d-flex gap-2 align-items-center">
                    <span class="d-inline-block bg-danger rounded-circle me-1" style="width:8px; height:8px;"></span>
                    LIVE&nbsp;UPDATES
                </span>
                <marquee class="w-100" scrollamount="5">
                    ${articles.slice(0, 10).map(article => `
                        <span class="me-5 pe-5">
                            <a href="/${article.slug}" class="text-dark text-decoration-none small fw-bold">
                              <span class="d-inline-block bg-danger rounded-circle me-1" style="width:8px; height:8px;"></span>  ${article.title}
                            </a>
                        </span>
                    `).join('')}
                </marquee>
            </div>
        </div>

        <main class="container px-lg-5 mt-4">
            <div class="row g-4">

                <div class="col-xl-8 col-lg-7" id="articlesContainer">

                    <a href="/${first.slug}" class="position-relative text-decoration-none mb-4 d-block">
                        <img src="/uploads/${first.thumbnail}" class="img-fluid w-100 shadow-sm" alt="Feature">

                        <div class="mt-3">
                            <h1 class="display-6 fw-bold text-dark mb-2" style="line-height: 1;">
                                ${first.title}
                            </h1>

                            <p class="lead text-secondary mb-3">
                                ${first.description}
                            </p>

                            <div class="d-flex align-items-center pb-3 border-bottom border-secondary-subtle">
                                <img src="/uploads/${first.profile_pic_url ?? 'default-profile.jpg'}"
                                     class="rounded-circle me-2" width="32" height="32">

                                <a href="/${first.username}" class="small text-decoration-none fw-bold me-2">
                                    By ${first.firstname} ${first.lastname}
                                </a>

                                <a href="/${first.category}"  class="small text-decoration-none  text-muted text-uppercase">
                                    ${first.cat_name}
                                </a>
                            </div>

                                <span class="ms-auto d-block text-end small text-muted">
                                    ${formatNewsDate(first.created_at)}
                                </span>
                        </div>
                    </a>

                    ${articles.slice(1).map(article => `
                        <div class="row g-3 mb-4 article-item">

                            <div class="col-md-4 col-12">
                                <img src="/uploads/${article.thumbnail ?? 'default-thumbnail.jpg'}" class="img-fluid">
                            </div>

                            <div class="col-md-8 col-12">

                                <h6 class="fw-bold mb-1">
                                    <a href="/${article.slug}" class="text-dark text-decoration-none">
                                        ${article.title}
                                    </a>
                                </h6>

                                <p>${article.description}</p>

                                <div class="d-flex align-items-center pb-3 border-bottom border-secondary-subtle">

                                    <img src="/uploads/${article.profile_pic_url ?? 'default-profile.jpg'}"
                                         class="rounded-circle me-2" width="32" height="32">

                                    <span class="small fw-bold me-2">
                                        By ${article.firstname} ${article.lastname}
                                    </span> - 

                                    <a href="/${article.category}" class="small ms-2 text-muted text-uppercase">
                                        ${article.cat_name}
                                    </a>


                                </div>
                                    <span class="ms-auto small text-muted d-block text-end">
                                        ${formatNewsDate(article.created_at)}
                                    </span>
                            </div>
                        </div>
                    `).join('')}

                    <button id="loadMore" class="btn btn-dark w-100 mt-3">
    Load More
</button>

                </div>

                <div class="col-xl-4 col-lg-5">

                    <div class="sticky-aside">

                        <div class="border-top border-4 border-danger pt-2 mb-4">
                            <h4 class="fw-black text-uppercase fs-5">Most viewed</h4>
                        </div>

                        ${mostViewed.slice(0, 2).map(article => `
                            <a href="/${article.slug}" class="list-group-item px-0 py-3 border-secondary-subtle bg-transparent">
                                <div class="row g-0">

                                    <div class="col-4">
                                        <img src="/uploads/${article.thumbnail}" class="img-fluid">
                                    </div>

                                    <div class="col-8 ps-3">
                                        <h6 class="fw-bold mb-1">${article.title}</h6>
                                        <a href="/${article.category }" class="text-danger small fw-bold text-uppercase">
                                            ${article.category_name}
                                        </a>
                                    </div>

                                </div>
                            </a>
                        `).join('')}

                    </div>

                </div>
            </div>
        </main>

        <style>
            .sticky-aside {
                position: sticky;
                top: 80px;
            }
            .article-item {
    opacity: 0;
    transform: translateY(20px);
    animation: fadeSlideIn 0.5s ease forwards;
}

@keyframes fadeSlideIn {
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
        </style>

        ${footer()}
    `;
}




export function homeFunction(){

    let offset = 10; // start AFTER first batch
    const limit = 10;
    let loading = false;

    async function fetchArticles() {
        loading = true;

        const res = await fetch(company.server, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                action: 'home',
                offset,
                limit
            })
        });

        const data = await res.json();
        loading = false;

        return data;
    }

    function renderArticles(list) {
        return list.map(article => `
            <div class="row g-3 mb-4 article-item">

                <div class="col-md-4 col-12">
                    <img src="/uploads/${article.thumbnail ?? 'default-thumbnail.jpg'}" class="img-fluid">
                </div>

                <div class="col-md-8 col-12">

                    <h6 class="fw-bold mb-1">
                        <a href="/${article.slug}" class="text-dark text-decoration-none">
                            ${article.title}
                        </a>
                    </h6>

                    <p>${article.description}</p>

                    <div class="d-flex align-items-center pb-3 border-bottom border-secondary-subtle">

                        <img src="/uploads/${article.profile_pic_url ?? 'default-profile.jpg'}"
                             class="rounded-circle me-2" width="32" height="32">

                        <span class="small fw-bold me-2">
                            By ${article.firstname} ${article.lastname}
                        </span>

                        <span class="small text-muted text-uppercase">
                            ${article.category}
                        </span>

                        <span class="ms-auto small text-muted">
                            ${formatNewsDate(article.created_at)}
                        </span>

                    </div>
                </div>
            </div>
        `).join('');
    }

    document.addEventListener("click", async (e) => {
        if (e.target.id === "loadMore") {

            if (loading) return;

            const btn = e.target;
            btn.innerText = "Loading...";

            const data = await fetchArticles();

            const container = document.querySelector("#articlesContainer");

            const html = renderArticles(data.data.blogs || []);
            const temp = document.createElement("div");
            temp.innerHTML = html;

            [...temp.children].forEach((el, i) => {
                el.style.animationDelay = `${i * 0.1}s`;
                container.appendChild(el);
            });

            offset += limit;

            btn.innerText = "Load More";

            // Optional: hide button if no more data
            if (!data.data.blogs || data.data.blogs.length < limit) {
                btn.style.display = "none";
            }
        }
    });
}