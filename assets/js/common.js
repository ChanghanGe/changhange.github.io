document.querySelectorAll('.paper-actions').forEach(function (actions) {
    const disclosures = actions.querySelectorAll('details');

    for (const disclosure of disclosures) {
        const summary = disclosure.querySelector('summary');
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = summary.textContent;
        button.setAttribute('aria-controls', disclosure.id);
        button.setAttribute('aria-expanded', String(disclosure.open));

        button.addEventListener('click', function () {
            disclosure.open = !disclosure.open;
        });
        disclosure.addEventListener('toggle', function () {
            button.setAttribute('aria-expanded', String(disclosure.open));
        });

        summary.hidden = true;
        disclosure.replaceWith(button);
    }

    actions.after(...disclosures);
    actions.classList.add('paper-actions--enhanced');
});

$(document).ready(function () {
    $('a').removeClass('waves-effect waves-light');
});

// bootstrap-toc
$(document).ready(function () {
    if($('#toc-sidebar').length){
        var navSelector = "#toc-sidebar";
        var $myNav = $(navSelector);
        Toc.init($myNav);
        $("body").scrollspy({
            target: navSelector,
        });
    }
});

