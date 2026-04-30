import { about } from "./pages/about.js";
import { adminCreateCategory } from "./pages/admin/admincreatecat.js";
import { adminCategoryManager } from "./pages/admin/categorylist.js";
import { createPost, createPostFunction } from "./pages/admin/createpost.js";
import { adminDashboard } from "./pages/admin/dashboard.js";
import { adminLogin, adminLoginFunction } from "./pages/admin/index.js";
import { adminPostList, adminPostListFunction } from "./pages/admin/list.js";
import { forgotPassword, verifyPin } from "./pages/auth/forgetpass.js";
import { login } from "./pages/auth/login.js";
import { register } from "./pages/auth/signup.js";
import { authorProfile } from "./pages/author.js";
import { checkers } from "./pages/checkers.js";
import { contactUs } from "./pages/contact-us.js";
import { home } from "./pages/home.js";
import { analytics } from "./pages/member/analytic.js";
import { dashboard } from "./pages/member/home.js";
import { privacyPolicy } from "./pages/privacy-policy.js";
import { Read, readFunction } from "./pages/single.js";

window.onload=()=>{
    loaderPage(window.location.pathname);
}
  export const company = {
    name: "Busterblog",
    server:"/api/index.php",
    icon: "/image/icon.png",
    logo: "/image/logo.png",
    social_space: {
        facebook: "https://facebook.com",
        instagram: "https://instagram.com",
        twitter: "https://twitter.com"
    }
};

export function formatNewsDate(mysqlDate) {
    const date = new Date(mysqlDate);

    // Time (e.g. 11:45 AM)
    const time = date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    });

    // Day (Sat)
    const day = date.toLocaleDateString('en-US', {
        weekday: 'short'
    });

    // Month + Day + Year (April 25, 2026)
    const fullDate = date.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    });

    return `Updated ${time} ET, ${day} ${fullDate}`;
}

export function SEO(data = {}) {

    const title = data.title 
        ? `${data.title} | ${company.name}` 
        : company.name;

    const description = data.description || 
        "Stay informed with BusterBlog - your source for the latest news, in-depth analysis, and expert insights on global events.";

    const url = data.url || window.location.href;

    const image = data.image || company.logo;

    // ✅ NEW: keywords
    const keywords = Array.isArray(data.keywords)
        ? data.keywords.join(", ")
        : (data.keywords || "news, blog, global news, latest updates");

    // ✅ Set page title
    document.title = title;

    function setMeta(name, content, property = false) {
        let selector = property 
            ? `meta[property="${name}"]` 
            : `meta[name="${name}"]`;

        let tag = document.querySelector(selector);

        if (!tag) {
            tag = document.createElement("meta");
            if (property) {
                tag.setAttribute("property", name);
            } else {
                tag.setAttribute("name", name);
            }
            document.head.appendChild(tag);
        }

        tag.setAttribute("content", content);
    }

    // ✅ Basic SEO
    setMeta("description", description);

    // ✅ Keywords (NEW)
    setMeta("keywords", keywords);

    // ✅ Open Graph
    setMeta("og:title", title, true);
    setMeta("og:description", description, true);
    setMeta("og:url", url, true);
    setMeta("og:image", image, true);
    setMeta("og:type", "article", true);

    // ✅ Twitter
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);
    setMeta("twitter:image", image);

    // ✅ Canonical
    let link = document.querySelector("link[rel='canonical']");
    if (!link) {
        link = document.createElement("link");
        link.setAttribute("rel", "canonical");
        document.head.appendChild(link);
    }
    link.setAttribute("href", url);
}

export async function checkAuth() {
    const user_id = localStorage.getItem("user_id");
    const uid = sessionStorage.getItem("uid");

    if (!user_id || !uid) return false;

    const res = await fetch(company.server, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            action: "admin_check_auth",
            user_id,
            uid
        })
    });

    const data = await res.json();

    return data.success;
}

async function loaderPage(path){
    const app=document.getElementById('app');
    const path2='/'+path.split('/')[1] ?? '/';
    const path3='/'+path.split('/')[2] ?? '/';
    switch (path2) {
        case '/':
        case '/home':
            app.innerHTML=await home();
            homeFunction();
            break;
        
        case '/about':
            app.innerHTML=await about();
            break;

        case '/author':
            app.innerHTML=await authorProfile();
            break;

        case '/privacy':
            app.innerHTML=await privacyPolicy();
            break;

        case '/contact':
            app.innerHTML=await contactUs();
            break;

        case '/login':
            app.innerHTML=await adminLogin();
            adminLoginFunction()
            break;

         case '/forget-password':
            app.innerHTML=await forgotPassword();
            break;     
            
         case '/verify-password':
            app.innerHTML=await verifyPin();
            break; 
        
        case '/signup':
            app.innerHTML=await register();
            break;

        case '/admin':
            switch (path3) {
                case '/':
                case '/login':
                   app.innerHTML=await adminLogin();
                   adminLoginFunction();
                    break;

                case '/create':
                    await checkAuth() ? null : window.location.href = "/admin/login";
                    app.innerHTML=await createPost();
                    createPostFunction();
                    break;
            
                case '/home':
                case '/posts':
                    await checkAuth() ? null : window.location.href = "/admin/login";
                   app.innerHTML=await adminPostList();
                   adminPostListFunction()
                    break;
            
                case '/category':
                case '/categories':
                    await checkAuth() ? null : window.location.href = "/admin/login";
                   app.innerHTML=await adminCategoryManager();
                    break;

                case '/create-category':
                    await checkAuth() ? null : window.location.href = "/admin/login";
                   app.innerHTML=await adminCreateCategory();
                    break;
            
                default:
                    app.innerHTML=await adminLogin();
                   adminLoginFunction();
                    break;
            }
            break;

        case '/member':
             app.innerHTML=await adminPostList();
            break;
    
        default:
            await checkers(path.split('/').pop() ?? '');
            break;
    }
}