import { loadInitialConfig, initFirebase, subscribeToCloudConfig } from './state.js';
import { renderPage } from './ui.js';
import { initCustomerInteractions } from './customer.js';
import { initAdminSystem } from './admin.js';

document.addEventListener("DOMContentLoaded", () => {
    loadInitialConfig();
    renderPage();
    initCustomerInteractions();
    initAdminSystem();

    if (initFirebase()) {
        subscribeToCloudConfig(() => {
            renderPage();
        });
    }
});