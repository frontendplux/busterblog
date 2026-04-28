export function earnings() {
    return /*html*/`
        <main class="container-fluid px-lg-5 py-5 bg-light min-vh-100">
            <div class="row mb-5 align-items-end">
                <div class="col-md-8">
                    <h5 class="text-danger fw-black text-uppercase mb-1">Financial Overview</h5>
                    <h1 class="display-4 fw-black text-uppercase m-0" style="letter-spacing: -2px;">Earnings <span class="text-dark">& Rewards</span></h1>
                </div>
                <div class="col-md-4 text-md-end mt-3 mt-md-0">
                    <button class="btn btn-danger rounded-0 fw-bold px-4 py-2 text-uppercase shadow-sm">
                        <i class="bi bi-bank me-2"></i> Cash Out Funds
                    </button>
                </div>
            </div>

            <div class="row g-4">
                <div class="col-lg-4">
                    <div class="card border-0 shadow-sm rounded-0 h-100">
                        <div class="card-body p-4 border-top border-5 border-danger">
                            <h6 class="text-muted fw-bold text-uppercase small">Available Balance</h6>
                            <h2 class="display-4 fw-black mb-1">$142.50</h2>
                            <p class="text-success small fw-bold mb-4">
                                <i class="bi bi-graph-up-arrow me-1"></i> +12.4% from last month
                            </p>
                            <hr>
                            <div class="d-flex justify-content-between mb-2">
                                <span class="text-secondary small fw-bold text-uppercase">Lifetime Earnings</span>
                                <span class="fw-bold">$1,240.00</span>
                            </div>
                            <div class="d-flex justify-content-between">
                                <span class="text-secondary small fw-bold text-uppercase">Pending Approval</span>
                                <span class="fw-bold text-muted">$25.00</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="col-lg-8">
                    <div class="card border-0 shadow-sm rounded-0 h-100">
                        <div class="card-header bg-dark text-white py-3">
                            <h6 class="fw-black text-uppercase m-0 small">Active Earning Rates</h6>
                        </div>
                        <div class="card-body p-0">
                            <div class="table-responsive">
                                <table class="table table-hover align-middle mb-0">
                                    <thead class="table-light small text-uppercase">
                                        <tr>
                                            <th class="ps-4">Activity</th>
                                            <th>Reward Type</th>
                                            <th class="text-end pe-4">Rate</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td class="ps-4">
                                                <div class="fw-bold">Original Article Submission</div>
                                                <div class="x-small text-muted">Must pass editorial review</div>
                                            </td>
                                            <td><span class="badge bg-danger-subtle text-danger rounded-0 fw-bold">FIXED FEE</span></td>
                                            <td class="text-end pe-4 fw-black text-danger">$5.00 / Post</td>
                                        </tr>
                                        <tr>
                                            <td class="ps-4">
                                                <div class="fw-bold">Verified Fact Checking</div>
                                                <div class="x-small text-muted">Identify 3+ source errors</div>
                                            </td>
                                            <td><span class="badge bg-dark-subtle text-dark rounded-0 fw-bold">BOUNTY</span></td>
                                            <td class="text-end pe-4 fw-black">$2.50 / Case</td>
                                        </tr>
                                        <tr>
                                            <td class="ps-4">
                                                <div class="fw-bold">Daily News Consumption</div>
                                                <div class="x-small text-muted">Read 5 articles to completion</div>
                                            </td>
                                            <td><span class="badge bg-success-subtle text-success rounded-0 fw-bold">READING</span></td>
                                            <td class="text-end pe-4 fw-black text-success">$0.25 / Day</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="col-12 mt-4">
                    <div class="border-top border-4 border-dark pt-3 mb-4">
                        <h4 class="fw-black text-uppercase">Transaction Ledger</h4>
                    </div>
                    <div class="bg-white border shadow-sm">
                        <div class="table-responsive">
                            <table class="table align-middle mb-0">
                                <thead class="bg-light small text-uppercase">
                                    <tr>
                                        <th class="ps-4">Date</th>
                                        <th>Description</th>
                                        <th>Method</th>
                                        <th class="text-end pe-4">Amount</th>
                                    </tr>
                                </thead>
                                <tbody class="small">
                                    <tr>
                                        <td class="ps-4 text-muted">Apr 26, 2026</td>
                                        <td class="fw-bold">Reading Reward: "The Future of AI in News"</td>
                                        <td>Internal Credit</td>
                                        <td class="text-end pe-4 fw-bold text-success">+$0.05</td>
                                    </tr>
                                    <tr class="bg-light">
                                        <td class="ps-4 text-muted">Apr 25, 2026</td>
                                        <td class="fw-bold">Article Approved: "Urban Sprawl in 2026"</td>
                                        <td>Editorial Grant</td>
                                        <td class="text-end pe-4 fw-bold text-success">+$5.00</td>
                                    </tr>
                                    <tr>
                                        <td class="ps-4 text-muted">Apr 20, 2026</td>
                                        <td class="fw-bold">Payout to Bank Account (****4210)</td>
                                        <td>Bank Transfer</td>
                                        <td class="text-end pe-4 fw-bold text-danger">-$50.00</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    `
}