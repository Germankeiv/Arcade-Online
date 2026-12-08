/* GermanKeiv Pearl & Gold finish — shared UI skin for every game page. */
(function(){
  'use strict';
  if(document.getElementById('gk-pearl-gold-skin')) return;
  const css = `
:root{--gk-gold:#c99a3a;--gk-gold-light:#f4dfaa;--gk-pearl:#fffdf8;--gk-ink:#202638;--gk-gold-glow:rgba(221,181,99,.28)}
button:not([data-gk-skin="off"]),.btn,.primary,.secondary,.choice,.mode,.vote-choice,[role="button"]{
  border-color:rgba(218,184,111,.68)!important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.58),0 7px 20px rgba(0,0,0,.18),0 0 0 1px rgba(201,154,58,.08)!important;
  transition:transform .2s ease,filter .2s ease,box-shadow .2s ease,border-color .2s ease!important;
}
button:not([data-gk-skin="off"]):not(:disabled),.btn,.primary{
  background-image:repeating-linear-gradient(135deg,rgba(185,142,61,.055) 0 1px,transparent 1px 7px),linear-gradient(135deg,rgba(255,255,255,.99),rgba(248,241,224,.97) 48%,rgba(230,208,162,.97))!important;
  color:#272b36!important;
  text-shadow:0 1px rgba(255,255,255,.8);
}
button:hover:not(:disabled),.btn:hover,.choice:hover,.mode:hover,.vote-choice:hover,[role="button"]:hover{
  transform:translateY(-2px);
  filter:brightness(1.06);
  border-color:#f0d18b!important;
  box-shadow:inset 0 1px 0 #fff,0 12px 28px rgba(0,0,0,.24),0 0 18px var(--gk-gold-glow)!important;
}
button:active:not(:disabled),.btn:active{transform:translateY(0) scale(.985)}
button:disabled{filter:saturate(.55);opacity:.58}
input:not([type="checkbox"]):not([type="radio"]):not([type="range"]),select,textarea{
  border-color:rgba(211,177,105,.72)!important;
  box-shadow:inset 0 2px 5px rgba(22,27,39,.08),0 0 0 1px rgba(255,255,255,.28)!important;
  transition:border-color .2s ease,box-shadow .2s ease!important;
}
input:focus,select:focus,textarea:focus{border-color:#d6aa54!important;box-shadow:0 0 0 3px rgba(214,170,84,.2)!important;outline:none!important}
.panel,.card,.game-card,.tile,.menu-card,.modal,.modal-content,.result-box,.reveal-card,.shop-card,.upgrade-card,.food-card,.settings-panel,.lobby-panel,.game-panel,.game-container,.choice,.mode,.vote-choice,.player-input,.option{
  border-color:rgba(218,184,111,.42)!important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.13),0 18px 48px rgba(0,0,0,.22),0 0 0 1px rgba(255,255,255,.025)!important;
  background-image:repeating-linear-gradient(135deg,rgba(221,188,124,.035) 0 1px,transparent 1px 9px),linear-gradient(145deg,rgba(255,255,255,.075),rgba(238,218,177,.035) 42%,rgba(255,255,255,.015))!important;
}
h1,h2,h3,.title,.game-title,.brand,.logo{ text-shadow:0 1px 0 rgba(255,255,255,.08),0 5px 22px rgba(201,154,58,.12) }
canvas{border-color:rgba(218,184,111,.55)!important;box-shadow:0 12px 34px rgba(0,0,0,.28),inset 0 0 0 1px rgba(255,255,255,.12)!important}
hr,.divider{border-color:rgba(218,184,111,.32)!important}
a:not(.btn){text-decoration-color:rgba(218,184,111,.65)}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;transition:none!important;animation-duration:.01ms!important;animation-iteration-count:1!important}}
`;
  const style=document.createElement('style');style.id='gk-pearl-gold-skin';style.textContent=css;document.head.appendChild(style);
  document.documentElement.classList.add('gk-pearl-gold');
  window.GKTheme=Object.freeze({name:'Pearl & Gold',version:'1.0.0'});
})();