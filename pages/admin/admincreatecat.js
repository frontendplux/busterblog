import { company } from "../../module.js";

export async function adminCreateCategory() {

    // =========================
    // GET ID FROM URL
    // =========================
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    let category = null;

    // =========================
    // FETCH CATEGORY (EDIT MODE)
    // =========================
    if (id) {
        const res = await fetch(company.server, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'admin_get_category', id })
        });

        const result = await res.json();
        category = result.data || null;
    }

    // =========================
    // FUNCTIONS
    // =========================
    window.generateSlug = (value) => {
        return value
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '');
    };

    window.handleNameInput = (e) => {
        const slugInput = document.querySelector('#slug');
        if (!id) { // only auto-generate in create mode
            slugInput.value = generateSlug(e.target.value);
        }
    };

    window.submitCategory = async (e) => {
        e.preventDefault();

        const form = e.target;

        const data = {
            id,
            name: form.name.value.trim(),
            slug: form.slug.value.trim(),
            keywords: form.keywords.value.trim(),
            description: form.description.value.trim(),
            status: form.status.checked ? 'active' : 'pending'
        };

        if (!data.name || !data.slug) {
            alert("Name and slug are required");
            return;
        }

        const action = id ? 'admin_update_category' : 'admin_create_category';

        const res = await fetch(company.server, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action, ...data })
        });

        const result = await res.json();

        if (!result.success) {
            alert(result.message || "Failed");
            return;
        }

        alert(id ? "Category updated" : "Category created");
        window.location.href = "/admin/categories";
    };

    // =========================
    // HTML
    // =========================
    return /*html*/`
        <header class="bg-dark sticky-top text-white py-4 border-bottom border-danger border-5">
            <div class="container-fluid px-lg-5 d-flex align-items-center">
                <button class="btn btn-link text-white p-0 me-3" onclick="window.history.back()">
                    <i class="bi bi-arrow-left fs-3"></i>
                </button>
                <h6 class="m-0 text-uppercase fw-bold">
                    ${id ? 'Edit Category' : 'Create Category'}
                </h6>
            </div>
        </header>

        <main class="container py-5">
            <div class="row justify-content-center">
                <div class="col-lg-7">
                    <div class="card border-0 shadow-sm rounded-0">
                        <div class="card-header bg-white border-bottom border-3 border-dark py-3">
                            <h6 class="fw-black text-uppercase m-0 small text-muted">
                                ${id ? 'Update Section' : 'Section Definition'}
                            </h6>
                        </div>

                        <div class="card-body p-4 p-md-5">
                            <form onsubmit="submitCategory(event)">

                                <!-- NAME -->
                                <div class="mb-4">
                                    <label class="small fw-black text-uppercase text-muted mb-2">Display Name</label>
                                    <input name="name" type="text"
                                        value="${category?.name || ''}"
                                        oninput="handleNameInput(event)"
                                        class="form-control rounded-0 border-dark fs-4 fw-black shadow-none py-3"
                                        required>
                                </div>

                                <!-- SLUG -->
                                <div class="mb-4">
                                    <label class="small fw-black text-uppercase text-muted mb-2">Slug</label>
                                    <div class="input-group">
                                        <span class="input-group-text bg-light rounded-0 border-dark">/</span>
                                        <input id="slug" name="slug" type="text"
                                            value="${category?.slug || ''}"
                                            class="form-control rounded-0 border-dark shadow-none py-3"
                                            required>
                                    </div>
                                </div>

                                <!-- KEYWORDS -->
                                <div class="mb-4">
                                    <label class="small fw-black text-uppercase text-muted mb-2">Keywords</label>
                                    <input name="keywords" type="text"
                                        value="${category?.keywords || ''}"
                                        class="form-control rounded-0 border-dark shadow-none">
                                </div>

                                <!-- DESCRIPTION -->
                                <div class="mb-4">
                                    <label class="small fw-black text-uppercase text-muted mb-2">Description</label>
                                    <textarea name="description"
                                        class="form-control rounded-0 border-dark shadow-none"
                                        rows="4">${category?.description || ''}</textarea>
                                </div>

                                <!-- STATUS -->
                                <div class="mb-4 form-check form-switch">
                                    <input name="status" type="checkbox"
                                        class="form-check-input"
                                        ${!category || category.status === 'active' ? 'checked' : ''}>
                                    <label class="form-check-label fw-bold small text-uppercase">
                                        Active
                                    </label>
                                </div>

                                <!-- ACTIONS -->
                                <div class="d-flex gap-3 pt-4 border-top">
                                    <button type="submit"
                                        class="btn btn-danger rounded-0 py-3 px-5 fw-black text-uppercase shadow">
                                        ${id ? 'Update Category' : 'Create Category'}
                                    </button>

                                    <button type="button"
                                        onclick="window.history.back()"
                                        class="btn btn-outline-dark rounded-0 py-3 px-4 fw-black text-uppercase">
                                        Cancel
                                    </button>
                                </div>

                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </main>

        <style>
            .fw-black { font-weight: 900; }
            .form-control:focus { border-color: #CC0000; box-shadow: none; }
        </style>
    `;
}