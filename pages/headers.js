import { company } from "../module.js";

export default function header(data = {}){
    return/*html*/`
     <nav class="navbar navbar-expand-lg navbar-dark bg-dark py-0 sticky-top">
            <div class="container px-lg-5">
                <a class="navbar-brand bg-danger px-4 py-2 fw-black fs-2 text-capitalize" href="/" style="letter-spacing: -1px;">${company.name}</a>
                
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#cnnNav">
                    <span class="navbar-toggler-icon"></span>
                </button>

                <div class="collapse navbar-collapse" id="cnnNav">
                    <ul class="navbar-nav me-auto mb-2 mb-lg-0 fw-bold small text-uppercase">
                       ${
                                data.category?.map(e => {
                                    return /*html*/`
                                        <li class="nav-item">
                                            <a class="nav-link text-white px-3" href="/${e.slug}">${e.name}</a>
                                        </li>
                                    `;
                                }).join('')
                            }
                    </ul>
                    <!--<div class="d-flex align-items-center">
                        <span class="text-white-50 small me-3">Follow us:</span>
                        <button class="btn btn-sm btn-outline-light rounded-circle me-2"><i class="bi bi-search"></i></button>
                        <button class="btn btn-danger btn-sm fw-bold px-3">Log In</button>
                    </div>-->
                </div>
            </div>
        </nav>`
}



export function footer() {
    return /*html*/`
    <footer class="py-4 mt-5 border-top bg-light">
        <div class="container px-lg-5">
            <div class="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
                
                <div class="d-flex align-items-center gap-2">
                    <img src="${company.logo}" style="width: 30px; filter: grayscale(100%); opacity: 0.6;" alt="logo">
                    <span class="small text-muted">
                        © 2014 ${company.name}.
                    </span>
                </div>

                <div class="d-flex flex-wrap justify-content-center gap-4">
                    <a href="/about" class="text-decoration-none text-muted small fw-bold text-uppercase" style="letter-spacing: 1px;">About</a>
                    <a href="/privacy" class="text-decoration-none text-muted small fw-bold text-uppercase" style="letter-spacing: 1px;">Privacy policy</a>
                    <a href="/contact" class="text-decoration-none text-muted small fw-bold text-uppercase" style="letter-spacing: 1px;">Contact</a>
                </div>

                <div class="d-flex gap-3">
                    <a href="${company.social_space.twitter}" class="text-muted"><i class="bi bi-twitter-x"></i></a>
                    <a href="${company.social_space.instagram}" class="text-muted"><i class="bi bi-instagram"></i></a>
                    <a href="${company.social_space.facebook}" class="text-muted"><i class="bi bi-facebook"></i></a>
                </div>

            </div>
        </div>
    </footer>

    <style>
        footer a:hover {
            color: #198754 !important; /* Success color on hover */
            transition: 0.2s;
        }
        /* Keep social icons small and subtle */
        footer i {
            font-size: 0.9rem;
        }
    </style>
    `;
}