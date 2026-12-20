import arrowRight from '@hugeicons/core-free-icons/ArrowRight02Icon';
import previous from '@hugeicons/core-free-icons/ArrowLeft01Icon';
import next from '@hugeicons/core-free-icons/ArrowRight01Icon';

const icons = { arrowRight, previous, next };

document.querySelectorAll('svg[data-icon]').forEach((svg) => {
    for (const [tag, attributes] of icons[svg.dataset.icon]) {
        const path = document.createElementNS(svg.namespaceURI, tag);
        path.setAttribute('d', attributes.d);
        svg.append(path);
    }
});
