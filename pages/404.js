import { company } from "../module.js";
import header, { footer } from "./headers.js";

export function NotFound() {
    return /*html*/`
        ${header()}

        <main class="container min-vh-100 d-flex align-items-center justify-content-center py-5">
            <div class="row justify-content-center w-100">
                <div class="col-md-8 col-lg-6 text-center">
                    
                    <div class="mb-5 position-relative">
                        <h1 class="fw-black text-light display-1 mb-0" style="font-size: 10rem; opacity: 0.5;">404</h1>
                        <div class="position-absolute top-50 start-50 translate-middle w-100">
                            <i class="bi bi-exclamation-triangle text-warning display-4"></i>
                            <h2 class="fw-bold text-dark mt-2">Page Not Found</h2>
                        </div>
                    </div>

                    <div class="mb-5">
                        <p class="lead text-secondary">
                            Oops! It looks like the page you are looking for has moved, 
                            been deleted, or perhaps never existed in the first place.
                        </p>
                    </div>

                    <div class="d-flex flex-column flex-md-row gap-3 justify-content-center">
                        <a href="/" class="btn btn-dark px-5 py-3 rounded-pill fw-bold shadow-sm" data-link>
                            <i class="bi bi-house-door me-2"></i> Back to Home
                        </a>
                        <a href="/contact" class="btn btn-outline-secondary px-5 py-3 rounded-pill fw-bold" data-link>
                            Report an Issue
                        </a>
                    </div>

                    <div class="mt-5 pt-5 border-top border-light">
                        <p class="small text-muted text-uppercase fw-bold mb-4" style="letter-spacing: 1px;">Might we suggest?</p>
                        <div class="d-flex flex-wrap justify-content-center gap-4">
                            <a href="/trending" class="text-decoration-none text-dark small fw-bold">Trending News</a>
                            <a href="/categories" class="text-decoration-none text-dark small fw-bold">Categories</a>
                            <a href="/auth/login" class="text-decoration-none text-dark small fw-bold">Your Account</a>
                        </div>
                    </div>

                </div>
            </div>
        </main>

        <style>
            .fw-black { font-weight: 900; }
            
            /* Animation for the warning icon */
            .bi-exclamation-triangle {
                display: inline-block;
                animation: float 3s ease-in-out infinite;
            }

            @keyframes float {
                0% { transform: translateY(0px); }
                50% { transform: translateY(-10px); }
                100% { transform: translateY(0px); }
            }
        </style>

        ${footer()}
    `;
}