(function () {
    'use strict';

    function track(eventName, params) {
        if (typeof window.gtag === 'function') {
            window.gtag('event', eventName, params);
            return;
        }
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push(Object.assign({ event: eventName }, params));
    }

    document.addEventListener('click', function (event) {
        var target = event.target;
        if (!target || !target.closest) return;
        var link = target.closest('a[href^="tel:"]');
        if (!link) return;
        track('phone_click', {
            link_text: (link.textContent || link.getAttribute('aria-label') || '').trim(),
            link_url: link.getAttribute('href'),
            page_location: location.href
        });
    });

    document.addEventListener('DOMContentLoaded', function () {
        if (/\/contact(?:\.html|\/|$)/.test(location.pathname)) {
            track('contact_page_view', { page_location: location.href });
        }

        var forms = [
            { id: 'appointmentForm', event: 'appointment_submit' },
            { id: 'contactForm', event: 'contact_form_submit' }
        ];

        forms.forEach(function (config) {
            var form = document.getElementById(config.id);
            var success = document.getElementById('successMessage');
            if (!form || !success) return;

            var sent = false;
            var observer = new MutationObserver(function () {
                if (sent) return;
                if (getComputedStyle(success).display !== 'none') {
                    sent = true;
                    track(config.event, { form_id: config.id, page_location: location.href });
                    observer.disconnect();
                }
            });
            observer.observe(success, { attributes: true, attributeFilter: ['style'] });
        });
    });
})();
