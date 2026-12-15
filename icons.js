/* Bet Diary icon registry — custom SVG icons, zero emoji UI (UMD). */
(function(root,factory){if(typeof module!=="undefined"&&module.exports)module.exports=factory();else root.DiaryIcons=factory();})(typeof self!=="undefined"?self:this,function(){
"use strict";var F=' fill="currentColor" stroke="none"';
var ICONS={
diaryChart:'<path d="M6.5 3h12a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 18.5 21h-12Z"/><path d="M6.5 3v18"/><path d="m10 15.5 2.4-3 2 1.8 2.8-3.8"/><path d="M16.4 10.6h.01" stroke-width="2.6"/>',
target:'<circle cx="12" cy="12" r="8.8"/><circle cx="12" cy="12" r="5.2"/><circle cx="12" cy="12" r="1.6"'+F+'/>',
chart:'<path d="M4 4v15.5A1.5 1.5 0 0 0 5.5 21H20"/><path d="M8 16.5v-4M12 16.5v-7M16 16.5v-2.5M20 16.5V7" stroke-width="2.2"/>',
trendUp:'<path d="m3.5 16.5 5.5-5.5 3.5 3.5 6-6.5"/><path d="M14.5 8h4.5v4.5"/>',
trendDown:'<path d="m3.5 7.5 5.5 5.5 3.5-3.5 6 6.5"/><path d="M14.5 16h4.5v-4.5"/>',
trophy:'<path d="M7.5 4h9v5.5a4.5 4.5 0 0 1-9 0Z"/><path d="M7.5 5.5H4.8a2.8 2.8 0 0 0 2.9 4.4M16.5 5.5h2.7a2.8 2.8 0 0 1-2.9 4.4"/><path d="M12 14v3.2M8.5 20.5h7M9.6 17.2h4.8l.8 3.3H8.8Z"/>',
wallet:'<path d="M3.5 7A2.5 2.5 0 0 1 6 4.5h12.5V7"/><path d="M3.5 7v10.5A2.5 2.5 0 0 0 6 20h14.5v-13H6A2.5 2.5 0 0 1 3.5 7Z"/><circle cx="16.8" cy="13.5" r="1.3"'+F+'/>',
percent:'<path d="M18.5 5.5 5.5 18.5"/><circle cx="7.5" cy="7.5" r="2.8"/><circle cx="16.5" cy="16.5" r="2.8"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.4 2"/>',
plus:'<path d="M12 4.5v15M4.5 12h15"/>',
calendar:'<rect x="3.5" y="5" width="17" height="15.5" rx="2.4"/><path d="M3.5 9.8h17M8 3v4M16 3v4"/>',
ticket:'<path d="M3.5 8a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v2.2a2.8 2.8 0 0 0 0 5.6V18a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-2.2a2.8 2.8 0 0 0 0-5.6Z"/><path d="M14.5 6v2M14.5 11v2M14.5 16v2" stroke-dasharray="0.5 3" stroke-width="2.2"/>',
layers:'<path d="m12 3 9 4.8-9 4.8-9-4.8Z"/><path d="m3.8 12.6 8.2 4.4 8.2-4.4M3.8 16.8l8.2 4.4 8.2-4.4"/>',
search:'<circle cx="11" cy="11" r="6.8"/><path d="m20.6 20.6-4.7-4.7"/>',
filter:'<path d="M4 5.5h16M7 12h10M10 18.5h4"/>',
download:'<path d="M12 3.5V15M7.5 10.5 12 15l4.5-4.5"/><path d="M4 17v2.5A1.5 1.5 0 0 0 5.5 21h13A1.5 1.5 0 0 0 20 19.5V17"/>',
upload:'<path d="M12 15V3.5M7.5 8 12 3.5 16.5 8"/><path d="M4 17v2.5A1.5 1.5 0 0 0 5.5 21h13A1.5 1.5 0 0 0 20 19.5V17"/>',
refresh:'<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20.4 3.6v4h-4"/>',
trash:'<path d="M4.5 6.5h15M9.5 6V4.5A1.5 1.5 0 0 1 11 3h2a1.5 1.5 0 0 1 1.5 1.5V6M6.5 6.5l1 13A1.8 1.8 0 0 0 9.3 21h5.4a1.8 1.8 0 0 0 1.8-1.5l1-13"/><path d="M10 10.5v6M14 10.5v6"/>',
shield:'<path d="M12 3 5 5.4v5.4c0 4.6 2.9 8.2 7 10.2 4.1-2 7-5.6 7-10.2V5.4Z"/><path d="m8.8 11.8 2.3 2.3 4.2-4.6"/>',
lock:'<rect x="5" y="10.5" width="14" height="10" rx="2.2"/><path d="M8.5 10.5V7.8a3.5 3.5 0 0 1 7 0v2.7"/><path d="M12 14.8v2"/>',
check:'<path d="m4.5 12.5 5 5L19.5 6.5"/>',
checkCircle:'<circle cx="12" cy="12" r="9"/><path d="m8.2 12.4 2.6 2.6 5-5.4"/>',
x:'<path d="M6 6l12 12M18 6 6 18"/>',
xCircle:'<circle cx="12" cy="12" r="9"/><path d="m9.2 9.2 5.6 5.6M14.8 9.2l-5.6 5.6"/>',
undo:'<path d="M8.5 5.5 4.5 9.5l4 4"/><path d="M4.8 9.5H14a5.5 5.5 0 0 1 0 11h-3"/>',
arrow:'<path d="M4 12h15M14 6l6 6-6 6"/>',
sparkles:'<path d="M11 3.5l1.7 5 5 1.7-5 1.7L11 17l-1.7-5.1-5-1.7 5-1.7Z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z"/>',
scale:'<path d="M12 4v13M6 20.5h12M12 6.5H5.5M12 6.5h6.5"/><path d="m5.5 6.5-2.4 5a3.4 3.4 0 0 0 4.8 0Z"/><path d="m18.5 6.5-2.4 5a3.4 3.4 0 0 0 4.8 0Z"/><circle cx="12" cy="4" r="1.1"'+F+'/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><path d="M12 7.8h.01" stroke-width="2.6"/>',
database:'<ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13"/><path d="M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/>'
};
function icon(name,size){return '<svg class="ic" width="'+(size||20)+'" height="'+(size||20)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(ICONS[name]||ICONS.info)+'</svg>';}
function hydrate(scope){(scope||document).querySelectorAll('[data-icon]').forEach(function(el){el.innerHTML=icon(el.getAttribute('data-icon'),Number(el.getAttribute('data-icon-size'))||20);});}
return{ICONS:ICONS,icon:icon,hydrate:hydrate};
});
