/* RDK: mobile navigation, active anchors, personal asset configuration. */
(() => {
  'use strict';
  const cfg = window.PORTFOLIO_CONFIG || {};
  const root = document.body.dataset.root || '';
  const nav = document.querySelector('.main-navigation');
  const toggle = document.querySelector('.menu-toggle');
  const closeMenu = () => { nav?.classList.remove('open'); toggle?.setAttribute('aria-expanded','false'); toggle?.setAttribute('aria-label','Open menu'); };
  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Close menu':'Open menu');
  });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape' && nav?.classList.contains('open')){closeMenu();toggle.focus();}});
  document.addEventListener('click',e=>{if(!e.target.closest('.site-header'))closeMenu();});
  const year = document.querySelector('#current-year'); if(year) year.textContent = new Date().getFullYear();
  let timer;
  function notify(message){const el=document.querySelector('#notice');if(!el)return;el.textContent=message;el.hidden=false;clearTimeout(timer);timer=setTimeout(()=>{el.hidden=true},4500);}
  function configureLink(selector,value,message,download=false){document.querySelectorAll(selector).forEach(a=>{if(value){a.href=value;if(!download&&value.startsWith('https://')){a.target='_blank';a.rel='noopener noreferrer';}}else{a.removeAttribute('download');a.href='#';a.setAttribute('aria-disabled','true');a.addEventListener('click',e=>{e.preventDefault();notify(message);});}});}
  configureLink('[data-cv]',cfg.cv?root+cfg.cv:'','CV is not available yet.',true);
  configureLink('[data-email]',cfg.email?'mailto:'+cfg.email:'','Email address has not been added yet.');
  configureLink('[data-linkedin]',cfg.linkedin||'','LinkedIn profile has not been added yet.');
  const portrait=document.querySelector('[data-profile]');
  if(portrait&&cfg.profilePhoto){const original=portrait.src;portrait.addEventListener('error',()=>{portrait.src=original;portrait.alt='Profile photo placeholder';},{once:true});portrait.src=root+cfg.profilePhoto;portrait.alt='Raka Dian Kurniawan';}
  document.querySelectorAll('[data-logo]').forEach(el=>{const path=cfg.logos?.[el.dataset.logo];if(!path)return;const im=new Image();im.alt='';im.onload=()=>el.replaceChildren(im);im.src=root+path;});
  const links=[...document.querySelectorAll('.nav-link[href^="#"]')];
  if(links.length){
    const sections=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
    let locked=false, lockTimer;
    const setActive=id=>links.forEach(a=>{const active=a.hash==='#'+id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
    const update=()=>{if(locked)return;const offset=(document.querySelector('.site-header')?.offsetHeight||64)+80;let active=sections[0];for(const s of sections){if(s.getBoundingClientRect().top<=offset)active=s;}if(window.scrollY+innerHeight>=document.documentElement.scrollHeight-4)active=sections.at(-1);if(active)setActive(active.id);};
    links.forEach(a=>a.addEventListener('click',()=>{locked=true;setActive(a.hash.slice(1));clearTimeout(lockTimer);lockTimer=setTimeout(()=>{locked=false;},800);}));
    let scheduled=false;window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(()=>{update();scheduled=false;});}},{passive:true});update();
  }
})();

/* ==========================================
   COPY EMAIL TO CLIPBOARD
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const copyButton = document.getElementById("copy-email");
    const copyLabel = document.getElementById("copy-email-label");

    if (!copyButton || !copyLabel) return;

    copyButton.addEventListener("click", async function () {

        const email = window.PORTFOLIO_CONFIG?.email?.trim();

        if (!email) {
            alert("Email address is not available.");
            return;
        }

        try {

            await navigator.clipboard.writeText(email);

            copyLabel.textContent = "Copied!";
            copyButton.classList.add("copied");

            setTimeout(function () {

                copyLabel.textContent = "Copy Email";
                copyButton.classList.remove("copied");

            }, 2500);

        } catch (error) {

            window.prompt("Copy this email address:", email);

        }

    });

});