import { company } from "../../module.js";

export async function adminCategoryManager(page = 1) {

    // =========================
    // ACTIONS
    // =========================
    window.deleteCategory = async (id) => {
        if (!confirm("Delete this category?")) return;

        try {
            const res = await fetch(company.server, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action: 'admin_delete_category', id })
            });

            const result = await res.json();

            if (!result.success) {
                alert(result.message || "Delete failed");
                return;
            }

            // 🔥 refresh SAME page (not reload)
            adminCategoryManager(page).then(html => {
                document.querySelector('#app').innerHTML = html;
            });

        } catch (err) {
            console.error(err);
            alert("Network error");
        }
    };

    window.editCategory = (id) => {
        window.location.href = `/admin/create-category?id=${id}`;
    };

    window.openCategoryModal = () => {
        window.location.href = `/admin/create-category`;
    };

    window.goToPage = (p) => {
        if (p < 1) return;

        adminCategoryManager(p).then(html => {
            document.querySelector('#app').innerHTML = html;
        });
    };

    // =========================
    // FETCH DATA
    // =========================
    const res = await fetch(company.server, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'admin_get_categories', page })
    });

    const result = await res.json();
    const categories = result.data || [];
    const meta = result.meta || {};

    const totalPages = meta.totalPages || 1;

    // =========================
    // SMART PAGINATION RANGE
    // =========================
    const getPages = () => {
        let pages = [];

        for (let i = Math.max(1, page - 2); i <= Math.min(totalPages, page + 2); i++) {
            pages.push(i);
        }

        return pages;
    };

    // =========================
    // HTML
    // =========================
    return /*html*/`
        <header class="bg-dark text-white py-4 border-bottom border-danger border-5">
            <div class="container-fluid px-lg-5 d-flex justify-content-between align-items-center">
                <span class="bi bi-arrow-left text-white fs-3" onclick="window.history.back()"></span>
                <button onclick="openCategoryModal()" class="btn btn-danger rounded-0 fw-bold text-uppercase px-4">
                    <i class="bi bi-plus-lg me-2"></i> New Category
                </button>
            </div>
        </header>

        <main class="container-fluid px-lg-5 py-5 bg-light min-vh-100">
            <div class="row g-4">
                <div class="col-lg-10 mx-auto">

                    <div class="card border-0 shadow-sm rounded-0">
                        <div class="table-responsive">
                            <table class="table table-hover align-middle mb-0">
                                <thead class="table-dark small text-uppercase">
                                    <tr>
                                        <th class="ps-4">Name</th>
                                        <th>Slug</th>
                                        <th>Description</th>
                                        <th>Status</th>
                                        <th>Created</th>
                                        <th class="text-end pe-4">Actions</th>
                                    </tr>
                                </thead>
                                <tbody class="bg-white">
                                    ${
                                        categories.length === 0 
                                        ? `<tr><td colspan="6" class="text-center py-4 text-muted">No categories found</td></tr>`
                                        : categories.map(cat => `
                                            <tr>
                                                <td class="ps-4">
                                                    <div class="fw-black text-uppercase h6 mb-0">${cat.name}</div>
                                                    <span class="x-small text-muted fw-bold">${cat.keywords || ''}</span>
                                                </td>

                                                <td><code>/${cat.slug}</code></td>

                                                <td class="small text-muted">
                                                    ${cat.description || '-'}
                                                </td>

                                                <td>
                                                    <span class="badge ${cat.status === 'active' ? 'bg-success' : 'bg-secondary'}">
                                                        ${cat.status}
                                                    </span>
                                                </td>

                                                <td class="small">
                                                    ${new Date(cat.created_at).toLocaleDateString()}
                                                </td>

                                                <td class="text-end pe-4">
                                                    <button onclick="editCategory(${cat.id})"
                                                        class="btn btn-sm btn-outline-dark rounded-0 px-3 fw-bold">
                                                        EDIT
                                                    </button>

                                                    <button onclick="deleteCategory(${cat.id})"
                                                        class="btn btn-sm btn-link text-danger ms-2">
                                                        <i class="bi bi-trash"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                        `).join('')
                                    }
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- 🔥 PAGINATION -->
                    <nav class="mt-4 d-flex justify-content-end">
                        <ul class="pagination pagination-sm">

                            <li class="page-item ${page <= 1 ? 'disabled' : ''}">
                                <button class="page-link" onclick="goToPage(${page - 1})">Prev</button>
                            </li>

                            ${
                                getPages().map(p => `
                                    <li class="page-item ${p === page ? 'active' : ''}">
                                        <button class="page-link" onclick="goToPage(${p})">${p}</button>
                                    </li>
                                `).join('')
                            }

                            <li class="page-item ${page >= totalPages ? 'disabled' : ''}">
                                <button class="page-link" onclick="goToPage(${page + 1})">Next</button>
                            </li>

                        </ul>
                    </nav>

                </div>
            </div>
        </main>

        <style>
            .fw-black { font-weight: 900; }
            .x-small { font-size: 0.65rem; }
            code { background: #f8f9fa; padding: 2px 5px; color: #d63384; font-size: 0.85em; }
        </style>
    `;
}