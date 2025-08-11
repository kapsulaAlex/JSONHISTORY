// ==UserScript==
// @name         Google Form & Sheet Buttons
// @namespace    http://tampermonkey.net/
// @version      1.3
// @description  Adds two floating buttons for Google Form and Google Sheet
// @author       You
// @match        https://expert-portal.com/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    // Создание кнопки формы
    const formButton = document.createElement('button');
    formButton.textContent = 'JSON Form';
    formButton.style.position = 'fixed';
    formButton.style.top = '90px';
    formButton.style.left = '52%';
    formButton.style.zIndex = '9999';
    formButton.style.padding = '7px 12px';
    formButton.style.backgroundColor = '#1a73e8';
    formButton.style.color = 'white';
    formButton.style.border = 'none';
    formButton.style.borderRadius = '8px';
    formButton.style.cursor = 'pointer';
    formButton.style.boxShadow = '0 2px 6px rgba(0,0,0,0.3)';

    formButton.onclick = function () {
        window.open('https://docs.google.com/forms/d/e/1FAIpQLSfYLMXDB_0Zthh3Se60eF6ED4ict_xK9WbztyZWRUo5uQy5TQ/viewform', '_blank');
    };

    // Создание кнопки таблицы
    const sheetButton = document.createElement('button');
    sheetButton.textContent = 'Google Sheet';
    sheetButton.style.position = 'fixed';
    sheetButton.style.top = '90px';
    sheetButton.style.left = '44%';
    sheetButton.style.zIndex = '9999';
    sheetButton.style.padding = '7px 12px';
    sheetButton.style.backgroundColor = '#34a853';
    sheetButton.style.color = 'white';
    sheetButton.style.border = 'none';
    sheetButton.style.borderRadius = '8px';
    sheetButton.style.cursor = 'pointer';
    sheetButton.style.boxShadow = '0 2px 6px rgba(0,0,0,0.3)';

    sheetButton.onclick = function () {
        window.open('https://docs.google.com/spreadsheets/d/1XPDnnT-wnVaXKwr2lKrVYPtwJ4ZvFy9VD2AZ0G-QHk8/edit?resourcekey=&gid=1074802072', '_blank');
    };

    document.body.appendChild(formButton);
    document.body.appendChild(sheetButton);
})();