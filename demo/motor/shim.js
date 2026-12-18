(function () {
    if (document.cookie.indexOf('.AspNet.Consent=yes') !== -1) {
        var aviso = document.getElementById('cookieConsent');
        if (aviso) {
            aviso.remove();
        }
    }
})();
