import { MENU_CATALOG_BYTES } from "./menu.js";

const categories = () => document.getElementById("menu-categories");

function cloneTemplate(id) {
    return document.getElementById(id).content.firstElementChild.cloneNode(true);
}

function addDish(list, dish) {
    const row = cloneTemplate("menu-dish-template");
    const name = row.querySelector(".dish-name");
    name.value = dish?.name || "";
    row.querySelector(".dish-price").value = dish?.price ?? "";
    row.querySelector(".delete-dish").onclick = () => row.remove();
    list.append(row);
    return name;
}

function addCategory(category) {
    const group = cloneTemplate("menu-category-template");
    const title = group.querySelector(".category-name");
    const list = group.querySelector(".menu-dishes");
    title.value = category?.name || "";
    const summary = group.querySelector("summary");
    function updateSummary() {
        summary.textContent = title.value.trim() || "Жаңа санат";
    }
    updateSummary();
    title.addEventListener("input", updateSummary);
    group.querySelector(".add-dish").onclick = () => addDish(list).focus();
    group.querySelector(".delete-category").onclick = () => {
        if (![...list.querySelectorAll(".dish-price, .dish-name")].some(input => input.value.trim())) {
            group.remove();
            return;
        }
        if (confirm("Осы санат пен ішіндегі тағамдарды мәзірден алып тастайсыз ба?")) group.remove();
    };
    for (const dish of category?.items || [{}]) addDish(list, dish);
    categories().append(group);
    return title;
}

export function initMenuEditor() {
    document.getElementById("add-menu-category").onclick = () => {
        const title = addCategory();
        title.closest("details").open = true;
        title.focus();
    };
    categories().addEventListener("input", event => {
        if (event.target.matches(".dish-name, .dish-price") && event.target.value.trim()) {
            document.getElementById("blk-menu").checked = true;
        }
    });
}

export function loadMenuEditor(catalog) {
    categories().replaceChildren();
    for (const category of catalog) addCategory(category);
}

export function collapseMenuCategories() {
    for (const group of categories().children) group.open = false;
}

export function readMenuEditor() {
    const catalog = [];
    for (const group of categories().children) {
        const title = group.querySelector(".category-name");
        const items = [];
        for (const row of group.querySelector(".menu-dishes").children) {
            const name = row.querySelector(".dish-name");
            const price = row.querySelector(".dish-price");
            if (!name.value.trim() && !price.value.trim()) continue;
            if (!name.value.trim()) return { input: name, error: "Тағам атауын жазыңыз." };
            if (!/^\d{1,9}$/.test(price.value.trim())) {
                return { input: price, error: "Бағаны теңгемен, бүтін санмен жазыңыз." };
            }
            items.push({ name: name.value.trim(), price: Number(price.value.trim()) });
        }
        if (!items.length) continue;
        if (!title.value.trim()) return { input: title, error: "Санат атауын жазыңыз." };
        catalog.push({ name: title.value.trim(), items });
    }
    const value = catalog.length ? JSON.stringify(catalog) : "";
    if (new TextEncoder().encode(value).length > MENU_CATALOG_BYTES) {
        return { error: "Мәзір тым үлкен. Кейбір атауларды қысқартып немесе жолдарды азайтып көріңіз." };
    }
    return { value };
}
