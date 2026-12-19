import {readFileSync,writeFileSync} from 'node:fs';
const image = file => 'data:image/jpeg;base64,' + readFileSync(new URL(file,import.meta.url)).toString('base64');
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1944 810" width="1944" height="810">
<title>blesdx · Vafels — студия в горах</title>
<defs><radialGradient id="glow"><stop stop-color="#ffae49" stop-opacity=".8"/><stop offset="1" stop-color="#f75006" stop-opacity="0"/></radialGradient>
<clipPath id="screen"><path d="M711 315H1229V499H711Z"/></clipPath>
<clipPath id="sky"><path d="M563 107H1518V306H563Z M1525 107H1704V368H1525Z"/></clipPath></defs>
<style>
@keyframes slide{0%,30%{opacity:1}33%,97%{opacity:0}100%{opacity:1}}
@keyframes pulse{0%,100%{opacity:.07}45%{opacity:.65}65%{opacity:.3}76%{opacity:.45}}
@keyframes rise{0%{opacity:0}25%{opacity:.72}100%{transform:translate(19px,-105px);opacity:0}}
@keyframes mist{0%{opacity:0}50%{opacity:.12}100%{opacity:0;transform:translateX(220px)}}
@keyframes eq{0%,100%{transform:scaleY(.16)}26%{transform:scaleY(.88)}60%{transform:scaleY(.45)}76%{transform:scaleY(1)}}
@keyframes time{0%,100%{opacity:0}50%{opacity:.45}}
@keyframes play{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@media(prefers-reduced-motion:reduce){svg *{animation:none!important}.alt{opacity:0}.spark{opacity:0}}
</style>
<image width="1944" height="810" xlink:href="${image('scene.jpg')}"/>
<g clip-path="url(#sky)">${repeat(6,i=>`<ellipse cx="${600+i*156}" cy="${202+i%3*26}" rx="125" ry="12" opacity="0" fill="#dadbff" style="filter:blur(11px);animation:mist 24s linear -${i*7}s infinite"/>`)}</g>
<path id="dusk" d="M513 106H1705V433H1390V305H690V363H513Z M1736 105H1944V417H1736Z" fill="#081039" opacity=".1" style="animation:time 80s ease-in-out infinite"/>
<g clip-path="url(#screen)">${['hub','earn','cars'].map((f,i)=>`<image class="${i?'alt':'first'}" width="518" height="184" x="711" y="315" preserveAspectRatio="xMidYMin slice" xlink:href="${image(f+'.jpg')}" style="animation:slide 18s linear -${[0,12,6][i]}s infinite"/>`).join('')}</g>
<ellipse cx="227" cy="511" rx="211" ry="122" fill="url(#glow)" style="animation:pulse 1.65s infinite"/>
${repeat(29,i=>`<circle class="spark" cx="${110+i*8}" cy="${528+i%7*3}" r="${1+i%3*.42}" fill="#ffdb75" style="animation:rise ${1.5+i%6*.3}s linear -${i*.69}s infinite"/>`)}
${repeat(5,i=>`<path d="M${1197+i*3} 531q-16 -19 0 -35t1 -26" fill="none" stroke="#fff9ef" stroke-width="3" style="filter:blur(4px);animation:rise 4s ease-out -${i*.8}s infinite"/>`)}
<ellipse id="light" cx="1496" cy="513" rx="132" ry="110" fill="url(#glow)" style="animation:pulse 6s infinite"/>
<g id="sound">${repeat(23,i=>`<rect x="${1276+i*3.8}" y="426" width="2.3" height="18" fill="#87f6d5" style="transform-origin:0 444px;animation:eq ${.85+i%5*.14}s ease -${i*.35}s infinite"/>`)}
<rect x="1271" y="464" width="97" height="6" fill="#121919"/><path d="M1272 467H1366" stroke="#4b6264" stroke-width="2"/><path d="M1272 467H1366" stroke="#78ecd8" stroke-width="2" style="transform-origin:1272px 467px;animation:play 32s linear infinite"/></g></svg>`;
writeFileSync(new URL('studio.svg',import.meta.url),svg);
