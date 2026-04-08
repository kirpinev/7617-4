/**
 * Только для stub.html (как history.replaceState в 7244 после заглушки).
 * Ключ localStorage «7617_4» только для варианта 7617-4; для 7617-5 используйте «7617_5» и т.д.
 * Блокирует «Назад» в рамках этой вкладки на странице заглушки.
 */
(function () {
    history.replaceState(null, '', location.href);
    history.pushState(null, '', location.href);
    window.addEventListener('popstate', function () {
        history.pushState(null, '', location.href);
    });
})();
