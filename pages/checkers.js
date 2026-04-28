import { Category, categoryFunction } from "./cat.js";
import { authorProfile } from "./author.js";
import { Read, readFunction } from "./single.js";
import { company } from "../module.js";
import {NotFound} from "./404.js";

export async function checkers(slug){
     const app = document.getElementById('app');
    try {
        const res = await fetch(company.server, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                action: 'checkers',
                slug: slug
            })
        });

        const response = await res.json();

        if (!response.success) {
            app.innerHTML = await NotFound();
        }

        switch (response.action) {

            case 'category':
                app.innerHTML = await Category(response.data);
                categoryFunction();
              break;

            case 'author':
                app.innerHTML = await authorProfile(response.data);
                break;
            case 'blog':
                app.innerHTML = await Read(response.data.slug);
                readFunction();
            break;
            default:
                app.innerHTML = await NotFound();
                break;
        }

    } catch (err) {
        console.error("Checker error:", err);
        app.innerHTML = await NotFound();
    }
}