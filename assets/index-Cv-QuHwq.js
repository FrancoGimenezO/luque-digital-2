import{r as ga,a as d,M as F,b as Ge,P as ce,C as Q,X as k,c as fa,d as K,e as P,S as U,A as G,f as ha,F as R,g as te,h as ba,i as X,H as ya,G as ke,j as je,k as xe,l as fe,m as ee,L as Ie,n as oa,T as ra,o as na,p as Ca,B as Le,q as Fe,s as va,t as Z,N as Ve,E as W,u as he,v as Pe,w as Ea,x as Na,U as le,y as Aa,z as ja,D as xa,I as Ia,J as Me,K as Te,O as La,Q as ta,R as la,V as de,W as Pa,Y as ca,Z as Ne,_ as Ze,$ as Sa,a0 as oe,a1 as We,a2 as Qe,a3 as T,a4 as I,a5 as Oa,a6 as Be,a7 as Ra,a8 as Da,a9 as Ma,aa as Ta,ab as za,ac as qa,ad as wa,ae as Ua}from"./vendor-icons-ZbtqR9a_.js";import{r as ka}from"./vendor-react-C5cPeI7L.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const h of document.querySelectorAll('link[rel="modulepreload"]'))p(h);new MutationObserver(h=>{for(const g of h)if(g.type==="childList")for(const o of g.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&p(o)}).observe(document,{childList:!0,subtree:!0});function u(h){const g={};return h.integrity&&(g.integrity=h.integrity),h.referrerPolicy&&(g.referrerPolicy=h.referrerPolicy),h.crossOrigin==="use-credentials"?g.credentials="include":h.crossOrigin==="anonymous"?g.credentials="omit":g.credentials="same-origin",g}function p(h){if(h.ep)return;h.ep=!0;const g=u(h);fetch(h.href,g)}})();var ze={exports:{}},pe={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xe;function Fa(){if(Xe)return pe;Xe=1;var t=ga(),n=Symbol.for("react.element"),u=Symbol.for("react.fragment"),p=Object.prototype.hasOwnProperty,h=t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,g={key:!0,ref:!0,__self:!0,__source:!0};function o(b,C,y){var A,a={},l=null,i=null;y!==void 0&&(l=""+y),C.key!==void 0&&(l=""+C.key),C.ref!==void 0&&(i=C.ref);for(A in C)p.call(C,A)&&!g.hasOwnProperty(A)&&(a[A]=C[A]);if(b&&b.defaultProps)for(A in C=b.defaultProps,C)a[A]===void 0&&(a[A]=C[A]);return{$$typeof:n,type:b,key:l,ref:i,props:a,_owner:h.current}}return pe.Fragment=u,pe.jsx=o,pe.jsxs=o,pe}var Ke;function Ba(){return Ke||(Ke=1,ze.exports=Fa()),ze.exports}var e=Ba(),Ae={},ea;function Ga(){if(ea)return Ae;ea=1;var t=ka();return Ae.createRoot=t.createRoot,Ae.hydrateRoot=t.hydrateRoot,Ae}var Va=Ga();function _a({onOpenSearch:t}){const[n,u]=d.useState(!1),[p,h]=d.useState(!1),[g,o]=d.useState(null),[b,C]=d.useState(null);d.useEffect(()=>(n?document.body.style.overflow="hidden":document.body.style.overflow="",()=>{document.body.style.overflow=""}),[n]);const y=l=>{o(i=>i===l?null:l),C(null)},A=l=>{C(i=>i===l?null:l)},a=l=>{u(!1),o(null),C(null),l&&window.location.hash===l&&window.dispatchEvent(new Event("hashchange"))};return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"national-ribbon","aria-hidden":"true",children:[e.jsx("span",{className:"ribbon-red"}),e.jsx("span",{className:"ribbon-white"}),e.jsx("span",{className:"ribbon-blue"})]}),e.jsxs("aside",{className:"top-bar",children:[e.jsxs("div",{className:"top-left",children:[e.jsxs("span",{className:"top-location",children:[e.jsx(F,{size:13}),e.jsx("span",{children:"Avda. Guillermo Leoz esq Pasaje Santa Catalina, Luque"})]}),e.jsxs("a",{href:"mailto:contacto@luque.gov.py",className:"top-mail",children:[e.jsx(Ge,{size:13}),e.jsx("span",{children:"contacto@luque.gov.py"})]})]}),e.jsxs("div",{className:"top-right",children:[e.jsxs("a",{href:"tel:+59521642215",className:"top-phone",children:[e.jsx(ce,{size:13}),e.jsx("span",{children:"+59521 642-215 int.161"})]}),e.jsxs("div",{className:"schedule-dropdown",onMouseEnter:()=>h(!0),onMouseLeave:()=>h(!1),onClick:()=>h(!p),children:[e.jsxs("span",{className:"schedule-trigger",children:[e.jsx(Q,{size:13}),e.jsx("span",{children:"Lun - Vie 7 a 13 h | Sab 7 a 11 h ▾"})]}),e.jsxs("ul",{className:`schedule-list ${p?"show":""}`,children:[e.jsx("li",{className:"schedule-header",children:"Horarios de Cajas y Gestiones:"}),e.jsxs("li",{children:[e.jsx("span",{children:"Lunes:"})," ",e.jsx("b",{children:"07:00 a 13:00 hs"})]}),e.jsxs("li",{children:[e.jsx("span",{children:"Martes:"})," ",e.jsx("b",{children:"07:00 a 13:00 hs"})]}),e.jsxs("li",{children:[e.jsx("span",{children:"Miércoles:"})," ",e.jsx("b",{children:"07:00 a 13:00 hs"})]}),e.jsxs("li",{children:[e.jsx("span",{children:"Jueves:"})," ",e.jsx("b",{children:"07:00 a 13:00 hs"})]}),e.jsxs("li",{children:[e.jsx("span",{children:"Viernes:"})," ",e.jsx("b",{children:"07:00 a 13:00 hs"})]}),e.jsxs("li",{children:[e.jsx("span",{children:"Sábado:"})," ",e.jsx("b",{children:"07:00 a 11:00 hs (Guardia)"})]}),e.jsxs("li",{children:[e.jsx("span",{children:"Domingo:"})," ",e.jsx("em",{children:"Cerrado"})]})]})]}),e.jsx("a",{href:"#directores",className:"btn-direcciones",onClick:()=>{h(!1)},children:"Direcciones ▾"})]})]}),e.jsx("header",{className:"main-header",children:e.jsxs("div",{className:"header-container",children:[e.jsx("div",{className:"logo-area",children:e.jsx("a",{href:"#inicio",className:"brand-logo-link","aria-label":"Municipalidad de Luque - Intendente Hugo Farías",children:e.jsx("img",{src:"/Logo_nuevo_muni_.png",alt:"Municipalidad de Luque - Intendente Hugo Farías",className:"logo-main-img"})})}),e.jsx("button",{className:"mobile-toggle",onClick:()=>u(!n),"aria-label":n?"Cerrar menú":"Abrir menú",children:n?e.jsx(k,{size:26}):e.jsx(fa,{size:26})}),e.jsxs("nav",{className:`main-nav ${n?"nav-mobile-open":""}`,children:[e.jsxs("ul",{className:"nav-list",children:[e.jsx("li",{className:"nav-item",children:e.jsx("a",{href:"#inicio",onClick:()=>u(!1),children:"INICIO"})}),e.jsxs("li",{className:"nav-item has-dropdown",children:[e.jsxs("a",{href:"#historia",onClick:l=>{window.innerWidth<=960&&(l.preventDefault(),y("ciudad"))},children:["CIUDAD ",e.jsx(K,{size:13,className:"nav-arrow"})]}),e.jsxs("ul",{className:`dropdown ${g==="ciudad"?"dropdown-open":""}`,children:[e.jsx("li",{children:e.jsx("a",{href:"#historia",onClick:()=>a("#historia"),children:"Historia"})}),e.jsx("li",{children:e.jsx("a",{href:"#lugares-historicos",onClick:()=>a("#lugares-historicos"),children:"Lugares y Edificios Históricos"})}),e.jsx("li",{children:e.jsx("a",{href:"#barrios",onClick:()=>a("#barrios"),children:"Barrios"})}),e.jsx("li",{children:e.jsx("a",{href:"#recreacion",onClick:()=>a("#recreacion"),children:"Recreación y Espacios Públicos"})}),e.jsx("li",{children:e.jsx("a",{href:"#eventos",onClick:()=>a("#eventos"),children:"Eventos"})}),e.jsx("li",{children:e.jsx("a",{href:"#mercados-ferias",onClick:()=>a("#mercados-ferias"),children:"Mercados y Ferias"})})]})]}),e.jsxs("li",{className:"nav-item has-dropdown",children:[e.jsxs("a",{href:"#intendente",onClick:l=>{window.innerWidth<=960&&(l.preventDefault(),y("gobierno"))},children:["GOBIERNO ",e.jsx(K,{size:13,className:"nav-arrow"})]}),e.jsxs("ul",{className:`dropdown ${g==="gobierno"?"dropdown-open":""}`,children:[e.jsx("li",{children:e.jsx("a",{href:"#intendente",onClick:()=>a("#intendente"),children:"Intendente Municipal"})}),e.jsx("li",{children:e.jsx("a",{href:"#junta-municipal",onClick:()=>a("#junta-municipal"),children:"Junta Municipal"})}),e.jsx("li",{children:e.jsx("a",{href:"#directores",onClick:()=>a("#directores"),children:"Directores"})})]})]}),e.jsxs("li",{className:"nav-item has-dropdown",children:[e.jsxs("a",{href:"#ordenanzas-municipales",onClick:l=>{window.innerWidth<=960&&(l.preventDefault(),y("transparencia"))},children:["TRANSPARENCIA ",e.jsx(K,{size:13,className:"nav-arrow"})]}),e.jsxs("ul",{className:`dropdown ${g==="transparencia"?"dropdown-open":""}`,children:[e.jsx("li",{children:e.jsx("a",{href:"#denuncias-consultas",onClick:()=>a("#denuncias-consultas"),children:"Denuncias O Consultas"})}),e.jsx("li",{children:e.jsx("a",{href:"#ordenanzas-municipales",onClick:()=>a("#ordenanzas-municipales"),children:"Ordenanzas Municipales"})}),e.jsx("li",{children:e.jsx("a",{href:"#resoluciones-municipales",onClick:()=>a("#resoluciones-municipales"),children:"Resoluciones Municipales"})}),e.jsx("li",{children:e.jsx("a",{href:"#fonacide",onClick:()=>a("#fonacide"),children:"Consejo Del FONACIDE"})}),e.jsx("li",{children:e.jsx("a",{href:"#normativas-legales-vigentes",onClick:()=>a("#normativas-legales-vigentes"),children:"Normativas Legales Vigentes"})}),e.jsx("li",{children:e.jsx("a",{href:"#presupuesto-general",onClick:()=>a("#presupuesto-general"),children:"Presupuesto General"})}),e.jsxs("li",{className:"has-sub-dropdown",children:[e.jsxs("a",{href:"#patip",onClick:l=>{window.innerWidth<=960?(l.preventDefault(),A("patip")):a("#patip")},children:[e.jsx("span",{children:"PATIP"}),e.jsx(P,{size:13,className:"sub-arrow"})]}),e.jsxs("ul",{className:`sub-dropdown ${b==="patip"?"sub-dropdown-open":""}`,children:[e.jsx("li",{children:e.jsx("a",{href:"#patip",onClick:()=>a("#patip"),children:"Matriz de Seguimiento Cumplimiento"})}),e.jsx("li",{children:e.jsx("a",{href:"#patip",onClick:()=>a("#patip"),children:"Plan Anual de Transparencia (PATIP)"})})]})]}),e.jsxs("li",{className:"has-sub-dropdown",children:[e.jsxs("a",{href:"#ley-5189",onClick:l=>{window.innerWidth<=960?(l.preventDefault(),A("ley5189")):a("#ley-5189")},children:[e.jsx("span",{children:"Ley 5189/14"}),e.jsx(P,{size:13,className:"sub-arrow"})]}),e.jsxs("ul",{className:`sub-dropdown ${b==="ley5189"?"sub-dropdown-open":""}`,children:[e.jsx("li",{children:e.jsx("a",{href:"#ley-5189/nomina-salarial-vigente",onClick:()=>a("#ley-5189/nomina-salarial-vigente"),children:"Salarios de Funcionarios Ley 5189/14"})}),e.jsx("li",{children:e.jsx("a",{href:"#ley-5189",onClick:()=>a("#ley-5189"),children:"Estructura y Remuneraciones"})})]})]}),e.jsx("li",{children:e.jsx("a",{href:"#ley-5282",onClick:()=>a("#ley-5282"),children:"Ley 5282/14"})}),e.jsxs("li",{className:"has-sub-dropdown",children:[e.jsxs("a",{href:"#ley-7089",onClick:l=>{window.innerWidth<=960?(l.preventDefault(),A("ley7089")):a("#ley-7089")},children:[e.jsx("span",{children:"LEY 7089/23"}),e.jsx(P,{size:13,className:"sub-arrow"})]}),e.jsxs("ul",{className:`sub-dropdown ${b==="ley7089"?"sub-dropdown-open":""}`,children:[e.jsx("li",{children:e.jsx("a",{href:"#ley-7089",onClick:()=>a("#ley-7089"),children:"Altas y Bajas – Resoluciones Ley 7089/23"})}),e.jsx("li",{children:e.jsx("a",{href:"#ley-7089",onClick:()=>a("#ley-7089"),children:"Marco Legal Conflicto de Intereses"})})]})]})]})]}),e.jsxs("li",{className:"nav-item has-dropdown",children:[e.jsxs("a",{href:"#gestiones-municipales",onClick:l=>{window.innerWidth<=960?(l.preventDefault(),y("gestiones")):a("#gestiones-municipales")},children:["GESTIONES MUNICIPALES ",e.jsx(K,{size:13,className:"nav-arrow"})]}),e.jsxs("ul",{className:`dropdown ${g==="gestiones"?"dropdown-open":""}`,children:[e.jsx("li",{children:e.jsx("a",{href:"#licencia-conducir",onClick:()=>a("#licencia-conducir"),children:"Registro de Conducir"})}),e.jsx("li",{children:e.jsx("a",{href:"#habilitacion-vehicular",onClick:()=>a("#habilitacion-vehicular"),children:"Habilitación de Vehículos"})}),e.jsx("li",{children:e.jsx("a",{href:"#gestiones-municipales",onClick:()=>a("#gestiones-municipales"),children:"Guía Completa de Trámites"})})]})]}),e.jsx("li",{className:"nav-item",children:e.jsx("a",{href:"#contacto",onClick:()=>u(!1),children:"CONTACTO"})})]}),e.jsxs("button",{className:"btn-search-trigger",onClick:t,title:"Buscar en el portal","aria-label":"Abrir buscador emergente",children:[e.jsx(U,{size:18}),e.jsx("span",{className:"search-btn-text",children:"Buscar"})]})]})]})})]})}const se=[{id:"santuario",image:"/santuario-luque-opt.jpg",imageDesktop:"/santuario-luque-opt.jpg",title:"Luque avanza con su gente y su historia",titleHtml:"Luque avanza <br>con su gente <br>y su historia",desc:"Bienvenidos al portal oficial del Gobierno Municipal de la Ciudad de Luque. Gestioná trámites, normativas y servicios cívicos al alcance de cada vecino.",btnMainText:"Explorar Trámites",btnMainHref:"#gestiones",btnSecText:"▶ Video Institucional",btnSecHref:"https://www.youtube.com/results?search_query=Municipalidad+de+Luque+Paraguay"},{id:"arpa",image:"/arpa-luque.jpg",imageDesktop:"/arpa-luque-desktop.jpg",title:"Cuna de la música, el arte, deporte y la tradición",titleHtml:"Cuna de la música, <br>el arte, deporte y la <br>tradición",desc:"Tierra de historia, cultura y tradición, cuna de grandes artistas y artesanos, donde la pasión por el deporte y los colores auriazules forman parte del orgullo y la identidad de su gente.",btnMainText:"Conocer Nuestra Ciudad",btnMainHref:"#historia",btnSecText:"Lugares Históricos",btnSecHref:"#lugares-historicos"},{id:"conmebol",image:"/Barrios-y-lugares-turisticos-de-LuqueOPC1.jpg",imageDesktop:"/Barrios-y-lugares-turisticos-de-LuqueOPC1.jpg",title:"Gestión moderna, cercana y transparente",titleHtml:"Gestión moderna, <br>cercana y <br>transparente",desc:"Optimizamos la atención ciudadana con trámites más ágiles: habilitación de rodados, patentes comerciales y libre acceso a la información pública.",btnMainText:"Gestiones Municipales",btnMainHref:"#gestiones-municipales",btnSecText:"Portal de Transparencia",btnSecHref:"#ordenanzas-municipales"}];function Ha(){const[t,n]=d.useState(0),u=d.useRef(null),p=()=>{u.current&&clearInterval(u.current),u.current=setInterval(()=>{n(o=>(o+1)%se.length)},6500)};d.useEffect(()=>(p(),()=>{u.current&&clearInterval(u.current)}),[]);const h=()=>{n(o=>(o+1)%se.length),p()},g=()=>{n(o=>(o-1+se.length)%se.length),p()};return e.jsxs("section",{className:"hero-slider",id:"inicio","aria-label":"Carrusel de bienvenida municipal",children:[se.map((o,b)=>{const C=b===t;return e.jsx("div",{className:`slide slide-${o.id||b} ${C?"active":""}`,style:{"--bg-desktop":`url('${o.imageDesktop||o.image}')`,"--bg-mobile":`url('${o.image}')`,backgroundImage:`url('${o.imageDesktop||o.image}')`},"aria-hidden":!C,children:e.jsxs("div",{className:"slide-content",children:[e.jsx("span",{className:"slide-badge",children:"GOBIERNO MUNICIPAL · CIUDAD DE LUQUE"}),e.jsx("h1",{className:"slide-title",dangerouslySetInnerHTML:{__html:o.titleHtml}}),e.jsx("p",{className:"slide-desc",children:o.desc}),e.jsxs("div",{className:"slide-actions",children:[e.jsxs("a",{href:o.btnMainHref,className:"btn-main",children:[e.jsx("span",{children:o.btnMainText}),e.jsx(G,{size:16})]}),e.jsx("a",{href:o.btnSecHref,target:o.btnSecHref.startsWith("http")?"_blank":"_self",rel:"noreferrer",className:"btn-video",children:o.btnSecText})]})]})},b)}),e.jsxs("div",{className:"slider-controls",children:[e.jsx("button",{className:"slider-btn",onClick:g,"aria-label":"Diapositiva anterior",title:"Anterior",children:e.jsx(ha,{size:20})}),e.jsx("div",{className:"slider-dots",children:se.map((o,b)=>e.jsx("button",{className:`slider-dot ${b===t?"active":""}`,onClick:()=>{n(b),p()},"aria-label":`Ir a la diapositiva ${b+1}`},b))}),e.jsx("button",{className:"slider-btn",onClick:h,"aria-label":"Diapositiva siguiente",title:"Siguiente",children:e.jsx(P,{size:20})})]})]})}const Ja=`import { useMemo, useState, useEffect, useRef, useCallback } from 'react';
import {
  ArrowUpRight,
  Search,
  CarFront,
  ShieldCheck,
  Building2,
  Newspaper,
  MapPin,
  Phone,
  Mail,
  Clock3,
  ChevronRight,
  ExternalLink,
  ChevronUp,
  FileText,
  BadgeAlert,
  FileCheck2,
  CalendarDays,
  UserCheck,
  BookOpen,
  Network,
  TrafficCone,
  X,
  Download,
  Eye
} from 'lucide-react';

import Header from './components/Header.jsx';
import HeroSlider from './components/HeroSlider.jsx';
import SearchModal from './components/SearchModal.jsx';
import SectionTitle from './components/SectionTitle.jsx';
import ServiceModal from './components/ServiceModal.jsx';
import { services, news, quickLinks, categories, municipalStats, mayorInfo } from './data/content.js';

// Páginas internas dedicadas
import HistoriaPage from './pages/HistoriaPage.jsx';
import LugaresHistoricosPage from './pages/LugaresHistoricosPage.jsx';
import BarriosPage from './pages/BarriosPage.jsx';
import RecreacionPage from './pages/RecreacionPage.jsx';
import EventosPage from './pages/EventosPage.jsx';
import MercadosFeriasPage from './pages/MercadosFeriasPage.jsx';
import GobiernoPage from './pages/GobiernoPage.jsx';
import TransparenciaPage from './pages/TransparenciaPage.jsx';
import GestionesPage from './pages/GestionesPage.jsx';

export default function App() {
  const [currentHash, setCurrentHash] = useState(() => window.location.hash || '#inicio');
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [selectedService, setSelectedService] = useState(null);
  const [manualModalOpen, setManualModalOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const searchInputRef = useRef(null);

  // Escuchar cambios en la URL (Hash Routing interno)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '#inicio';
      setCurrentHash(hash);

      const subpages = [
        '#historia',
        '#lugares-historicos',
        '#lugares-y-edificios-historicos',
        '#barrios',
        '#recreacion',
        '#recreacion-y-espacios-publicos',
        '#eventos',
        '#mercados-ferias',
        '#mercados-y-ferias',
        '#intendente',
        '#intendente-municipal',
        '#junta-municipal',
        '#concejales',
        '#concejales-municipales',
        '#directores',
        '#directores-municipales',
        '#gabinete',
        '#denuncias-consultas',
        '#denuncias',
        '#formulario-transparencia',
        '#ordenanzas-municipales',
        '#ordenanzas',
        '#normativas-legales-vigentes',
        '#normativas',
        '#resoluciones-municipales',
        '#resoluciones',
        '#fonacide',
        '#fonacide/plan-obras-priorizadas',
        '#consejo-del-fonacide',
        '#presupuesto-general',
        '#presupuesto',
        '#patip',
        '#matriz-patip',
        '#plan-anual-patip',
        '#ley-5189',
        '#ley-5189/nomina-salarial-vigente',
        '#salarios-de-funcionarios',
        '#estructura-remuneraciones',
        '#ley-5282',
        '#informacion-publica',
        '#ley-7089',
        '#conflicto-de-intereses',
        '#gestiones-municipales'
      ];

      if (subpages.includes(hash) || hash.startsWith('#gestiones-municipales/') || hash === '#inicio' || !hash) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (hash === '#licencia-conducir' || hash === '#registro-conducir') {
        const found = services.find((s) => s.id === 'licencia-conducir');
        if (found) setSelectedService(found);
        setTimeout(() => {
          const el = document.getElementById('gestiones');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else if (hash === '#habilitacion-vehicular' || hash === '#habilitacion-rodados') {
        const found = services.find((s) => s.id === 'habilitacion-vehicular');
        if (found) setSelectedService(found);
        setTimeout(() => {
          const el = document.getElementById('gestiones');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else if (hash === '#gestiones') {
        setTimeout(() => {
          const el = document.getElementById('gestiones');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        // Desplazamiento a sección del home
        try {
          const element = document.querySelector(hash);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        } catch {
          // ignore invalid query selector
        }
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Escuchar atajo Ctrl+K para abrir el buscador modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey && e.key === 'k') || (e.key === '/' && document.activeElement.tagName !== 'INPUT')) {
        e.preventDefault();
        setSearchModalOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Botón flotante para volver arriba
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setShowScrollTop(window.scrollY > 400);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredServices = useMemo(() => {
    const cleanQuery = query.trim().toLowerCase();
    return services.filter((s) => {
      const matchesCategory =
        activeCategory === 'Todos' || s.tag.toLowerCase() === activeCategory.toLowerCase();
      if (!matchesCategory) return false;
      if (!cleanQuery) return true;
      const haystack = (s.title + ' ' + s.description + ' ' + s.tag).toLowerCase();
      return haystack.includes(cleanQuery);
    });
  }, [query, activeCategory]);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToHome = useCallback(() => {
    window.location.hash = '#inicio';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Renderizado dinámico de la vista según la URL/Hash
  const renderViewContent = () => {
    if (currentHash === '#gestiones-municipales' || currentHash.startsWith('#gestiones-municipales/')) {
      const slug = currentHash.startsWith('#gestiones-municipales/')
        ? currentHash.slice('#gestiones-municipales/'.length)
        : '';
      return <GestionesPage selectedItemSlug={slug} onBackToHome={navigateToHome} />;
    }

    switch (currentHash) {
      // Menú CIUDAD
      case '#historia':
        return <HistoriaPage onBackToHome={navigateToHome} />;
      case '#lugares-historicos':
      case '#lugares-y-edificios-historicos':
        return <LugaresHistoricosPage onBackToHome={navigateToHome} />;
      case '#barrios':
        return <BarriosPage onBackToHome={navigateToHome} />;
      case '#recreacion':
      case '#recreacion-y-espacios-publicos':
        return <RecreacionPage onBackToHome={navigateToHome} />;
      case '#eventos':
        return <EventosPage onBackToHome={navigateToHome} />;
      case '#mercados-ferias':
      case '#mercados-y-ferias':
        return <MercadosFeriasPage onBackToHome={navigateToHome} />;

      // Menú GOBIERNO
      case '#intendente':
      case '#intendente-municipal':
      case '#biografia-intendente':
        return <GobiernoPage key={currentHash} defaultTab="intendente" onBackToHome={navigateToHome} />;
      case '#junta-municipal':
      case '#junta':
      case '#concejales':
      case '#concejales-municipales':
        return <GobiernoPage key={currentHash} defaultTab="junta" onBackToHome={navigateToHome} />;
      case '#directores':
      case '#directores-municipales':
      case '#gabinete':
        return <GobiernoPage key={currentHash} defaultTab="directores" onBackToHome={navigateToHome} />;

      // Menú TRANSPARENCIA
      case '#denuncias-consultas':
      case '#denuncias':
      case '#formulario-transparencia':
        return <TransparenciaPage key={currentHash} defaultTab="denuncias" onBackToHome={navigateToHome} />;
      case '#ordenanzas-municipales':
      case '#ordenanzas':
      case '#normativas-legales-vigentes':
      case '#normativas':
        return <TransparenciaPage key={currentHash} defaultTab="ordenanzas" onBackToHome={navigateToHome} />;
      case '#resoluciones-municipales':
      case '#resoluciones':
        return <TransparenciaPage key={currentHash} defaultTab="resoluciones" onBackToHome={navigateToHome} />;
      case '#fonacide':
      case '#consejo-del-fonacide':
        return <TransparenciaPage key={currentHash} defaultTab="fonacide" onBackToHome={navigateToHome} />;
      case '#fonacide/plan-obras-priorizadas':
        return <TransparenciaPage key={currentHash} defaultTab="fonacide" defaultFonacideView={true} onBackToHome={navigateToHome} />;
      case '#presupuesto-general':
      case '#presupuesto':
        return <TransparenciaPage key={currentHash} defaultTab="presupuesto" onBackToHome={navigateToHome} />;
      case '#patip':
      case '#matriz-patip':
      case '#plan-anual-patip':
        return <TransparenciaPage key={currentHash} defaultTab="patip" onBackToHome={navigateToHome} />;
      case '#patip/control-interno-mecip':
        return <TransparenciaPage key={currentHash} defaultTab="patip" defaultMecipView={true} onBackToHome={navigateToHome} />;
      case '#ley-5189':
      case '#salarios-de-funcionarios':
      case '#estructura-remuneraciones':
        return <TransparenciaPage key={currentHash} defaultTab="ley5189" onBackToHome={navigateToHome} />;
      case '#ley-5189/nomina-salarial-vigente':
        return <TransparenciaPage key={currentHash} defaultTab="ley5189" defaultNominaView={true} onBackToHome={navigateToHome} />;
      case '#ley-5282':
      case '#informacion-publica':
        return <TransparenciaPage key={currentHash} defaultTab="ley5282" onBackToHome={navigateToHome} />;
      case '#ley-7089':
      case '#conflicto-de-intereses':
        return <TransparenciaPage key={currentHash} defaultTab="ley7089" onBackToHome={navigateToHome} />;

      // VISTA PRINCIPAL (HOME)
      default:
        return (
          <>
            {/* HERO SLIDER ANIMADO MODERNO */}
            <HeroSlider />

            {/* SECCIÓN 1: DOCUMENTOS Y NORMATIVAS DESTACADAS */}
            <section className="featured-docs-section" aria-label="Documentos y normativas de interés">
              <div className="container">
                <div className="section-header-compact">
                  <span className="eyebrow-accent">PORTAL MUNICIPAL DE LUQUE</span>
                  <h2>Documentos y Disposiciones Oficiales</h2>
                  <p>Acceso directo a las normativas, organigramas y reglamentos de la administración pública municipal.</p>
                </div>

                <div className="grid-cards">
                  <div className="card">
                    <div className="card-top-icon">
                      <BookOpen size={24} />
                    </div>
                    <h3>📋 Manual de Funciones</h3>
                    <p>
                      Descripciones de las actividades que desarrollan cada puesto en todas las unidades
                      misionales y de asesoramiento de la Municipalidad de Luque.
                    </p>
                    <button
                      type="button"
                      className="btn-link"
                      onClick={() => setManualModalOpen(true)}
                      style={{ background: 'transparent', border: 0, padding: 0, cursor: 'pointer' }}
                    >
                      <span>VER MANUAL</span>
                      <span className="arrow-sym">→</span>
                    </button>
                  </div>

                  <div className="card">
                    <div className="card-top-icon">
                      <Network size={24} />
                    </div>
                    <h3>🏢 Organigrama Municipal</h3>
                    <p>
                      Representación gráfica de la estructura municipal y esquema sobre las relaciones
                      jerárquicas, secretarías y direcciones en vigor.
                    </p>
                    <a className="btn-link" href="#directores">
                      <span>VER ORGANIGRAMA</span>
                      <span className="arrow-sym">→</span>
                    </a>
                  </div>

                  <div className="card">
                    <div className="card-top-icon">
                      <TrafficCone size={24} />
                    </div>
                    <h3>🚦 Ordenanza de Tránsito 05/2024</h3>
                    <p>
                      Actualización del Reglamento General de Tránsito con el fin de mejorar la seguridad,
                      el estacionamiento y el bienestar común en Luque.
                    </p>
                    <a className="btn-link" href="#ordenanzas-municipales">
                      <span>VER ORDENANZA</span>
                      <span className="arrow-sym">→</span>
                    </a>
                  </div>
                </div>

                <div className="services-external-cta">
                  <a href="#gestiones-municipales" className="btn btn-navy">
                    <span>Ver Portal Completo de Gestiones por Dirección</span>
                    <ChevronRight size={16} />
                  </a>
                </div>
              </div>
            </section>

            {/* SECCIÓN 2: GESTIONES Y TRÁMITES PARA LA CIUDADANÍA */}
            <section className="services-section section-pad" id="gestiones">
              <div className="container">
                <SectionTitle
                  eyebrow="ATENCIÓN AL CONTRIBUYENTE"
                  title="Gestiones y Trámites Municipales"
                  description="Conocé los requisitos, aranceles, formularios y lugares de gestión para cada trámite en Luque."
                />

                {/* Buscador interactivo de trámites */}
                <div className="search-box-wrap" id="buscar">
                  <div className="search-field">
                    <Search size={20} className="search-field-icon" />
                    <input
                      id="search-input"
                      ref={searchInputRef}
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="¿Qué trámite estás buscando? (ej. registro de conducir, habilitación, obras, patentes...)"
                      aria-label="Buscar trámite municipal"
                    />
                    {query && (
                      <button
                        className="clear-search-btn"
                        onClick={() => setQuery('')}
                        aria-label="Borrar búsqueda"
                      >
                        ×
                      </button>
                    )}
                  </div>

                  {/* Categorías de filtro */}
                  <div className="category-filters" role="tablist" aria-label="Filtrar trámites por dependencia">
                    {categories.map((cat) => {
                      const count =
                        cat === 'Todos'
                          ? services.length
                          : services.filter((s) => s.tag.toLowerCase() === cat.toLowerCase()).length;
                      const isActive = activeCategory === cat;
                      return (
                        <button
                          key={cat}
                          className={\`cat-pill \${isActive ? 'active' : ''}\`}
                          onClick={() => setActiveCategory(cat)}
                          role="tab"
                          aria-selected={isActive}
                        >
                          <span>{cat}</span>
                          <span className="cat-count">{count}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Contador de resultados */}
                <div className="search-results-bar">
                  <span>
                    Mostrando <strong>{filteredServices.length}</strong> {filteredServices.length === 1 ? 'gestión' : 'gestiones'}
                    {activeCategory !== 'Todos' && \` en "\${activeCategory}"\`}
                    {query && \` para "\${query}"\`}
                  </span>
                  {(query || activeCategory !== 'Todos') && (
                    <button
                      className="btn-reset"
                      onClick={() => {
                        setQuery('');
                        setActiveCategory('Todos');
                      }}
                    >
                      Ver todas las gestiones
                    </button>
                  )}
                </div>

                {/* Grilla de trámites */}
                <div className="services-grid">
                  {filteredServices.map((s) => (
                    <div
                      className="service-item-card"
                      key={s.id}
                      onClick={() => setSelectedService(s)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedService(s);
                        }
                      }}
                    >
                      <div className="service-card-top">
                        <span className="service-icon-emoji" aria-hidden="true">{s.icon}</span>
                        <span className="service-category-badge">{s.tag}</span>
                      </div>
                      <h3>{s.title}</h3>
                      <p>{s.description}</p>
                      <div className="service-card-bottom">
                        <span className="service-action-link">
                          <span>Ver requisitos y horarios</span>
                          <ArrowUpRight size={15} />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="services-external-cta">
                  <a href="#gestiones-municipales" className="btn btn-navy">
                    <span>Ver Portal Completo de Gestiones por Dirección</span>
                    <ChevronRight size={16} />
                  </a>
                </div>
              </div>
            </section>

            {/* SECCIÓN 3: GOBIERNO E INTENDENCIA MUNICIPAL */}
            <section className="mayor-section" id="gobierno" aria-label="Intendencia Municipal de Luque">
              <div className="container mayor-container">
                <div className="mayor-photo-wrap">
                  <img
                    src={mayorInfo.image}
                    alt={\`Foto oficial de \${mayorInfo.name}\`}
                    className="mayor-photo"
                    width="280"
                    height="340"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="mayor-badge-seal">
                    <img src="/escudo-luque.png" alt="Sello de Luque" width="28" height="28" />
                    <span>ADMINISTRACIÓN MUNICIPAL</span>
                  </div>
                </div>

                <div className="mayor-content">
                  <span className="eyebrow-accent">GOBIERNO LOCAL · CIUDAD DE LUQUE</span>
                  <h2>{mayorInfo.name}</h2>
                  <span className="mayor-position">{mayorInfo.title}</span>
                  
                  <blockquote className="mayor-quote">
                    {mayorInfo.quote}
                  </blockquote>

                  <div className="mayor-commitments">
                    <div className="commitment-item">
                      <FileCheck2 size={18} className="commitment-icon" />
                      <div>
                        <strong>Gobierno Transparente</strong>
                        <small>Rendición de cuentas continua y control interno MECIP</small>
                      </div>
                    </div>
                    <div className="commitment-item">
                      <UserCheck size={18} className="commitment-icon" />
                      <div>
                        <strong>Cercanía con los Barrios</strong>
                        <small>Atención a comisiones vecinales y presencia en territorio</small>
                      </div>
                    </div>
                  </div>

                  <div className="mayor-actions">
                    <a
                      href="#junta-municipal"
                      className="btn btn-navy"
                    >
                      <span>Ver Junta Municipal de Luque</span>
                      <ChevronRight size={15} />
                    </a>
                    <a
                      href="#directores"
                      className="btn btn-outline-navy"
                    >
                      <span>Gabinete de Directores</span>
                      <ChevronRight size={15} />
                    </a>
                  </div>
                </div>

                <div className="services-external-cta">
                  <a href="#gestiones-municipales" className="btn btn-navy">
                    <span>Ver Portal Completo de Gestiones por Dirección</span>
                    <ChevronRight size={16} />
                  </a>
                </div>
              </div>
            </section>

            {/* SECCIÓN 4: LA CIUDAD (HISTORIA, PATRIMONIO Y COMUNIDAD) */}
            <section className="city-heritage-section" id="ciudad">
              <div className="heritage-grid">
                <div className="heritage-image-box">
                  <img
                    src="/santuario-luque-opt.jpg"
                    alt="Santuario Nuestra Señora del Rosario en el centro de Luque"
                    loading="lazy"
                    decoding="async"
                    width="900"
                    height="600"
                  />
                  <div className="heritage-image-caption">
                    <b>SANTUARIO NUESTRA SEÑORA DEL ROSARIO</b>
                    <span>Patrimonio arquitectónico, histórico y cultural de Luque</span>
                  </div>
                </div>

                <div className="heritage-text-box">
                  <span className="eyebrow-accent">IDENTIDAD, HISTORIA Y CULTURA</span>
                  <h2>Luque: Cuna de la música, el arte de la filigrana y la tradición</h2>
                  <p>
                    Sede de la histórica primera estación de tren del Paraguay en 1861 y cuna de maestros artesanos,
                    Luque es la tercera ciudad más importante de la República.
                  </p>
                  <p>
                    Reconocida por sus orfebres en <strong>filigrana de oro y plata</strong>, la fabricación artesanal de
                    <strong> arpas y guitarras</strong>, y la inquebrantable pasión auriazul de su pueblo.
                  </p>

                  <div className="stats-cards-grid">
                    {municipalStats.map((st) => (
                      <div key={st.label} className="stat-box">
                        <b>{st.value}</b>
                        <span className="stat-title">{st.label}</span>
                        <small>{st.desc}</small>
                      </div>
                    ))}
                  </div>

                  <div style={{ marginTop: '1.8rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <a href="#historia" className="btn btn-navy">
                      <span>Ver Historia Completa</span>
                      <ChevronRight size={15} />
                    </a>
                    <a href="#lugares-historicos" className="btn btn-outline-navy">
                      <span>Lugares y Monumentos</span>
                      <ChevronRight size={15} />
                    </a>
                  </div>
                </div>

                <div className="services-external-cta">
                  <a href="#gestiones-municipales" className="btn btn-navy">
                    <span>Ver Portal Completo de Gestiones por Dirección</span>
                    <ChevronRight size={16} />
                  </a>
                </div>
              </div>
            </section>

            {/* SECCIÓN 5: NOTICIAS Y COMUNICADOS MUNICIPALES */}
            <section className="news-municipal-section section-pad" id="noticias">
              <div className="container">
                <SectionTitle
                  eyebrow="COMUNICACIÓN CIUDADANA"
                  title="Noticias y Actualidad Municipal"
                  description="Proyectos en marcha, avisos a la comunidad y actividades culturales en los barrios de Luque."
                />

                <div className="news-articles-grid">
                  {news.map((n) => (
                    <article className="news-item-card" key={n.title}>
                      <a
                        href={n.link || '#noticias'}
                        className="news-item-image-wrap"
                        aria-label={\`Leer artículo: \${n.title}\`}
                      >
                        <img
                          src={n.image}
                          alt={n.title}
                          loading="lazy"
                          decoding="async"
                          width="600"
                          height="380"
                        />
                        <span className="news-read-pill">{n.category}</span>
                      </a>
                      <div className="news-item-body">
                        <div className="news-date-row">
                          <CalendarDays size={13} />
                          <small>{n.date} · {n.readTime}</small>
                        </div>
                        <h3>{n.title}</h3>
                        <p>{n.summary}</p>
                        <a className="news-read-more" href={n.link || '#noticias'}>
                          <span>Leer comunicado</span>
                          <ChevronRight size={15} />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="services-external-cta">
                  <a href="#gestiones-municipales" className="btn btn-navy">
                    <span>Ver Portal Completo de Gestiones por Dirección</span>
                    <ChevronRight size={16} />
                  </a>
                </div>
              </div>
            </section>

            {/* SECCIÓN 6: TRANSPARENCIA Y CONTROL PÚBLICO */}
            <section className="transparency-gov-section" id="transparencia">
              <div className="container transparency-container">
                <div className="transparency-intro">
                  <div className="transparency-badge">
                    <ShieldCheck size={18} />
                    <span>GOBIERNO ABIERTO Y TRANSPARENCIA ACTIVA</span>
                  </div>
                  <h2>Control Institucional y Acceso a la Información</h2>
                  <p>
                    Garantizamos el cumplimiento de la <strong>Ley 5282/2014</strong> de Libre Acceso Ciudadano a la Información,
                    el destino de los fondos del <strong>FONACIDE</strong> y la rendición periódica del presupuesto municipal.
                  </p>
                  <div className="transparency-buttons">
                    <a
                      className="btn btn-gold"
                      href="#patip"
                    >
                      <span>Portal MECIP y Auditorías</span>
                      <ChevronRight size={15} />
                    </a>
                    <a
                      className="btn btn-transparency"
                      href="#fonacide"
                    >
                      <span>Consejo FONACIDE</span>
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                </div>

                <div className="transparency-links-panel">
                  <a href="#patip" className="transparency-row">
                    <div className="transparency-row-text">
                      <b>Control Interno MECIP</b>
                      <small>Informes del Modelo Estándar de Control Interno para Instituciones Públicas</small>
                    </div>
                    <ArrowUpRight className="transparency-row-arrow" size={18} />
                  </a>
                  <a href="#ley-5189" className="transparency-row">
                    <div className="transparency-row-text">
                      <b>Ley 5189/14 (Nóminas y Salarios)</b>
                      <small>Publicación mensual de remuneraciones, viáticos y nómina de funcionarios</small>
                    </div>
                    <ArrowUpRight className="transparency-row-arrow" size={18} />
                  </a>
                  <a href="https://www.contrataciones.gov.py/" target="_blank" rel="noreferrer" className="transparency-row">
                    <div className="transparency-row-text">
                      <b>Licitaciones y Contrataciones (DNCP)</b>
                      <small>Procesos de compras públicas transparentes para obras y suministros ↗</small>
                    </div>
                    <ExternalLink className="transparency-row-arrow" size={18} />
                  </a>
                  <a href="#ordenanzas-municipales" className="transparency-row">
                    <div className="transparency-row-text">
                      <b>Ordenanzas y Resoluciones</b>
                      <small>Normativas de tránsito, ordenamiento territorial y tributos vigentes</small>
                    </div>
                    <ArrowUpRight className="transparency-row-arrow" size={18} />
                  </a>
                </div>

                <div className="services-external-cta">
                  <a href="#gestiones-municipales" className="btn btn-navy">
                    <span>Ver Portal Completo de Gestiones por Dirección</span>
                    <ChevronRight size={16} />
                  </a>
                </div>
              </div>
            </section>

            {/* SECCIÓN 7: CONTACTO Y SEDE MUNICIPAL */}
            <section className="contact-gov-section section-pad" id="contacto">
              <div className="container">
                <SectionTitle
                  eyebrow="ATENCIÓN AL VECINO"
                  title="Sede Municipal y Horarios de Atención"
                  description="Conocé las vías oficiales de contacto, mesa de entrada y ubicación de la Municipalidad de Luque."
                />

                <div className="contact-boxes-grid">
                  <a
                    href="https://maps.google.com/?q=Municipalidad+de+Luque+Guillermo+Leoz"
                    target="_blank"
                    rel="noreferrer"
                    className="contact-box contact-box-link"
                  >
                    <div className="contact-box-icon">
                      <MapPin size={22} />
                    </div>
                    <div className="contact-box-content">
                      <b>Sede Central</b>
                      <small>Avda. Guillermo Leoz esq. Pasaje Santa Catalina, Luque</small>
                      <span className="contact-link-action">Abrir mapa en Google Maps ↗</span>
                    </div>
                  </a>

                  <div className="contact-box">
                    <div className="contact-box-icon">
                      <Clock3 size={22} />
                    </div>
                    <div className="contact-box-content">
                      <b>Horario de Atención y Cajas</b>
                      <small>Lunes a viernes de 07:00 a 13:00 hs | Sábados de 07:00 a 11:00 hs</small>
                      <span className="contact-note-tag">Mesa de Entrada y Tránsito abiertas</span>
                    </div>
                  </div>

                  <a href="tel:+59521642215" className="contact-box contact-box-link">
                    <div className="contact-box-icon">
                      <Phone size={22} />
                    </div>
                    <div className="contact-box-content">
                      <b>Central Telefónica</b>
                      <small>+59521 642-215 int.161 / (021) 642 217</small>
                      <span className="contact-link-action">Llamar a la central ↗</span>
                    </div>
                  </a>

                  <div className="contact-box">
                    <div className="contact-box-icon">
                      <Mail size={22} />
                    </div>
                    <div className="contact-box-content">
                      <b>Mesa de Entrada y Correo</b>
                      <small>Consultas y expedientes institucionales</small>
                      <span className="contact-note-tag">contacto@luque.gov.py</span>
                    </div>
                  </div>
                </div>

                <div className="services-external-cta">
                  <a href="#gestiones-municipales" className="btn btn-navy">
                    <span>Ver Portal Completo de Gestiones por Dirección</span>
                    <ChevronRight size={16} />
                  </a>
                </div>
              </div>
            </section>
          </>
        );
    }
  };

  return (
    <>
      {/* Cabecera institucional moderna con menú y enlaces reales de Luque */}
      <Header onOpenSearch={() => setSearchModalOpen(true)} />

      <main id="main-content">
        {renderViewContent()}
      </main>

      {/* FOOTER INSTITUCIONAL CON ESCUDO Y ENLACES OFICIALES */}
      <footer className="footer-gov">
        <div className="container footer-gov-top">
          <div className="footer-brand-column">
            <div className="footer-brand-header">
              <img
                src="/escudo-luque.png"
                alt="Escudo Municipal de Luque"
                className="footer-escudo"
                width="48"
                height="48"
              />
              <div className="footer-brand-title">
                <b>SOMOS LUQUE</b>
                <small>Municipalidad de Luque · República del Paraguay</small>
              </div>
            </div>
            <p className="footer-text">
              Portal ciudadano de la Municipalidad de Luque. Comprometidos con el desarrollo urbano,
              la preservación de nuestra cultura y la transparencia al servicio de cada habitante luqueño.
            </p>
          </div>

          <div className="footer-links-column">
            <h4>Secciones del Portal</h4>
            <ul>
              <li><a href="#historia">Historia de Luque</a></li>
              <li><a href="#lugares-historicos">Lugares Históricos</a></li>
              <li><a href="#barrios">Barrios y Compañías</a></li>
              <li><a href="#recreacion">Espacios Públicos</a></li>
              <li><a href="#eventos">Eventos y Festividades</a></li>
              <li><a href="#mercados-ferias">Mercados y Ferias</a></li>
              <li><a href="#intendente">Intendente Municipal</a></li>
              <li><a href="#junta-municipal">Junta Municipal</a></li>
              <li><a href="#ordenanzas-municipales">Transparencia y FONACIDE</a></li>
            </ul>
          </div>

          <div className="footer-links-column">
            <h4>Enlaces del Estado</h4>
            <ul>
              <li><a href="https://informacionpublica.paraguay.gov.py/" target="_blank" rel="noreferrer">Portal de Información Pública ↗</a></li>
              <li><a href="https://www.contrataciones.gov.py/" target="_blank" rel="noreferrer">Contrataciones Públicas (DNCP) ↗</a></li>
              <li><a href="https://www.contraloria.gov.py/" target="_blank" rel="noreferrer">Contraloría General (CGR) ↗</a></li>
              <li><a href="https://www.policianacional.gov.py/" target="_blank" rel="noreferrer">Policía Nacional ↗</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-gov-bottom">
          <div className="container footer-gov-bottom-inner">
            <span>© {new Date().getFullYear()} Municipalidad de Luque. Portal Ciudadano Optimizado.</span>
            <span>Luque, Departamento Central · Paraguay</span>
          </div>
        </div>
      </footer>

      {/* Modal emergente de búsqueda en pantalla completa */}
      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onSelectService={(service) => setSelectedService(service)}
      />

      {/* Modal interactivo de requisitos y documentación de trámites */}
      {selectedService && (
        <ServiceModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}

      {/* Modal local del Manual de Funciones */}
      {manualModalOpen && (
        <div
          className="resolucion-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="manual-funciones-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setManualModalOpen(false);
          }}
        >
          <div className="resolucion-modal-container gestion-detail-modal">
            <div className="resolucion-modal-header">
              <div>
                <span style={{ background: '#f5a623', color: '#0b2265', fontWeight: '800', fontSize: '0.74rem', padding: '3px 9px', borderRadius: '4px', textTransform: 'uppercase' }}>
                  DOCUMENTO INSTITUCIONAL
                </span>
                <h3 id="manual-funciones-title">Manual de Funciones de la Municipalidad de Luque</h3>
              </div>
              <button
                type="button"
                className="resolucion-modal-close"
                onClick={() => setManualModalOpen(false)}
                aria-label="Cerrar Manual de Funciones"
              >
                <X size={20} />
              </button>
            </div>
            <div className="resolucion-modal-body">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.85rem' }}>
                <span style={{ fontSize: '0.86rem', color: '#475569', fontWeight: 600 }}>
                  Descripciones de cargos y funciones — Repositorio local del portal
                </span>
                <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                  <a
                    href="./documentos/manual-de-funciones.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-source-doc"
                  >
                    <Eye size={14} />
                    <span>Abrir PDF en pestaña</span>
                  </a>
                  <a
                    href="./documentos/manual-de-funciones.pdf"
                    download="Manual_de_Funciones_Municipalidad_Luque.pdf"
                    className="btn-download-doc"
                  >
                    <Download size={14} />
                    <span>Descargar PDF</span>
                  </a>
                </div>
              </div>
              <div className="gestion-pdf-viewer-frame">
                <iframe
                  src="./documentos/manual-de-funciones.pdf"
                  title="Manual de Funciones de la Municipalidad de Luque"
                  style={{ width: '100%', height: '500px', border: 0, display: 'block' }}
                />
              </div>
            </div>
            <div className="modal-footer" style={{ padding: '1rem 1.5rem', background: '#f8fafc', borderTop: '1px solid #e2e8f0', marginTop: 0 }}>
              <button type="button" className="btn btn-outline-dark" onClick={() => setManualModalOpen(false)}>
                Cerrar
              </button>
              <a
                href="./documentos/manual-de-funciones.pdf"
                download="Manual_de_Funciones_Municipalidad_Luque.pdf"
                className="btn btn-navy"
              >
                <Download size={15} />
                <span>Descargar Manual de Funciones</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Botón flotante para volver arriba */}
      {showScrollTop && (
        <button
          className="scroll-top-floating"
          onClick={scrollToTop}
          aria-label="Volver arriba"
          title="Volver arriba"
        >
          <ChevronUp size={22} />
        </button>
      )}
    </>
  );
}
`,Ya=`import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const BarriosMap = ({ className, style }) => {
  const [barriosData, setBarriosData] = useState(null);
  const [subbarriosData, setSubbarriosData] = useState(null);

  useEffect(() => {
    fetch('/data/barrios-luque.geojson')
      .then((res) => res.json())
      .then(setBarriosData)
      .catch(console.error);
    fetch('/data/subbarrios-luque.geojson')
      .then((res) => res.json())
      .then(setSubbarriosData)
      .catch(console.error);
  }, []);

  const onEachFeature = (feature, layer) => {
    if (feature.properties && feature.properties.name) {
      layer.bindPopup(feature.properties.name);
    }
  };

  return (
    <MapContainer
      center={[-25.254141, -57.457643]}
      zoom={13}
      style={style}
      className={className}
      scrollWheelZoom={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {barriosData && (
        <GeoJSON data={barriosData} onEachFeature={onEachFeature} style={{ color: '#0066ff', weight: 2 }} />
      )}
      {subbarriosData && (
        <GeoJSON data={subbarriosData} onEachFeature={onEachFeature} style={{ color: '#ff6600', weight: 1, dashArray: '3' }} />
      )}
    </MapContainer>
  );
};

export default BarriosMap;
`,$a=`import { useState, useEffect } from 'react';
import { Menu, X, Search, ChevronDown, ChevronRight, Phone, MapPin, Mail, Clock } from 'lucide-react';

export default function Header({ onOpenSearch }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activeSubDropdown, setActiveSubDropdown] = useState(null);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const toggleDropdown = (name) => {
    setActiveDropdown((prev) => (prev === name ? null : name));
    setActiveSubDropdown(null);
  };

  const toggleSubDropdown = (name) => {
    setActiveSubDropdown((prev) => (prev === name ? null : name));
  };

  const handleNavClick = (targetHash) => {
    setMobileOpen(false);
    setActiveDropdown(null);
    setActiveSubDropdown(null);
    if (targetHash && window.location.hash === targetHash) {
      window.dispatchEvent(new Event('hashchange'));
    }
  };

  return (
    <>
      {/* Cinta tricolor paraguaya en la parte superior */}
      <div className="national-ribbon" aria-hidden="true">
        <span className="ribbon-red"></span>
        <span className="ribbon-white"></span>
        <span className="ribbon-blue"></span>
      </div>

      {/* BARRA SUPERIOR CON HORARIOS INTERACTIVOS Y DATOS REALES DE LUQUE */}
      <aside className="top-bar">
        <div className="top-left">
          <span className="top-location">
            <MapPin size={13} />
            <span>Avda. Guillermo Leoz esq Pasaje Santa Catalina, Luque</span>
          </span>
          <a href="mailto:contacto@luque.gov.py" className="top-mail">
            <Mail size={13} />
            <span>contacto@luque.gov.py</span>
          </a>
        </div>

        <div className="top-right">
          <a href="tel:+59521642215" className="top-phone">
            <Phone size={13} />
            <span>+59521 642-215 int.161</span>
          </a>

          {/* Desplegable de Horarios Interactivos */}
          <div
            className="schedule-dropdown"
            onMouseEnter={() => setScheduleOpen(true)}
            onMouseLeave={() => setScheduleOpen(false)}
            onClick={() => setScheduleOpen(!scheduleOpen)}
          >
            <span className="schedule-trigger">
              <Clock size={13} />
              <span>Lun - Vie 7 a 13 h | Sab 7 a 11 h ▾</span>
            </span>
            <ul className={\`schedule-list \${scheduleOpen ? 'show' : ''}\`}>
              <li className="schedule-header">Horarios de Cajas y Gestiones:</li>
              <li><span>Lunes:</span> <b>07:00 a 13:00 hs</b></li>
              <li><span>Martes:</span> <b>07:00 a 13:00 hs</b></li>
              <li><span>Miércoles:</span> <b>07:00 a 13:00 hs</b></li>
              <li><span>Jueves:</span> <b>07:00 a 13:00 hs</b></li>
              <li><span>Viernes:</span> <b>07:00 a 13:00 hs</b></li>
              <li><span>Sábado:</span> <b>07:00 a 11:00 hs (Guardia)</b></li>
              <li><span>Domingo:</span> <em>Cerrado</em></li>
            </ul>
          </div>

          <a
            href="#directores"
            className="btn-direcciones"
            onClick={() => {
              setScheduleOpen(false);
            }}
          >
            Direcciones ▾
          </a>
        </div>
      </aside>

      {/* CABECERA PRINCIPAL Y NAVEGACIÓN */}
      <header className="main-header">
        <div className="header-container">
          {/* Logotipo institucional */}
          <div className="logo-area">
            <a
              href="#inicio"
              className="brand-logo-link"
              aria-label="Municipalidad de Luque - Intendente Hugo Farías"
            >
              <img
                src="/Logo_nuevo_muni_.png"
                alt="Municipalidad de Luque - Intendente Hugo Farías"
                className="logo-main-img"
              />
            </a>
          </div>

          {/* Botón menú móvil */}
          <button
            className="mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

          {/* Menú de Navegación con Dropdowns Multinivel */}
          <nav className={\`main-nav \${mobileOpen ? 'nav-mobile-open' : ''}\`}>
            <ul className="nav-list">
              {/* INICIO */}
              <li className="nav-item">
                <a href="#inicio" onClick={() => setMobileOpen(false)}>
                  INICIO
                </a>
              </li>

              {/* CIUDAD ▾ */}
              <li className="nav-item has-dropdown">
                <a
                  href="#historia"
                  onClick={(e) => {
                    if (window.innerWidth <= 960) {
                      e.preventDefault();
                      toggleDropdown('ciudad');
                    }
                  }}
                >
                  CIUDAD <ChevronDown size={13} className="nav-arrow" />
                </a>
                <ul className={\`dropdown \${activeDropdown === 'ciudad' ? 'dropdown-open' : ''}\`}>
                  <li>
                    <a
                      href="#historia"
                      onClick={() => handleNavClick('#historia')}
                    >
                      Historia
                    </a>
                  </li>
                  <li>
                    <a
                      href="#lugares-historicos"
                      onClick={() => handleNavClick('#lugares-historicos')}
                    >
                      Lugares y Edificios Históricos
                    </a>
                  </li>
                  <li>
                    <a
                      href="#barrios"
                      onClick={() => handleNavClick('#barrios')}
                    >
                      Barrios
                    </a>
                  </li>
                  <li>
                    <a
                      href="#recreacion"
                      onClick={() => handleNavClick('#recreacion')}
                    >
                      Recreación y Espacios Públicos
                    </a>
                  </li>
                  <li>
                    <a
                      href="#eventos"
                      onClick={() => handleNavClick('#eventos')}
                    >
                      Eventos
                    </a>
                  </li>
                  <li>
                    <a
                      href="#mercados-ferias"
                      onClick={() => handleNavClick('#mercados-ferias')}
                    >
                      Mercados y Ferias
                    </a>
                  </li>
                </ul>
              </li>

              {/* GOBIERNO ▾ */}
              <li className="nav-item has-dropdown">
                <a
                  href="#intendente"
                  onClick={(e) => {
                    if (window.innerWidth <= 960) {
                      e.preventDefault();
                      toggleDropdown('gobierno');
                    }
                  }}
                >
                  GOBIERNO <ChevronDown size={13} className="nav-arrow" />
                </a>
                <ul className={\`dropdown \${activeDropdown === 'gobierno' ? 'dropdown-open' : ''}\`}>
                  <li>
                    <a
                      href="#intendente"
                      onClick={() => handleNavClick('#intendente')}
                    >
                      Intendente Municipal
                    </a>
                  </li>
                  <li>
                    <a
                      href="#junta-municipal"
                      onClick={() => handleNavClick('#junta-municipal')}
                    >
                      Junta Municipal
                    </a>
                  </li>
                  <li>
                    <a
                      href="#directores"
                      onClick={() => handleNavClick('#directores')}
                    >
                      Directores
                    </a>
                  </li>
                </ul>
              </li>

              {/* TRANSPARENCIA ▾ */}
              <li className="nav-item has-dropdown">
                <a
                  href="#ordenanzas-municipales"
                  onClick={(e) => {
                    if (window.innerWidth <= 960) {
                      e.preventDefault();
                      toggleDropdown('transparencia');
                    }
                  }}
                >
                  TRANSPARENCIA <ChevronDown size={13} className="nav-arrow" />
                </a>
                <ul className={\`dropdown \${activeDropdown === 'transparencia' ? 'dropdown-open' : ''}\`}>
                  {/* 1. Denuncias O Consultas */}
                  <li>
                    <a
                      href="#denuncias-consultas"
                      onClick={() => handleNavClick('#denuncias-consultas')}
                    >
                      Denuncias O Consultas
                    </a>
                  </li>

                  {/* 2. Ordenanzas Municipales */}
                  <li>
                    <a
                      href="#ordenanzas-municipales"
                      onClick={() => handleNavClick('#ordenanzas-municipales')}
                    >
                      Ordenanzas Municipales
                    </a>
                  </li>

                  {/* 3. Resoluciones Municipales */}
                  <li>
                    <a
                      href="#resoluciones-municipales"
                      onClick={() => handleNavClick('#resoluciones-municipales')}
                    >
                      Resoluciones Municipales
                    </a>
                  </li>

                  {/* 4. Consejo Del FONACIDE */}
                  <li>
                    <a
                      href="#fonacide"
                      onClick={() => handleNavClick('#fonacide')}
                    >
                      Consejo Del FONACIDE
                    </a>
                  </li>

                  {/* 5. Normativas Legales Vigentes */}
                  <li>
                    <a
                      href="#normativas-legales-vigentes"
                      onClick={() => handleNavClick('#normativas-legales-vigentes')}
                    >
                      Normativas Legales Vigentes
                    </a>
                  </li>

                  {/* 6. Presupuesto General */}
                  <li>
                    <a
                      href="#presupuesto-general"
                      onClick={() => handleNavClick('#presupuesto-general')}
                    >
                      Presupuesto General
                    </a>
                  </li>

                  {/* 7. PATIP ▸ */}
                  <li className="has-sub-dropdown">
                    <a
                      href="#patip"
                      onClick={(e) => {
                        if (window.innerWidth <= 960) {
                          e.preventDefault();
                          toggleSubDropdown('patip');
                        } else {
                          handleNavClick('#patip');
                        }
                      }}
                    >
                      <span>PATIP</span>
                      <ChevronRight size={13} className="sub-arrow" />
                    </a>
                    <ul className={\`sub-dropdown \${activeSubDropdown === 'patip' ? 'sub-dropdown-open' : ''}\`}>
                      <li>
                        <a
                          href="#patip"
                          onClick={() => handleNavClick('#patip')}
                        >
                          Matriz de Seguimiento Cumplimiento
                        </a>
                      </li>
                      <li>
                        <a
                          href="#patip"
                          onClick={() => handleNavClick('#patip')}
                        >
                          Plan Anual de Transparencia (PATIP)
                        </a>
                      </li>
                    </ul>
                  </li>

                  {/* 8. Ley 5189/14 ▸ */}
                  <li className="has-sub-dropdown">
                    <a
                      href="#ley-5189"
                      onClick={(e) => {
                        if (window.innerWidth <= 960) {
                          e.preventDefault();
                          toggleSubDropdown('ley5189');
                        } else {
                          handleNavClick('#ley-5189');
                        }
                      }}
                    >
                      <span>Ley 5189/14</span>
                      <ChevronRight size={13} className="sub-arrow" />
                    </a>
                    <ul className={\`sub-dropdown \${activeSubDropdown === 'ley5189' ? 'sub-dropdown-open' : ''}\`}>
                      <li>
                        <a
                          href="#ley-5189/nomina-salarial-vigente"
                          onClick={() => handleNavClick('#ley-5189/nomina-salarial-vigente')}
                        >
                          Salarios de Funcionarios Ley 5189/14
                        </a>
                      </li>
                      <li>
                        <a
                          href="#ley-5189"
                          onClick={() => handleNavClick('#ley-5189')}
                        >
                          Estructura y Remuneraciones
                        </a>
                      </li>
                    </ul>
                  </li>

                  {/* 9. Ley 5282/14 */}
                  <li>
                    <a
                      href="#ley-5282"
                      onClick={() => handleNavClick('#ley-5282')}
                    >
                      Ley 5282/14
                    </a>
                  </li>

                  {/* 10. LEY 7089/23 ▸ */}
                  <li className="has-sub-dropdown">
                    <a
                      href="#ley-7089"
                      onClick={(e) => {
                        if (window.innerWidth <= 960) {
                          e.preventDefault();
                          toggleSubDropdown('ley7089');
                        } else {
                          handleNavClick('#ley-7089');
                        }
                      }}
                    >
                      <span>LEY 7089/23</span>
                      <ChevronRight size={13} className="sub-arrow" />
                    </a>
                    <ul className={\`sub-dropdown \${activeSubDropdown === 'ley7089' ? 'sub-dropdown-open' : ''}\`}>
                      <li>
                        <a
                          href="#ley-7089"
                          onClick={() => handleNavClick('#ley-7089')}
                        >
                          Altas y Bajas – Resoluciones Ley 7089/23
                        </a>
                      </li>
                      <li>
                        <a
                          href="#ley-7089"
                          onClick={() => handleNavClick('#ley-7089')}
                        >
                          Marco Legal Conflicto de Intereses
                        </a>
                      </li>
                    </ul>
                  </li>
                </ul>
              </li>

              {/* GESTIONES MUNICIPALES ▾ */}
              <li className="nav-item has-dropdown">
                <a
                  href="#gestiones-municipales"
                  onClick={(e) => {
                    if (window.innerWidth <= 960) {
                      e.preventDefault();
                      toggleDropdown('gestiones');
                    } else {
                      handleNavClick('#gestiones-municipales');
                    }
                  }}
                >
                  GESTIONES MUNICIPALES <ChevronDown size={13} className="nav-arrow" />
                </a>
                <ul className={\`dropdown \${activeDropdown === 'gestiones' ? 'dropdown-open' : ''}\`}>
                  <li>
                    <a
                      href="#licencia-conducir"
                      onClick={() => handleNavClick('#licencia-conducir')}
                    >
                      Registro de Conducir
                    </a>
                  </li>
                  <li>
                    <a
                      href="#habilitacion-vehicular"
                      onClick={() => handleNavClick('#habilitacion-vehicular')}
                    >
                      Habilitación de Vehículos
                    </a>
                  </li>
                  <li>
                    <a
                      href="#gestiones-municipales"
                      onClick={() => handleNavClick('#gestiones-municipales')}
                    >
                      Guía Completa de Trámites
                    </a>
                  </li>
                </ul>
              </li>

              {/* CONTACTO */}
              <li className="nav-item">
                <a href="#contacto" onClick={() => setMobileOpen(false)}>
                  CONTACTO
                </a>
              </li>
            </ul>

            {/* BOTÓN BUSCADOR MODERNO */}
            <button
              className="btn-search-trigger"
              onClick={onOpenSearch}
              title="Buscar en el portal"
              aria-label="Abrir buscador emergente"
            >
              <Search size={18} />
              <span className="search-btn-text">Buscar</span>
            </button>
          </nav>
        </div>
      </header>
    </>
  );
}
`,Za=`import { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, Play, ChevronLeft, ChevronRight } from 'lucide-react';

const slidesData = [
  {
    id: 'santuario',
    image: '/santuario-luque-opt.jpg',
    imageDesktop: '/santuario-luque-opt.jpg',
    title: 'Luque avanza con su gente y su historia',
    titleHtml: 'Luque avanza <br>con su gente <br>y su historia',
    desc: 'Bienvenidos al portal oficial del Gobierno Municipal de la Ciudad de Luque. Gestioná trámites, normativas y servicios cívicos al alcance de cada vecino.',
    btnMainText: 'Explorar Trámites',
    btnMainHref: '#gestiones',
    btnSecText: '▶ Video Institucional',
    btnSecHref: 'https://www.youtube.com/results?search_query=Municipalidad+de+Luque+Paraguay',
  },
  {
    id: 'arpa',
    image: '/arpa-luque.jpg',
    imageDesktop: '/arpa-luque-desktop.jpg',
    title: 'Cuna de la música, el arte, deporte y la tradición',
    titleHtml: 'Cuna de la música, <br>el arte, deporte y la <br>tradición',
    desc: 'Tierra de historia, cultura y tradición, cuna de grandes artistas y artesanos, donde la pasión por el deporte y los colores auriazules forman parte del orgullo y la identidad de su gente.',
    btnMainText: 'Conocer Nuestra Ciudad',
    btnMainHref: '#historia',
    btnSecText: 'Lugares Históricos',
    btnSecHref: '#lugares-historicos',
  },
  {
    id: 'conmebol',
    image: '/Barrios-y-lugares-turisticos-de-LuqueOPC1.jpg',
    imageDesktop: '/Barrios-y-lugares-turisticos-de-LuqueOPC1.jpg',
    title: 'Gestión moderna, cercana y transparente',
    titleHtml: 'Gestión moderna, <br>cercana y <br>transparente',
    desc: 'Optimizamos la atención ciudadana con trámites más ágiles: habilitación de rodados, patentes comerciales y libre acceso a la información pública.',
    btnMainText: 'Gestiones Municipales',
    btnMainHref: '#gestiones-municipales',
    btnSecText: 'Portal de Transparencia',
    btnSecHref: '#ordenanzas-municipales',
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const timerRef = useRef(null);

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slidesData.length);
    }, 6500);
  };

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slidesData.length);
    resetTimer();
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slidesData.length) % slidesData.length);
    resetTimer();
  };

  return (
    <section className="hero-slider" id="inicio" aria-label="Carrusel de bienvenida municipal">
      {slidesData.map((slide, index) => {
        const isActive = index === currentSlide;
        return (
          <div
            key={index}
            className={\`slide slide-\${slide.id || index} \${isActive ? 'active' : ''}\`}
            style={{
              '--bg-desktop': \`url('\${slide.imageDesktop || slide.image}')\`,
              '--bg-mobile': \`url('\${slide.image}')\`,
              backgroundImage: \`url('\${slide.imageDesktop || slide.image}')\`,
            }}
            aria-hidden={!isActive}
          >
            <div className="slide-content">
              <span className="slide-badge">GOBIERNO MUNICIPAL · CIUDAD DE LUQUE</span>
              <h1
                className="slide-title"
                dangerouslySetInnerHTML={{ __html: slide.titleHtml }}
              />
              <p className="slide-desc">{slide.desc}</p>
              <div className="slide-actions">
                <a href={slide.btnMainHref} className="btn-main">
                  <span>{slide.btnMainText}</span>
                  <ArrowUpRight size={16} />
                </a>
                <a
                  href={slide.btnSecHref}
                  target={slide.btnSecHref.startsWith('http') ? '_blank' : '_self'}
                  rel="noreferrer"
                  className="btn-video"
                >
                  {slide.btnSecText}
                </a>
              </div>
            </div>
          </div>
        );
      })}

      {/* Controles de navegación del slider */}
      <div className="slider-controls">
        <button
          className="slider-btn"
          onClick={prevSlide}
          aria-label="Diapositiva anterior"
          title="Anterior"
        >
          <ChevronLeft size={20} />
        </button>
        <div className="slider-dots">
          {slidesData.map((_, idx) => (
            <button
              key={idx}
              className={\`slider-dot \${idx === currentSlide ? 'active' : ''}\`}
              onClick={() => {
                setCurrentSlide(idx);
                resetTimer();
              }}
              aria-label={\`Ir a la diapositiva \${idx + 1}\`}
            />
          ))}
        </div>
        <button
          className="slider-btn"
          onClick={nextSlide}
          aria-label="Diapositiva siguiente"
          title="Siguiente"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
}
`,Wa=`export default function SectionTitle({ eyebrow, title, description, action }) {
  return (
    <div className="section-title">
      <div className="section-title-content">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {action && (
        <a className="text-link action-link" href={action.href} target={action.target || '_self'} rel={action.rel || undefined}>
          <span>{action.label}</span>
          <span className="arrow-icon">↗</span>
        </a>
      )}
    </div>
  );
}
`,Qa=`import { useEffect } from 'react';
import { X, CheckCircle2, Clock, MapPin, ExternalLink, ArrowRight } from 'lucide-react';

export default function ServiceModal({ service, onClose }) {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  if (!service) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-badge-row">
            <span className="service-emoji" aria-hidden="true">{service.icon}</span>
            <span className="service-tag">{service.tag}</span>
            {service.onlineAvailable ? (
              <span className="badge-online">Trámite Online Disponible</span>
            ) : (
              <span className="badge-presencial">Trámite Presencial</span>
            )}
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Cerrar ventana de requisitos">
            <X size={20} />
          </button>
        </div>

        <h3 id="modal-title" className="modal-title">{service.title}</h3>
        <p className="modal-desc">{service.description}</p>

        <div className="modal-section">
          <h4>Requisitos y Documentación necesaria:</h4>
          <ul className="requirements-list">
            {service.requirements.map((req, idx) => (
              <li key={idx}>
                <CheckCircle2 size={16} className="req-icon" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="modal-meta-grid">
          <div className="modal-meta-item">
            <Clock size={16} />
            <div>
              <strong>Horario de atención</strong>
              <span>{service.schedule}</span>
            </div>
          </div>
          <div className="modal-meta-item">
            <MapPin size={16} />
            <div>
              <strong>Lugar de gestión</strong>
              <span>{service.location}</span>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-outline-dark" onClick={onClose}>
            Cerrar
          </button>
          <a
            className="btn btn-primary-dark"
            href="#gestiones-municipales"
            onClick={onClose}
          >
            <span>Ver guía completa de trámites</span>
            <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </div>
  );
}
`,Xa=`export const services = [
  {
    id: 'licencia-conducir',
    title: 'Licencia de conducir',
    description: 'Expedición, renovación quinquenal y revalidación anual de registros particulares y profesionales.',
    icon: '🚘',
    tag: 'Tránsito y Seguridad',
    requirements: [
      'Cédula de Identidad policial vigente (original y fotocopia)',
      'Certificado de vida y residencia expedido por la comisaría de Luque',
      'Certificado de primeros auxilios (Cruz Roja o Bomberos Voluntarios de Luque)',
      'Aprobación de examen psicotécnico y vista en el local municipal',
      'Test teórico y práctico en la pista de tránsito municipal'
    ],
    schedule: 'Lunes a viernes de 07:00 a 13:00',
    location: 'Dirección de Tránsito y Seguridad Vial (Sede Central)',
    onlineAvailable: false,
  },
  {
    id: 'habilitacion-vehicular',
    title: 'Habilitación de rodados',
    description: 'Inspección técnica municipal, pago de patentes y emisión de habilitación anual de vehículos.',
    icon: '🚗',
    tag: 'Tránsito y Seguridad',
    requirements: [
      'Cédula verde del vehículo (título de propiedad original)',
      'Última boleta de habilitación al día',
      'Cédula de Identidad del propietario',
      'Inspección visual técnica realizada en el tinglado municipal'
    ],
    schedule: 'Lunes a viernes de 07:00 a 13:00',
    location: 'Ventanilla Única de Tránsito y Cajas',
    onlineAvailable: true,
  },
  {
    id: 'impuesto-inmobiliario',
    title: 'Impuesto inmobiliario',
    description: 'Liquidación y pago del impuesto territorial, tasas de recolección y conservación de pavimentos.',
    icon: '🏠',
    tag: 'Recaudaciones',
    requirements: [
      'Número de cuenta corriente catastral del inmueble en Luque',
      'Cédula del titular o comprobante de pago del año anterior',
      'Descuentos por pago al contado en los primeros meses del año'
    ],
    schedule: 'Lunes a viernes de 07:00 a 13:00',
    location: 'Dirección de Recaudaciones e Impuesto Inmobiliario',
    onlineAvailable: true,
  },
  {
    id: 'patentes-comerciales',
    title: 'Patentes comerciales e industriales',
    description: 'Apertura, renovación y fiscalización de comercios, industrias y profesionales independientes.',
    icon: '🏪',
    tag: 'Recaudaciones',
    requirements: [
      'Copia de RUC emitido por la DNIT / SET',
      'Contrato de locación o título del inmueble comercial en Luque',
      'Constancia de no adeudar tributos municipales',
      'Inspección de salubridad y seguridad contra incendios'
    ],
    schedule: 'Lunes a viernes de 07:00 a 13:00',
    location: 'Departamento de Patentes Comerciales',
    onlineAvailable: false,
  },
  {
    id: 'obras-particulares',
    title: 'Aprobación de planos y obras',
    description: 'Permiso municipal de edificación, regularización de construcciones y certificados catastrales.',
    icon: '🏗️',
    tag: 'Obras y Urbanismo',
    requirements: [
      '3 juegos de planos arquitectónicos firmados por profesional habilitado',
      'Título del inmueble o constancia de posesión municipal',
      'Impuesto inmobiliario cancelado al año vigente',
      'Formulario de solicitud de permiso de construcción'
    ],
    schedule: 'Lunes a viernes de 07:00 a 12:30',
    location: 'Dirección de Obras Particulares y Catastro',
    onlineAvailable: false,
  },
  {
    id: 'informacion-publica',
    title: 'Acceso a la información pública',
    description: 'Solicitud ciudadana de datos, presupuestos y resoluciones conforme a la Ley Nacional 5282/2014.',
    icon: '📄',
    tag: 'Transparencia',
    requirements: [
      'Solicitud mediante el formulario oficial o portal digital unificado',
      'Descripción puntual de la información o documento requerido',
      'Identificación del solicitante (garantía de gratuidad conforme a la ley)'
    ],
    schedule: 'Recepción digital 24/7 / Atención presencial 07:00 a 13:00',
    location: 'Oficina de Acceso a la Información Pública (OIP)',
    onlineAvailable: true,
  },
  {
    id: 'aseo-urbano',
    title: 'Aseo urbano y reclamos vecinales',
    description: 'Canal oficial para denuncias de baches, luminarias rotas, podas y recolección de residuos.',
    icon: '🚜',
    tag: 'Servicios Urbanos',
    requirements: [
      'Dirección o referencia exacta de la calle y barrio de Luque',
      'Descripción del inconveniente (bache, basura acumulada, desagüe)',
      'Teléfono de contacto para seguimiento de cuadrilla municipal'
    ],
    schedule: 'Lunes a viernes de 07:00 a 13:00 / Guardias de emergencia',
    location: 'Dirección de Servicios Urbanos y Gestión Ambiental',
    onlineAvailable: true,
  },
  {
    id: 'cementerio-municipal',
    title: 'Patrimonio y cementerios',
    description: 'Arrendamiento de parcelas, mantenimiento y gestiones del Cementerio Municipal N° 1 y N° 2.',
    icon: '🏛️',
    tag: 'Servicios Urbanos',
    requirements: [
      'Certificado de defunción expedido por el Registro Civil',
      'Copia de cédula del titular del arrendamiento',
      'Comprobante de tasas de inhumación y mantenimiento al día'
    ],
    schedule: 'Atención administrativa: 07:00 a 13:00 / Visitas: 07:00 a 17:30',
    location: 'Administración de Cementerios Municipales',
    onlineAvailable: false,
  },
];

export const categories = [
  'Todos',
  'Tránsito y Seguridad',
  'Recaudaciones',
  'Obras y Urbanismo',
  'Transparencia',
  'Servicios Urbanos',
];

export const news = [
  {
    category: 'Obras y Vialidad',
    date: 'Gestión Municipal',
    title: 'Plan Integral de pavimentación y canalización pluvial en barrios de Luque',
    summary: 'Las cuadrillas municipales avanzan con trabajos de recapado asfáltico y construcción de desagües en arterias claves de Isla Bogado, Laurelty y Cuarto Barrio.',
    image: '/santuario-luque-opt.jpg',
    readTime: '3 min de lectura',
    link: 'https://www.luque.gov.py/',
  },
  {
    category: 'Cultura y Tradición',
    date: 'Identidad Luqueña',
    title: 'Luque, Capital de la Música: Convocatoria abierta en la Escuela Municipal de Arte',
    summary: 'Clases gratuitas de arpa paraguaya, guitarra y orfebrería en filigrana para niños y jóvenes en el Centro Cultural Municipal Balderrama.',
    image: '/arpa-luque.jpg',
    readTime: '2 min de lectura',
    link: 'https://www.luque.gov.py/',
  },
  {
    category: 'Desarrollo Urbano',
    date: 'Comunidad',
    title: 'Luque se consolida como polo turístico, deportivo y de convenciones',
    summary: 'Con la presencia de la sede de la CONMEBOL y el Aeropuerto Silvio Pettirossi, la ciudad atrae inversiones estratégicas y fomenta el empleo local.',
    image: '/Barrios-y-lugares-turisticos-de-LuqueOPC1.jpg',
    readTime: '4 min de lectura',
    link: '#barrios',
  },
];

export const quickLinks = [
  ['Control Interno MECIP', 'Informes del Modelo Estándar de Control Interno para Instituciones Públicas'],
  ['Ley 5189/14 (Nóminas y Salarios)', 'Publicación mensual de remuneraciones, viáticos y nómina de funcionarios'],
  ['Licitaciones y Contrataciones (DNCP)', 'Procesos de compras públicas transparentes para obras y suministros'],
  ['Ordenanzas y Resoluciones', 'Normativas de tránsito, ordenamiento territorial y tributos vigentes'],
];

export const municipalStats = [
  { value: '+300.000', label: 'Vecinos Luqueños', desc: 'Tercera ciudad más poblada de la República' },
  { value: '28', label: 'Barrios y Compañías', desc: 'Integrados con servicios y obras comunitarias' },
  { value: '1861', label: 'Historia y Patrimonio', desc: 'Primera estación de tren del Paraguay y tradición' },
  { value: 'Azul y Oro', label: 'Pasión e Identidad', desc: 'Capital de la filigrana, el arpa y el deporte' },
];

export const mayorInfo = {
  name: 'Abg. Hugo Adolfo Farías Aquino',
  title: 'Intendente Municipal de Luque',
  period: 'Período Constitucional de Gobierno',
  quote: \`"Hugo Adolfo Farías Aquino es abogado, empresario y servidor público luqueño, profundamente identificado con su ciudad, su historia y sus tradiciones. Proviene de una familia de arraigadas raíces luqueñas.
Es hijo de Osvaldo Ramón Farías Vergara y Aida Dianora Aquino de Farías. Creció junto a sus hermanos Osvaldo, Christian y Gustavo, en un entorno familiar estrechamente vinculado a la comunidad luqueña. Es padre de Hugo Sebastián y Hugo Jesús Farías.

Formación y trayectoria profesional
Abogado formado en la Universidad Nacional de Asunción, cuenta con experiencia tanto en el sector empresarial privado como en la administración pública.
Durante 14 años se desempeñó como juez de Faltas de la Municipalidad de Luque, función que le permitió conocer el funcionamiento institucional, la normativa municipal y distintas realidades de la comunidad. Posteriormente, renunció al cargo para dedicarse plenamente a su candidatura a la Intendencia Municipal.

Trayectoria y compromiso con Luque
Su vínculo con Luque está marcado por una historia familiar de varias generaciones, un profundo sentido de pertenencia y el compromiso de contribuir al desarrollo de la comunidad.
El 4 de octubre de 2026 fue electo intendente municipal de Luque mediante el voto ciudadano y asumió oficialmente sus funciones el 3 de noviembre de ese mismo año, para el periodo constitucional 2026–2031.

Visión de gestión
Al frente de la Municipalidad de Luque, orienta su gestión hacia el fortalecimiento de los servicios públicos, la modernización institucional, el desarrollo urbano y una administración cercana a la ciudadanía. Su visión se fundamenta en la responsabilidad, la transparencia, la planificación y el diálogo con los distintos sectores de la comunidad.
Con el orgullo de sus raíces y la responsabilidad de representar a su ciudad, Hugo Adolfo Farías Aquino asume el compromiso de trabajar por Un Luque Mejor, honrando su historia y proyectando su desarrollo hacia el futuro."\`,
  image: '/Hugo Farias.jpeg',
};
`,Ka=`export const gestionesDirecciones = [
  {
    id: 'transito',
    title: 'Dirección de Seguridad y Tránsito',
    shortTitle: 'Seguridad y Tránsito',
    logo: '/gestiones/direccion-transito.png',
    address: 'Avda. Guillermo Leoz esq. Pasaje Santa Catalina',
    schedule: 'Lun - Vie 07:00 a 13:00 hs | Sáb 07:00 a 11:00 hs',
    phone: '+59521 642-215 int. 161',
    accentColor: '#0b2265',
    items: [
      {
        id: 'habilitaciones-vigencia-periodo-2022',
        title: 'HABILITACIONES VIGENCIA PERIODO 2022',
        subtitle: 'Calendario de vencimiento por terminación de chapa y aranceles',
        badge: 'Habilitación Vehicular',
        summary:
          'Calendario oficial de vencimientos de habilitaciones vehiculares según la terminación numérica de la chapa del rodado.',
        scheduleTableTitle: 'Calendario de Vencimiento (Terminación de Chapa)',
        scheduleRows: [
          { label: 'Números 1 - 2', value: 'FEBRERO' },
          { label: 'Números 3 - 4', value: 'MARZO' },
          { label: 'Números 5 - 6', value: 'ABRIL' },
          { label: 'Números 7 - 8', value: 'MAYO' },
          { label: 'Números 9 - 0', value: 'JUNIO' },
        ],
        notes: [
          'Los rodados que aún no poseen cédula verde serán considerados con vencimiento correspondiente al dígito 1.',
          'Observación de costos: los montos son variados de acuerdo al modelo y año del vehículo.',
        ],
        requirements: [
          'Cédula verde del vehículo (o factura/título en caso de primer empadronamiento)',
          'Cédula de Identidad vigente del propietario',
          'Última boleta de habilitación vehicular (en caso de renovación)',
          'Inspección técnica visual realizada en el local municipal',
        ],
      },
      {
        id: 'registros-otros',
        title: 'Registros Otros',
        subtitle: 'Duplicado, revalidación y cancelación de licencias de conducir',
        badge: 'Otros Trámites',
        summary:
          'Gestiones complementarias para duplicados por extravío/robo, revalidación anual y cancelación de registros de conducir.',
        requirements: [
          'Para duplicado: Denuncia Policial vigente por extravío o sustracción',
          'Para cancelación: Fotocopia de Cédula de Identidad Policial',
        ],
        costsTitle: 'Aranceles Oficiales',
        costs: [
          { label: 'Duplicado', amount: 'Gs. 52.317' },
          { label: 'Revalidación', amount: 'Gs. 17.000' },
          { label: 'Cancelación', amount: 'Gs. 26.800' },
          { label: 'Revalidación y Cancelación', amount: 'Gs. 40.000' },
        ],
      },
      {
        id: 'renovacion-y-revalidacion-de-registros',
        title: 'Renovación y Revalidación de Registros',
        subtitle: 'Requisitos y costos por categoría de licencia',
        badge: 'Renovación y Revalidación',
        summary:
          'Trámite conjunto de renovación quinquenal y revalidación de la licencia de conducir emitida en la Municipalidad de Luque.',
        requirements: [
          'Fotocopia de Cédula de Identidad Policial vigente',
          'Certificado de Vista y Oído* (Sala de Examen en la Municipalidad — Costo examen: Gs. 50.000)',
        ],
        costsTitle: 'Costos de Renovación y Revalidación',
        costs: [
          { label: 'Particular', amount: 'Gs. 73.850' },
          { label: 'Motociclista', amount: 'Gs. 68.850' },
          { label: 'Profesional B', amount: 'Gs. 79.850' },
          { label: 'Profesional C', amount: 'Gs. 73.850' },
          { label: 'Profesional B Superior', amount: 'Gs. 85.850' },
          { label: 'Profesional A', amount: 'Gs. 92.850' },
        ],
      },
      {
        id: 'renovacion-de-registros',
        title: 'Renovacion de Registros',
        subtitle: 'Requisitos completos para renovación de licencias vencidas',
        badge: 'Renovación',
        summary:
          'Documentación obligatoria y tasas municipales para renovar licencias de conducir vencidas en todas las categorías.',
        requirements: [
          'Fotocopia de Cédula de Identidad Policial',
          'Cédula de identidad civil paraguaya vigente',
          'Declaración jurada de afecciones y/o adicciones',
          'Examen médico psicofísico',
          'Certificado de conocimientos básicos de primeros auxilios expedido por la ANTSV',
          'Licencia de conducir anterior vencida',
          'Certificado de vida y residencia vigente expedido por la Comisaría de su jurisdicción',
          'Certificado de Vista y Oído* (Costo examen: Gs. 50.000 en sala municipal)',
        ],
        costsTitle: 'Costos de Renovación',
        costs: [
          { label: 'Particular', amount: 'Gs. 70.350' },
          { label: 'Motociclista', amount: 'Gs. 65.350' },
          { label: 'Profesional B', amount: 'Gs. 76.350' },
          { label: 'Profesional C', amount: 'Gs. 73.350' },
          { label: 'Profesional B Superior', amount: 'Gs. 82.350' },
          { label: 'Profesional A', amount: 'Gs. 89.350' },
        ],
      },
      {
        id: 'expedicion-de-registros',
        title: 'Expedición de Registros',
        subtitle: 'Primera emisión por categoría y aranceles vigentes',
        badge: 'Primera Vez',
        summary:
          'Requisitos específicos por categoría para la expedición por primera vez de licencias de conducir en la Municipalidad de Luque.',
        categories: [
          {
            name: 'Particular y Motociclista',
            items: [
              'Fotocopia de Cédula de Identidad Policial',
              'Declaración jurada de afecciones y/o adicciones',
              'Examen médico psicotécnico',
              'Examen teórico sobre conocimientos de conducción',
              'Examen práctico de idoneidad conductiva',
              'Certificado de conocimientos básicos de primeros auxilios',
              'Comprobante de tipificación sanguínea',
              'Certificado de vida y residencia',
              'Certificado de Vista y Oído (*Sala de Examen en la Municipalidad - Sección de Registro)',
              'Edad mínima: 18 años cumplidos',
            ],
          },
          {
            name: 'Categoría Profesional B',
            items: [
              'Poseer 2 (dos) años de antigüedad de registro particular',
              'Análisis de Tipificación Sanguínea',
              'Certificado de Vista y Oído',
              'Constancia de Vida y Residencia Policial',
              'Edad mínima: 20 años cumplidos',
            ],
          },
          {
            name: 'Categoría Profesional C',
            items: [
              'Fotocopia de Cédula de Identidad Policial',
              'Análisis de Tipificación Sanguínea',
              'Certificado de Vista y Oído',
              'Constancia de Vida y Residencia Policial',
              'Aprobar el examen teórico de Reglamento (*Sala de Examen en la Municipalidad)',
              'Edad mínima: 20 años cumplidos',
            ],
          },
          {
            name: 'Categoría Profesional B Superior',
            items: [
              'Poseer 2 (dos) años de antigüedad de registro Profesional B',
              'Análisis de Tipificación Sanguínea',
              'Certificado de Vista y Oído',
              'Edad mínima: 20 años cumplidos',
              'Realizar el curso de manejo en las escuelas autorizadas “Ybera” (San Lorenzo)',
            ],
          },
          {
            name: 'Categoría Profesional A',
            items: [
              'Poseer 2 (dos) años de antigüedad de registro Profesional B',
              'Presentar el carnet de registro Profesional B',
              'Certificado de Vista y Oído',
              'Edad mínima: 24 años cumplidos',
              'Realizar el curso de manejo en las autoescuelas autorizadas “Ybera” (San Lorenzo)',
            ],
          },
          {
            name: 'Categoría Extranjero',
            items: [
              'Fotocopia de Radicación temporal o cédula paraguaya',
              'Fotocopia de pasaporte o cédula de su país de origen',
              'Análisis de Tipificación Sanguínea',
              'Certificado de Vista y Oído',
              'Constancia de Vida y Residencia Policial',
              'Aprobar el examen teórico de Reglamento (*Sala de Examen en la Municipalidad)',
              'Licencia de conducir de su país vigente',
            ],
          },
          {
            name: 'Categoría Extranjero CONARE',
            items: [
              'Fotocopia de pasaporte o cédula de su país de origen',
              'Constancia expedida por la CONARE',
              'Análisis de Tipificación Sanguínea',
              'Certificado de Vista y Oído',
              'Constancia de Vida y Residencia Policial',
              'Edad mínima: 20 años cumplidos',
            ],
          },
        ],
        costsTitle: 'Costos de Expedición',
        costs: [
          { label: 'Particular', amount: 'Gs. 85.200' },
          { label: 'Motociclista', amount: 'Gs. 80.200' },
          { label: 'Profesional B', amount: 'Gs. 91.200' },
          { label: 'Profesional C', amount: 'Gs. 85.800' },
          { label: 'Profesional B Superior', amount: 'Gs. 97.200' },
          { label: 'Profesional A', amount: 'Gs. 104.200' },
          { label: 'Extranjero', amount: 'Gs. 91.800' },
          { label: 'Extranjeros CONARE (Refugiados)', amount: 'Gs. 85.200' },
        ],
      },
    ],
  },
  {
    id: 'recaudacion',
    title: 'Dirección de Recaudación',
    shortTitle: 'Recaudación',
    logo: '/gestiones/direccion-recaudacion.png',
    address: 'Avda. Guillermo Leoz esq. Pasaje Santa Catalina',
    schedule: 'Lun - Vie 07:00 a 13:00 hs | Sáb 07:00 a 11:00 hs',
    phone: '+59521 642-215 int. 161',
    accentColor: '#153896',
    items: [
      {
        id: 'patentes-vendedores-ambulantes',
        title: 'Patentes de Vendedores Ambulantes',
        subtitle: 'Requisitos para aperturas y habilitación municipal',
        badge: 'Apertura de Patente',
        summary:
          'Requisitos exigidos por la Dirección de Recaudación para la apertura y habilitación de patentes de vendedores ambulantes en Luque.',
        requirements: [
          'Formulario de solicitud correspondiente (retirado en Mesa de Entrada / Recaudación)',
          'Fotocopia de Cédula de Identidad vigente del solicitante',
          'Certificado de Vida y Residencia expedido por la comisaría jurisdiccional',
          'Autorización escrita del frentista (propietario o frentista del lugar de parada)',
          'Fotocopia de Cédula de Identidad del frentista autorizante',
        ],
      },
      {
        id: 'patentes-profesionales',
        title: 'Patentes Profesionales',
        subtitle: 'Habilitación municipal para ejercicio profesional independiente',
        badge: 'Apertura de Patente',
        summary:
          'Documentación obligatoria para la inscripción y obtención de la patente municipal de profesionales universitarios y técnicos.',
        requirements: [
          'Formulario municipal correspondiente debidamente completado',
          'Fotocopia de Cédula de Identidad (autenticada por escribanía)',
          'Fotocopia de Título Universitario (autenticada por escribanía)',
          'Fotocopia de Certificado Técnico (autenticado por escribanía, si corresponde)',
        ],
        notes: [
          'Importante: En caso de profesionales que firman planos (arquitectos, ingenieros, etc.), deberán presentar dos (2) copias autenticadas de cada documento.',
        ],
      },
      {
        id: 'requisitos-para-clausura',
        title: 'Requisitos para Clausura',
        subtitle: 'Cese de actividades comerciales, industriales, profesionales o ambulantes',
        badge: 'Clausura de Patente',
        summary:
          'Requisitos para solicitar el cierre o clausura definitiva de patentes comerciales e industriales, profesionales y de vendedores ambulantes.',
        notes: [
          'Aplica para: Patentes Comerciales e Industriales, Patentes Profesionales y Patentes de Vendedores Ambulantes.',
        ],
        requirements: [
          'Formulario de solicitud de clausura',
          'Fotocopia de Cédula de Identidad del titular o representante legal',
          'Comprobante de patente municipal al día hasta la fecha de solicitud de cierre',
        ],
      },
      {
        id: 'patentes-comerciales-e-industriales',
        title: 'Patentes comerciales e industriales',
        subtitle: 'Requisitos completos de apertura para comercios, empresas e industrias',
        badge: 'Apertura Comercial',
        summary:
          'Requisitos exigidos para la apertura y habilitación de establecimientos comerciales, industriales y de servicios en el distrito de Luque.',
        requirements: [
          'Formulario de solicitud de apertura municipal',
          'Declaración jurada de capital / actividad económica',
          'Fotocopia de Cédula de Identidad (Persona Física)',
          'Fotocopia de Cédula de Identidad del Representante Legal (Persona Jurídica)',
          'Constancia de inscripción de Persona Física o Jurídica (SET / DNIT)',
          'Copia autenticada de Constitución de Sociedad (para Persona Jurídica)',
          'Contrato de Alquiler vigente (en caso de local alquilado)',
          'Recibo de Impuesto Inmobiliario del local al día (propio y/o alquilado)',
          'Comprobante de pago por fumigación (Dirección de Salubridad de la Municipalidad de Luque)',
        ],
      },
      {
        id: 'conformacion-comisiones-vecinales',
        title: 'Conformación de Comisiones Vecinales',
        subtitle: 'Reconocimiento municipal y personería conforme a la Ordenanza 06/2024',
        badge: 'Participación Ciudadana',
        summary:
          'Procedimiento y documentación requerida para la constitución, reconocimiento municipal y renovación de autoridades de comisiones vecinales dentro del municipio de Luque.',
        requirements: [
          'Nota de solicitud de reconocimiento municipal dirigida al Intendente Municipal',
          'Acta de Asamblea Constitutiva con firma de los vecinos participantes y nómina de la Comisión Directiva electa',
          'Registro de socios/vecinos del barrio o compañía con nombre completo, firma y número de Cédula de Identidad',
          'Fotocopia de Cédula de Identidad de los integrantes de la Comisión Directiva',
          'Croquis de delimitación territorial del barrio o sector correspondiente (conforme a la Ordenanza Municipal Nº 06/2024)',
        ],
        notes: [
          'Reglamentado por la Ordenanza Municipal Nº 06/2024 ("Por la cual se reglamenta la constitución, funcionamiento y duración de las Comisiones Vecinales dentro del Municipio de Luque").',
        ],
        pdfUrl: '/ordenanzas/ordenanza-06-2024-comisiones-vecinales.pdf',
        pdfLabel: 'Ordenanza Municipal Nº 06/2024 - Comisiones Vecinales (PDF)',
      },
    ],
  },
  {
    id: 'patrimonio',
    title: 'Dirección de Patrimonio',
    shortTitle: 'Patrimonio',
    logo: '/gestiones/direccion-patrimonio.png',
    address: 'Avda. Guillermo Leoz esq. Pasaje Santa Catalina',
    schedule: 'Lun - Vie 07:00 a 13:00 hs | Visitas Cementerio: 07:00 a 17:30 hs',
    phone: '+59521 642-215 int. 161',
    accentColor: '#b37402',
    items: [
      {
        id: 'usufructo-cementerio-municipal',
        title: 'Usufructo de Cementerio Municipal',
        subtitle: 'Arrendamiento y adjudicación de lotes en Cementerio N° 1 y N° 2',
        badge: 'Cementerios Municipales',
        summary:
          'Gestión presencial para la concesión de usufructo, renovación y regularización de lotes o panteones en los cementerios municipales de Luque.',
        requirements: [
          'Solicitud escrita ingresada por Mesa de Entrada dirigida a la Intendencia / Dirección de Patrimonio',
          'Fotocopia de Cédula de Identidad vigente del titular solicitante',
          'Verificación técnica de ubicación y disponibilidad de lote en la Administración de Cementerios',
          'Liquidación y comprobante de pago de tasas municipales de usufructo y mantenimiento al día',
        ],
        notes: [
          'Atención presencial en Dirección de Patrimonio y Administración de Cementerios Municipales N° 1 y N° 2.',
        ],
      },
      {
        id: 'traslado-de-feretro',
        title: 'Traslado de Féretro',
        subtitle: 'Autorización municipal de traslado dentro o fuera del cementerio',
        badge: 'Cementerios Municipales',
        summary:
          'Autorización administrativa y sanitaria requerida para el traslado o reducción de féretros dentro del cementerio municipal o hacia otra jurisdicción.',
        requirements: [
          'Nota de solicitud firmada por el familiar directo o titular del usufructo',
          'Fotocopia de Cédula de Identidad del solicitante',
          'Copia del Certificado de Defunción o constancia de inhumación original',
          'Comprobante de tasas de mantenimiento y derecho de traslado al día',
          'Constancia o autorización del cementerio / panteón de destino (en caso de traslado externo)',
        ],
        notes: [
          'Sujeto a verificación sanitaria y registro en la Administración de Cementerios Municipales.',
        ],
      },
      {
        id: 'requisitos-para-inhumacion',
        title: 'Requisitos para Inhumación',
        subtitle: 'Documentación y tasas municipales para sepultura',
        badge: 'Cementerios Municipales',
        summary:
          'Requisitos administrativos indispensables para autorizar y registrar una inhumación en el Cementerio Municipal N° 1 o N° 2 de Luque.',
        requirements: [
          'Certificado de Defunción expedido por el Registro del Estado Civil (original y fotocopia)',
          'Fotocopia de Cédula de Identidad del fallecido y del familiar o responsable solicitante',
          'Título o constancia de usufructo del panteón o lote correspondiente con tasas de mantenimiento al día',
          'Comprobante de pago de la tasa municipal de inhumación abonada en Cajas Municipales',
        ],
        notes: [
          'Atención administrativa en horario municipal (07:00 a 13:00 hs) y coordinación de guardias en la Administración de Cementerios.',
        ],
      },
    ],
  },
  {
    id: 'obras-particulares',
    title: 'Dirección de Obras Particulares',
    shortTitle: 'Obras Particulares',
    logo: '/gestiones/direccion-obras-particulares.png',
    address: 'Avda. Guillermo Leoz esq. Pasaje Santa Catalina',
    schedule: 'Lun - Vie 07:00 a 13:00 hs',
    phone: '+59521 642-215 int. 116',
    accentColor: '#0f766e',
    items: [
      {
        id: 'solicitud-mesa-entrada-obras',
        title: 'Solicitud Mesa de Entrada',
        subtitle: 'Formulario oficial para presentación de expedientes en Obras Particulares',
        badge: 'Documento PDF Oficial',
        summary:
          'Formulario oficial de Solicitud de Mesa de Entrada de la Dirección de Obras Particulares para iniciar trámites de construcción, planos y regularizaciones.',
        pdfUrl: '/gestiones/solicitud-mesa-entrada-obras-particulares.pdf',
        pdfLabel: 'Solicitud Mesa de Entrada - Obras Particulares (PDF)',
        requirements: [
          'Descargar y completar el formulario oficial de Mesa de Entrada',
          'Adjuntar la documentación técnica exigida según la tipología de la obra',
          'Presentar el expediente en Mesa de Entrada de la Municipalidad de Luque (Avda. Guillermo Leoz)',
        ],
      },
      {
        id: 'requisitos-aprobacion-planos-construccion',
        title: 'Requisitos para aprobación de planos de construcción',
        subtitle: 'Instructivo técnico oficial para presentación de planos edilicios',
        badge: 'Documento PDF Oficial',
        summary:
          'Guía oficial de requisitos administrativos, legales y técnicos para la presentación y aprobación de planos de construcción en el municipio de Luque.',
        pdfUrl: '/gestiones/requisitos-aprobacion-planos-construccion.pdf',
        pdfLabel: 'Requisitos para aprobación de planos de construcción (PDF)',
        requirements: [
          'Consultar el listado completo de documentos en el instructivo PDF adjunto',
          'Contar con firma de profesional habilitado con patente municipal al día',
          'Impuesto inmobiliario del inmueble cancelado al ejercicio vigente',
        ],
      },
      {
        id: 'requisitos-aprobacion-planos-general',
        title: 'Requisitos para aprobación de planos de construcción en general',
        subtitle: 'Normativa y documentación para obras comerciales, industriales y generales',
        badge: 'Documento PDF Oficial',
        summary:
          'Pliego oficial de requisitos para aprobación de planos de construcción en general (locales comerciales, industriales, ampliaciones y edificaciones especiales).',
        pdfUrl: '/gestiones/requisitos-aprobacion-planos-general.pdf',
        pdfLabel: 'Requisitos para aprobación de planos en general (PDF)',
        requirements: [
          'Revisar los requerimientos técnicos y de seguridad detallados en el PDF oficial',
          'Presentar juegos de planos firmados por propietario y profesional responsable',
          'Cumplir con las disposiciones de la Ordenanza Nº 08/93 y el POUT vigente',
        ],
      },
      {
        id: 'requisitos-planos-vivienda-unifamiliar-multifamiliar',
        title: 'Req. para aprobación de planos de construcción Vivienda Unifamiliar y Multifamiliar',
        subtitle: 'Requisitos específicos para proyectos habitacionales',
        badge: 'Documento PDF Oficial',
        summary:
          'Requisitos oficiales de la Dirección de Obras Particulares para aprobación de planos de construcción de viviendas unifamiliares y multifamiliares.',
        pdfUrl: '/gestiones/requisitos-planos-vivienda-unifamiliar-multifamiliar.pdf',
        pdfLabel: 'Requisitos Vivienda Unifamiliar y Multifamiliar (PDF)',
        requirements: [
          'Consultar los requisitos específicos por tipo de vivienda en el PDF adjunto',
          'Adjuntar título de propiedad e impuesto inmobiliario al día',
          'Presentar planos arquitectónicos, sanitarios y estructurales según corresponda',
        ],
      },
    ],
  },
];
`,ei=`import { useState, useMemo } from 'react';
import PageHero from './PageHero.jsx';
import {
  Search,
  MapPin,
  Building2,
  Users,
  HeartPulse,
  GraduationCap,
  CheckCircle2,
  Map,
  Maximize2,
  Table,
  Layers,
  ExternalLink,
  X,
  Compass,
} from 'lucide-react';

export default function BarriosPage({ onBackToHome }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedZone, setSelectedZone] = useState('Todos');
  const [isMapModalOpen, setIsMapModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState('both'); // 'both', 'cards', 'table'

  // Los 28 Barrios Oficiales de Luque según la Ordenanza Municipal y Portal Oficial
  const barrios = [
    {
      num: 1,
      id: 'campo-grande',
      name: 'Campo Grande',
      zone: 'Casco Central / Oeste',
      type: 'Barrio Urbano y Residencial',
      desc: 'Sector residencial y de servicios colindante con el Parque Ñu Guasu y el Aeropuerto Internacional Silvio Pettirossi. Se destaca por sus modernos loteamientos, seguridad y rápidos accesos viales.',
      equipments: ['Parque Ñu Guasu (Sector Luque)', 'Parroquia San Cristóbal', 'Complejos Deportivos', 'Colegios Privados'],
      comisiones: 'Comisión Vecinal Campo Grande',
    },
    {
      num: 2,
      id: 'laurelty',
      name: 'Laurelty',
      zone: 'Zona Sur',
      type: 'Barrio Urbano e Industrial',
      desc: 'Pujante polo comercial, metalúrgico y de calzados que conecta Luque con San Lorenzo. Gran dinamismo vecinal con escuelas y clubes barriales activos.',
      equipments: ['Subcomisaría de Laurelty', 'Escuela San Rafael', 'Centro Comunitario', 'Talleres Manufactureros'],
      comisiones: 'Comisión Barrial Laurelty Seguro',
    },
    {
      num: 3,
      id: 'hugua-de-seda',
      name: 'Hugua de Seda',
      zone: 'Zona Sur',
      type: 'Barrio Residencial Tradicional',
      desc: 'Comunidad residencial de arraigo familiar y calles arboladas, ubicada en la transición entre el casco urbano y el sur del municipio. Fomenta el deporte infantil y juvenil.',
      equipments: ['Plazas Comunitarias', 'Escuela Básica', 'Capilla San Francisco', 'Canchas Deportivas'],
      comisiones: 'Comisión de Fomento Hugua de Seda',
    },
    {
      num: 4,
      id: 'isla-bogado',
      name: 'Isla Bogado',
      zone: 'Zona Sur',
      type: 'Compañía y Barrio del Sur',
      desc: 'Una de las áreas con mayor densidad demográfica y extensión de Luque, con límites hacia Capiatá y San Lorenzo. Intensa vida social y comercial comunitaria.',
      equipments: ['Centro de Salud Isla Bogado', 'Colegio Técnico Comunitario', 'Clubes de Fútbol Barrial', 'Comisarías'],
      comisiones: 'Coordinadora de Comisiones Vecinales de Isla Bogado',
    },
    {
      num: 5,
      id: 'canada-san-rafael',
      name: 'Cañada San Rafael',
      zone: 'Zona Sur',
      type: 'Barrio Residencial y Comunitario',
      desc: 'Barrio con activa organización de base vecinal, cooperativas de ahorro y crédito, y permanente ejecución de empedrados e iluminación comunitaria.',
      equipments: ['Plaza San Rafael', 'Centro Educativo Inicial', 'Salón Multiuso Comunitario', 'Dispensario'],
      comisiones: 'Comisión Vecinal Pro-Progreso San Rafael',
    },
    {
      num: 6,
      id: 'costa-sosa',
      name: 'Costa Sosa',
      zone: 'Zona Sur',
      type: 'Barrio y Compañía en Expansión',
      desc: 'Sector que ha experimentado un fuerte crecimiento urbanístico gracias a nuevas vías de interconexión pavimentadas que unen la autopista con el microcentro.',
      equipments: ['Dispensario Médico Costa Sosa', 'Escuela Graduada', 'Canchas sintéticas recreativas', 'Plazas'],
      comisiones: 'Comisión Pro-Empedrado y Seguridad Costa Sosa',
    },
    {
      num: 7,
      id: 'ycua-dure',
      name: 'Ycuá Duré',
      zone: 'Zona Central / Sur',
      type: 'Barrio Tradicional de Manantiales',
      desc: 'Barrio emblemático y de gran riqueza identitaria luqueña. Su nombre evoca las vertientes históricas que abastecían a la comunidad. Hoy cuenta con colegios y centros de salud.',
      equipments: ['USF Ycuá Duré', 'Colegios Públicos', 'Capilla y Centro Social', 'Polideportivos'],
      comisiones: 'Comisión Vecinal de Fomento Ycuá Duré',
    },
    {
      num: 8,
      id: 'makai',
      name: 'Maka’i',
      zone: 'Zona Sur',
      type: 'Barrio Residencial y Comercial',
      desc: 'Histórico asentamiento que honra al cacique Maka’i. Actualmente es uno de los ejes residenciales más pujantes de la ciudad, con supermercados, farmacias y escuelas.',
      equipments: ['USF Maka’i', 'Colegio Parroquial San José', 'Club Deportivo Maka’i', 'Plaza Comunitaria'],
      comisiones: 'Comisión Pro-Desarrollo Maka’i',
    },
    {
      num: 9,
      id: 'yaguarete-cora',
      name: 'Yaguareté Corá',
      zone: 'Zona Norte y Compañías',
      type: 'Compañía Histórica Rural-Urbana',
      desc: 'Tradicional compañía del norte de Luque cuyos antecedentes se remontan a las postas coloniales y áreas de pastoreo del siglo XVIII. Preserva su tranquilidad ambiental.',
      equipments: ['Escuela Básica Comunitaria', 'Capilla Barrial', 'Campos Deportivos', 'Puestos de Salud'],
      comisiones: 'Comisión Vecinal Yaguareté Corá',
    },
    {
      num: 10,
      id: 'marambure',
      name: 'Maramburé',
      zone: 'Zona Norte y Compañías',
      type: 'Compañía Tradicional Extensa',
      desc: 'Una de las compañías de mayor superficie y tradición agrícola de Luque, poblada por familias fundadoras y con nuevos desarrollos residenciales arbolados.',
      equipments: ['Puesto de Salud Maramburé', 'Escuela Graduada N° 451', 'Capilla San Blas', 'Subcomisaría Policial'],
      comisiones: 'Comisión Vecinal Unida de Maramburé',
    },
    {
      num: 11,
      id: 'primer-barrio',
      name: 'Primer Barrio',
      zone: 'Casco Central',
      type: 'Barrio Cívico e Histórico Auriazul',
      desc: 'El corazón cívico y deportivo de Luque. Sede oficial del Club Sportivo Luqueño y su mítico Estadio Feliciano Cáceres. Es epicentro de festejos ciudadanos y memoria patriótica.',
      equipments: ['Estadio Feliciano Cáceres', 'Escuela Gral. Elizardo Aquino', 'Sede Sportivo Luqueño', 'Paseos Comerciales'],
      comisiones: 'Comisión Vecinal Auriazul Primer Barrio',
    },
    {
      num: 12,
      id: 'segundo-barrio',
      name: 'Segundo Barrio',
      zone: 'Casco Central',
      type: 'Barrio Artesanal de Orfebres',
      desc: 'Cuna indiscutida de los maestros de la filigrana en oro y plata y luthiers de arpas paraguayas. Calles históricas adoquinadas y casonas de galerías continuas.',
      equipments: ['Talleres Tradicionales de Filigrana', 'Luthiers de Arpas y Guitarras', 'Institutos Educativos'],
      comisiones: 'Comisión de Fomento Segundo Barrio',
    },
    {
      num: 13,
      id: 'tercer-barrio',
      name: 'Tercer Barrio',
      zone: 'Casco Central',
      type: 'Barrio Urbano y Educativo',
      desc: 'Sede de emblemáticos colegios secundarios y dependencias cívicas. Conecta fluidamente el casco antiguo con las salidas hacia San Lorenzo y la ruta a Areguá.',
      equipments: ['Colegio Nacional de Luque', 'USF Tercer Barrio', 'Plazas Barriales', 'Centros Asistenciales'],
      comisiones: 'Comisión de Mejoramiento Barrial Tercer Barrio',
    },
    {
      num: 14,
      id: 'cuarto-barrio',
      name: 'Cuarto Barrio',
      zone: 'Casco Central',
      type: 'Barrio Residencial y Comercial Denso',
      desc: 'Área urbana densamente poblada con intensa actividad comercial de almacenes, farmacias y microempresas familiares, con clubes sociales y centros de salud.',
      equipments: ['Centro de Salud Municipal', 'Club Capitán Andrés Insfrán', 'Escuela Básica N° 267', 'Plazas Recreativas'],
      comisiones: 'Asociación de Vecinos de Cuarto Barrio',
    },
    {
      num: 15,
      id: 'zarate-isla',
      name: 'Zárate Isla',
      zone: 'Zona Norte y Compañías',
      type: 'Compañía Heroica y Productiva',
      desc: 'Cuna natal del ilustre héroe nacional Gral. José Elizardo Aquino. Combina huertas tradicionales, granjas y modernos loteamientos cerrados en constante valorización.',
      equipments: ['USF Zárate Isla', 'Capilla Virgen de Fátima', 'Club Social y Deportivo Zárate Isla', 'Colegios'],
      comisiones: 'Comisión Vecinal de Fomento Zárate Isla',
    },
    {
      num: 16,
      id: 'loma-merlo',
      name: 'Loma Merlo',
      zone: 'Casco Central / Oeste',
      type: 'Barrio Corporativo, Turístico y Hotelero',
      desc: 'Estratégico polo internacional de Luque. Concentra la sede de la CONMEBOL, cadenas hoteleras 5 estrellas y modernos edificios corporativos sobre la autopista.',
      equipments: ['Sede Central y Museo de la CONMEBOL', 'Hoteles 5 Estrellas', 'Autopista Silvio Pettirossi'],
      comisiones: 'Asociación de Vecinos Loma Merlo',
    },
    {
      num: 17,
      id: 'ykua-karanday',
      name: 'Ykua Karanda’y',
      zone: 'Zona Central / Sur',
      type: 'Barrio Histórico de Manantiales y Artesanía',
      desc: 'Histórico enclave de nacientes de agua dulce y tejedoras de fibras de palma karanda’y (sombreros, cestos y pantallas tradicionales). Símbolo de laboriosidad comunitaria.',
      equipments: ['Manantial Histórico Ykua', 'Capilla Comunitaria', 'Plazoleta Verde y Canchas', 'Talleres de Artesanía'],
      comisiones: 'Comisión de Rescate Cultural e Hídrico Ykua Karanda’y',
    },
    {
      num: 18,
      id: 'ykaa',
      name: 'Yka’a',
      zone: 'Zona Sur',
      type: 'Barrio Residencial y Productivo',
      desc: 'Nombrado en memoria del antiguo cacique Yka’a. Sector dinámico con talleres de confección textil, carpinterías y una conexión directa hacia el este del departamento.',
      equipments: ['USF Yka’a', 'Escuela Básica Graduada', 'Plaza San Antonio', 'Capillas Tradicionales'],
      comisiones: 'Comisión de Acción Vecinal Yka’a',
    },
    {
      num: 19,
      id: 'mora-kue',
      name: 'Mora Kue',
      zone: 'Zona Norte y Compañías',
      type: 'Compañía Residencial y Comercial',
      desc: 'Extensa y poblada compañía del sector norte luqueño. Cuenta con un activo movimiento comercial sobre sus arterias pavimentadas, cooperativas y centros escolares.',
      equipments: ['USF Mora Kue', 'Colegios Públicos y Subvencionados', 'Plaza Deportiva Mora Kue', 'Puestos Policiales'],
      comisiones: 'Comisión Vecinal Pro-Progreso Mora Kue',
    },
    {
      num: 20,
      id: 'canada-garay',
      name: 'Cañada Garay',
      zone: 'Zona Norte y Compañías',
      type: 'Compañía Semirrural y Residencial',
      desc: 'Comunidad caracterizada por su tranquilidad campestre, quintas familiares de fin de semana y comités vecinales abocados al mejoramiento de caminos vecinales.',
      equipments: ['Escuela Básica N° 340', 'Capilla San Roque', 'Cancha Comunitaria', 'Salón Vecinal'],
      comisiones: 'Comisión Vecinal Cañada Garay',
    },
    {
      num: 21,
      id: 'yukyry',
      name: 'Yukyry',
      zone: 'Zona Este / Humedales',
      type: 'Compañía Histórica y de Humedales',
      desc: 'Asentamiento histórico a orillas del arroyo de aguas saladas Yukyry, fundamental en los orígenes coloniales de 1537. Importante corredor ecológico de humedales.',
      equipments: ['Puente y Cuenca Yukyry', 'Centro Escolar', 'Capilla Tradicional', 'Puestos de Auxilio'],
      comisiones: 'Comisión Ambiental y Vecinal Yukyry',
    },
    {
      num: 22,
      id: 'ita-angua',
      name: 'Itá Angu’a',
      zone: 'Zona Norte y Compañías',
      type: 'Compañía Tradicional',
      desc: 'Compañía de hermosos paisajes serranos y topografía quebrada, con pobladores dedicados a la agricultura familiar, quintas y producción comunitaria.',
      equipments: ['Capilla San Isidro Labrador', 'Escuela Rural', 'Salón Social Barrial', 'Canchas'],
      comisiones: 'Comisión de Vecinos Itá Angu’a',
    },
    {
      num: 23,
      id: 'marin-kaaguy',
      name: 'Marin Ka’aguy',
      zone: 'Zona Norte y Compañías',
      type: 'Compañía Ecológica y Rural',
      desc: 'Sector preservado con vegetación nativa y arroyos cristalinos. Destacado por su entorno pacífico, granjas avícolas y fincas de esparcimiento.',
      equipments: ['Escuela Básica', 'Senderos Verdes', 'Comité de Productores', 'Capilla Comunitaria'],
      comisiones: 'Comisión de Fomento Marin Ka’aguy',
    },
    {
      num: 24,
      id: 'tarumandy',
      name: 'Tarumandy',
      zone: 'Zona Norte / Ruta a San Ber',
      type: 'Compañía Turística y Eco-Recreativa',
      desc: 'Eje ecoturístico sobre la ruta Luque - San Bernardino. Ofrece posadas campestres, balnearios naturales sobre arroyos y productores frutihortícolas locales.',
      equipments: ['Puesto de Salud Tarumandy', 'Balnearios y Posadas Turísticas', 'Escuela Rural', 'Capilla San Roque'],
      comisiones: 'Comisión de Turismo y Productores de Tarumandy',
    },
    {
      num: 25,
      id: 'itapuami-1',
      name: 'Itapuamí I',
      zone: 'Zona Norte y Compañías',
      type: 'Compañía Agropecuaria y Campestre',
      desc: 'Primera sección de la histórica compañía Itapuamí. Reconocida por sus tambos lecheros tradicionales, huertas orgánicas y apacible vida comunitaria.',
      equipments: ['Capilla San Pedro', 'Escuela Rural N° 812', 'Plaza Itapuamí', 'Comités Agrícolas'],
      comisiones: 'Comité de Vecinos Itapuamí I',
    },
    {
      num: 26,
      id: 'itapuami-2',
      name: 'Itapuamí II',
      zone: 'Zona Norte y Compañías',
      type: 'Compañía Agropecuaria de Altura',
      desc: 'Segunda sección en colindancia con las serranías de la Cordillera de los Altos. Destacan sus panorámicas naturales, pequeñas chacras y cría de animales menores.',
      equipments: ['Escuela Comunitaria', 'Puesto Policial Rural', 'Centro de Acopio Agrícola', 'Capilla'],
      comisiones: 'Comisión Vecinal Itapuamí II',
    },
    {
      num: 27,
      id: 'tarumandy-rio-salado',
      name: 'Tarumandy del Río Salado',
      zone: 'Zona Norte / Cuenca del Lago',
      type: 'Compañía Ribereña y Ecológica',
      desc: 'Sector ribereño sobre las márgenes del Río Salado, afluente del Lago Ypacaraí. Zona de alto valor biológico, pesca artesanal y reservas naturales.',
      equipments: ['Embarcadero y Mirador del Río Salado', 'Escuela Rural', 'Puesto de Guardaparques', 'Capilla'],
      comisiones: 'Comisión de Protección Ribereña Río Salado',
    },
    {
      num: 28,
      id: 'nueva-asuncion',
      name: 'Nueva Asunción',
      zone: 'Zona Norte y Compañías',
      type: 'Compañía en Consolidación Urbana',
      desc: 'Comunidad en constante desarrollo urbanístico, caracterizada por la llegada de nuevas familias, comités pro-empedrado y extensión de redes de servicios básicos.',
      equipments: ['Plaza Comunitaria Nueva Asunción', 'Capilla Vecinal', 'Comité de Mejoramiento Barrial'],
      comisiones: 'Comisión Pro-Desarrollo Nueva Asunción',
    },
  ];

  const zones = ['Todos', 'Casco Central', 'Zona Sur', 'Zona Norte y Compañías'];

  const filteredBarrios = useMemo(() => {
    return barrios.filter((b) => {
      let matchesZone = true;
      if (selectedZone === 'Casco Central') {
        matchesZone = b.zone.includes('Casco Central');
      } else if (selectedZone === 'Zona Sur') {
        matchesZone = b.zone.includes('Zona Sur') || b.zone.includes('Central / Sur');
      } else if (selectedZone === 'Zona Norte y Compañías') {
        matchesZone = b.zone.includes('Zona Norte') || b.zone.includes('Zona Este');
      }

      const cleanTerm = searchTerm.toLowerCase().trim();
      if (!cleanTerm) return matchesZone;

      const numStr = b.num.toString();
      const haystack = (
        b.name +
        ' ' +
        numStr +
        ' ' +
        b.desc +
        ' ' +
        b.type +
        ' ' +
        b.equipments.join(' ') +
        ' ' +
        b.comisiones
      ).toLowerCase();

      return matchesZone && (haystack.includes(cleanTerm) || cleanTerm === numStr);
    });
  }, [searchTerm, selectedZone]);

  const scrollToBarrio = (id) => {
    const el = document.getElementById(\`barrio-\${id}\`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('barrio-highlight-pulse');
      setTimeout(() => {
        el.classList.remove('barrio-highlight-pulse');
      }, 2000);
    }
  };

  return (
    <div className="subpage-view">
      <PageHero
        eyebrow="DIVISIÓN TERRITORIAL Y COMUNIDAD"
        title="Barrios y Compañías de Luque"
        subtitle="Conocé los 28 barrios y compañías oficiales que componen la estructura municipal de Luque: mapa territorial, nómina oficial, equipamiento comunitario y comisiones vecinales."
        category="Ciudad"
        badge="Nomenclatura Municipal Oficial"
        onBackToHome={onBackToHome}
      />

      <section className="section-pad">
        <div className="container">
          {/* Métricas territoriales */}
          <div className="barrios-stats-grid">
            <div className="barrio-stat-box">
              <Building2 size={24} />
              <div>
                <b>28 Barrios Oficiales</b>
                <span>Estructura municipal homologada</span>
              </div>
            </div>
            <div className="barrio-stat-box">
              <Users size={24} />
              <div>
                <b>+180 Comisiones Vecinales</b>
                <span>Participación comunitaria activa</span>
              </div>
            </div>
            <div className="barrio-stat-box">
              <HeartPulse size={24} />
              <div>
                <b>22 Unidades de Salud (USF)</b>
                <span>Atención primaria en territorio</span>
              </div>
            </div>
            <div className="barrio-stat-box">
              <GraduationCap size={24} />
              <div>
                <b>+90 Instituciones Educativas</b>
                <span>Escuelas y colegios públicos</span>
              </div>
            </div>
          </div>

          {/* SECCIÓN PRINCIPAL: TABLA OFICIAL Y MAPA TERRITORIAL */}
          <div className="barrios-official-banner-wrap" style={{ marginBottom: '2.5rem' }}>
            <div className="barrios-layout-split">
              {/* Columna Izquierda: Tabla Oficial de los 28 Barrios (Exacta del Portal Oficial) */}
              <div className="barrios-table-card">
                <div className="barrios-table-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Table size={18} style={{ color: 'var(--accent-yellow)' }} />
                    <span className="barrios-table-eyebrow">NÓMINA INSTITUCIONAL</span>
                  </div>
                  <h3>Barrios de Luque (Oficial N.º 1 al 28)</h3>
                  <p>Hacé clic en cualquier barrio para ubicar su ficha informativa detallada:</p>
                </div>

                <div className="barrios-table-scroll-container">
                  <table className="barrios-wikitable">
                    <thead>
                      <tr>
                        <th style={{ width: '40px', textAlign: 'center' }}>N.º</th>
                        <th>Barrio / Compañía</th>
                        <th style={{ width: '40px', textAlign: 'center' }}>N.º</th>
                        <th>Barrio / Compañía</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Array.from({ length: 14 }).map((_, idx) => {
                        const left = barrios[idx];
                        const right = barrios[idx + 14];

                        return (
                          <tr key={idx}>
                            <td className="td-num">
                              <b>{left.num}</b>
                            </td>
                            <td className="td-name">
                              <button
                                type="button"
                                className="table-barrio-link"
                                onClick={() => scrollToBarrio(left.id)}
                                title={\`Ver detalles de \${left.name}\`}
                              >
                                {left.name}
                              </button>
                            </td>
                            <td className="td-num">
                              <b>{right.num}</b>
                            </td>
                            <td className="td-name">
                              <button
                                type="button"
                                className="table-barrio-link"
                                onClick={() => scrollToBarrio(right.id)}
                                title={\`Ver detalles de \${right.name}\`}
                              >
                                {right.name}
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div style={{ padding: '0.75rem 1.25rem', background: '#f8fafc', borderTop: '1px solid #e2e8f0', fontSize: '0.78rem', color: '#64748b' }}>
                  <span>* Clasificación oficial según el Catastro Territorial de la Municipalidad de Luque.</span>
                </div>
              </div>

              {/* Columna Derecha: Mapa Territorial Oficial */}
              <div className="barrios-map-card">
                <div className="barrios-map-header">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Map size={18} style={{ color: 'var(--primary-blue)' }} />
                      <span className="barrios-map-eyebrow">PLANO GENERAL DEL DISTRITO</span>
                    </div>
                    <button
                      type="button"
                      className="btn-expand-map"
                      onClick={() => setIsMapModalOpen(true)}
                      title="Ver mapa en pantalla completa"
                    >
                      <Maximize2 size={14} />
                      <span>Pantalla Completa</span>
                    </button>
                  </div>
                  <h3>Mapa de Barrios y Lugares Turísticos</h3>
                </div>

                <div className="barrios-map-img-frame" style={{ cursor: 'default' }}>
                  <iframe
                    src="https://maps.google.com/maps?q=Luque,+Paraguay&t=&z=13&ie=UTF8&iwloc=&output=embed"
                    title="Mapa oficial de Barrios y Distrito de Luque"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    style={{ width: '100%', height: '420px', border: 0, display: 'block' }}
                  ></iframe>
                </div>

                <div style={{ padding: '0.85rem 1.25rem', background: '#f8fafc', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.8rem', color: '#475569' }}>
                  <span>División política con límites y principales atractivos</span>
                  <a
                    href="https://www.google.com/maps/place/Luque,+Paraguay"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="map-download-link"
                    style={{ color: 'var(--primary-blue)', fontWeight: 700, textDecoration: 'none' }}
                  >
                    Abrir en Google Maps ↗
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* BUSCADOR Y FILTROS POR ZONA */}
          <div className="barrios-search-filter-wrap">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', width: '100%' }}>
              <div className="search-field" style={{ flex: '1 1 320px', maxWidth: '500px' }}>
                <Search size={20} className="search-field-icon" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Buscar barrio por nombre, número (1-28) o equipamiento..."
                  aria-label="Buscar barrio de Luque"
                />
                {searchTerm && (
                  <button className="clear-search-btn" onClick={() => setSearchTerm('')} aria-label="Limpiar búsqueda">
                    ×
                  </button>
                )}
              </div>

              <div className="category-filters" role="tablist">
                {zones.map((zone) => {
                  let count = 0;
                  if (zone === 'Todos') count = barrios.length;
                  else if (zone === 'Casco Central') count = barrios.filter((b) => b.zone.includes('Casco Central')).length;
                  else if (zone === 'Zona Sur') count = barrios.filter((b) => b.zone.includes('Zona Sur') || b.zone.includes('Central / Sur')).length;
                  else if (zone === 'Zona Norte y Compañías') count = barrios.filter((b) => b.zone.includes('Zona Norte') || b.zone.includes('Zona Este')).length;

                  const isActive = selectedZone === zone;
                  return (
                    <button
                      key={zone}
                      className={\`cat-pill \${isActive ? 'active' : ''}\`}
                      onClick={() => setSelectedZone(zone)}
                      role="tab"
                      aria-selected={isActive}
                    >
                      <span>{zone}</span>
                      <span className="cat-count">{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Barra de Resultados */}
          <div className="search-results-bar">
            <span>
              Mostrando <strong>{filteredBarrios.length}</strong> de {barrios.length} barrios y compañías oficiales
              {selectedZone !== 'Todos' && \` en "\${selectedZone}"\`}
              {searchTerm && \` para "\${searchTerm}"\`}
            </span>
            {(searchTerm || selectedZone !== 'Todos') && (
              <button
                className="btn-reset"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedZone('Todos');
                }}
              >
                Ver todos los barrios
              </button>
            )}
          </div>

          {/* GRILLA DE TARJETAS DE LOS 28 BARRIOS */}
          <div className="barrios-cards-grid">
            {filteredBarrios.map((b) => (
              <div className="barrio-detail-card" key={b.id} id={\`barrio-\${b.id}\`}>
                <div className="barrio-card-header">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <span className="barrio-official-num-pill">N.º {b.num < 10 ? \`0\${b.num}\` : b.num}</span>
                    <span className="barrio-zone-pill">{b.zone}</span>
                  </div>

                  <div className="barrio-title-wrap">
                    <h3>{b.name}</h3>
                    <span className="barrio-type-label">{b.type}</span>
                  </div>
                </div>

                <p className="barrio-desc">{b.desc}</p>

                <div className="barrio-equipments-box">
                  <strong>Equipamiento e Hitos Comunitarios:</strong>
                  <div className="barrio-tags-wrap">
                    {b.equipments.map((eq, i) => (
                      <span className="barrio-equipment-tag" key={i}>
                        <CheckCircle2 size={12} />
                        <span>{eq}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="barrio-footer-info">
                  <div className="barrio-comision-row">
                    <Users size={14} />
                    <small>
                      <b>Organización:</b> {b.comisiones}
                    </small>
                  </div>

                  <a
                    href={\`https://www.google.com/maps/search/Luque+Paraguay+Barrio+\${encodeURIComponent(b.name)}\`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="barrio-map-link-btn"
                    title={\`Ver \${b.name} en Google Maps\`}
                  >
                    <MapPin size={13} />
                    <span>Ubicar en Mapa</span>
                    <ExternalLink size={12} style={{ opacity: 0.7 }} />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Banner de Participación Vecinal */}
          <div className="vecinos-participation-card">
            <div className="vecinos-card-icon">
              <Users size={32} />
            </div>
            <div className="vecinos-card-text">
              <h3>¿Formás parte de una Comisión Vecinal en Luque?</h3>
              <p>
                La Dirección de Bienestar Social y Participación Ciudadana brinda asesoramiento técnico para el
                reconocimiento municipal oficial, asambleas de renovación de autoridades barriales y presentación
                de proyectos de plazas, empedrados, iluminación y saneamiento ambiental.
              </p>
              <div className="vecinos-card-cta">
                <a href="#contacto" onClick={onBackToHome} className="btn btn-navy">
                  <span>Mesa de Atención a Comisiones Vecinales</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MODAL DE MAPA EN PANTALLA COMPLETA */}
      {isMapModalOpen && (
        <div className="barrio-modal-overlay" onClick={() => setIsMapModalOpen(false)}>
          <div className="barrio-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="barrio-modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Map size={20} style={{ color: 'var(--accent-yellow)' }} />
                <h4>Plano Oficial de Barrios y Puntos Turísticos de Luque</h4>
              </div>
              <button
                type="button"
                className="barrio-modal-close-btn"
                onClick={() => setIsMapModalOpen(false)}
                aria-label="Cerrar modal"
              >
                <X size={20} />
              </button>
            </div>
            <div className="barrio-modal-body" style={{ padding: 0 }}>
              <iframe
                src="https://maps.google.com/maps?q=Luque,+Paraguay&t=&z=13&ie=UTF8&iwloc=&output=embed"
                title="Mapa oficial ampliado de Luque"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                style={{ width: '100%', height: '70vh', minHeight: '420px', border: 0, display: 'block' }}
              ></iframe>
            </div>
            <div className="barrio-modal-footer">
              <span>Municipalidad de Luque · Departamento Central, Paraguay</span>
              <a
                href="https://www.google.com/maps/place/Luque,+Paraguay"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-navy"
                style={{ padding: '0.4rem 0.9rem', fontSize: '0.85rem' }}
              >
                Abrir en Google Maps ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
`,ai=`import { useState, useMemo } from 'react';
import PageHero from './PageHero.jsx';
import {
  Calendar,
  MapPin,
  Clock,
  Sparkles,
  Utensils,
  Music,
  Tag,
  Users,
  Check,
  Search,
  Navigation,
  ExternalLink,
  Map,
  ChevronDown,
  ChevronUp,
  Award,
  Flame,
} from 'lucide-react';

export default function EventosPage({ onBackToHome }) {
  const [selectedFilter, setSelectedFilter] = useState('Todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeMapId, setActiveMapId] = useState(null);

  const events = [
    {
      id: 'kure-luque-ara',
      title: 'Kure Luque Ára (El Gran Día del Cerdo Luqueño)',
      category: 'Gastronomía y Tradición',
      period: 'Mes de Julio (Anual)',
      location: 'Ciclovía Municipal de Luque (Barrio Bella Vista)',
      time: 'Desde las 08:00 hasta las 22:00 hs',
      image: '/Kure Luque Ára (El Gran Día del Cerdo Luqueño).jpeg',
      fallbackImage: '/ciclovia de luque.jpg',
      featured: true,
      googleMapsUrl: 'https://maps.google.com/?q=Ciclovia+Municipal+de+Luque',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1752.7501649877352!2d-57.49154170135292!3d-25.26320961513301!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da561f09ca0a9%3A0x2c70a08d51bdcce4!2sAntigua%20Estaci%C3%B3n%20del%20Tren!5e0!3m2!1ses!2spy!4v1652831846534!5m2!1ses!2spy',
      summary:
        'La mayor fiesta popular y gastronómica de Luque y del departamento Central. Rinde homenaje al emblemático cerdo luqueño con la preparación de más de 12.000 kilos de carne porcina en todas sus variedades culinarias, atrayendo a más de 50.000 comensales.',
      details: [
        'Asado de cerdo a la estaca, lechón al tatakua tradicional y costillares marinados',
        'Enrollados caseros, morcillas, butifarras luqueñas y chicharõ trenzado',
        'Concurso oficial y premiación del "Kure más pesado" y del "Kure más simpático"',
        'Escenario central con grupos folclóricos, elencos de danza paraguaya y orquestas de cumbia',
        'Gran feria de orfebrería en filigrana de oro y plata y artesanías en cuero',
      ],
    },
    {
      id: 'patronales-rosario',
      title: 'Fiestas Patronales de Nuestra Señora del Rosario',
      category: 'Festividades Religiosas',
      period: '7 de Octubre (Novenario desde el 28 de Septiembre)',
      location: 'Santuario del Rosario y Calles Céntricas de Luque',
      time: 'Misas desde las 06:00 hs / Serenata central a las 20:00 hs',
      image: '/Fiestas Patronales de Nuestra Señora del Rosario.jpg',
      fallbackImage: '/lugar-santuario.jpg',
      featured: true,
      googleMapsUrl: 'https://goo.gl/maps/xD41z2PeWaN2eb8N6',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14432.427298528251!2d-57.50890016555788!3d-25.266991672247233!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945daf897855715d%3A0x645129eb85827454!2sSantuario%20Virgen%20del%20Rosario%2C%20Luque!5e0!3m2!1ses!2spy!4v1652834176976!5m2!1ses!2spy',
      summary:
        'La máxima expresión de fe comunitaria luqueña. Congrega a decenas de miles de peregrinos de todo el Paraguay con misas multitudinarias, procesiones terrestres, la emocionante bendición aérea con lanzamiento de pétalos de rosa y la tradicional procesión de jinetes.',
      details: [
        'Solemne procesión de la imagen sagrada patronal por el casco histórico',
        'Tradicional procesión aérea en helicóptero y bendición mariana sobre toda la ciudad',
        'Gran serenata popular a la Virgen con conjuntos de arpas y la Banda Municipal de Luque',
        'Show de fuegos artificiales de bajo impacto sonoro y cantina parroquial tradicional',
        'Desfile de agrupaciones ecuestres y jinetes luqueños vestidos de azul y oro',
      ],
    },
    {
      id: 'expo-luque',
      title: 'Expo Luque: Feria de Artesanía, Industria y Comercio',
      category: 'Exposiciones y Ferias',
      period: 'Meses de Septiembre / Octubre (10 Días de Muestra)',
      location: 'Plaza Central Mariscal López',
      time: 'Lunes a Domingos de 09:00 a 22:30 hs',
      image: '/Expo Luque Feria de Artesanía, Industria y Comercio.jpg',
      fallbackImage: '/Plaza-Estacion.jpg',
      featured: false,
      googleMapsUrl: 'https://maps.google.com/?q=Plaza+Mariscal+Lopez+Luque',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.8800000000000!2d-57.49600000000000!3d-25.26750000000000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945daf8849a449b1%3A0x3a2f2fdcb61496e!2sPlaza%20Mariscal%20L%C3%B3pez!5e0!3m2!1ses!2spy!4v1652833335189!5m2!1ses!2spy',
      summary:
        'La vitrina emblemática del talento, la manufactura y la innovación luqueña. Más de 120 stands exhiben la más fina orfebrería en filigrana, arpas paraguayas de luthiers certificados, calzados de cuero genuino, gastronomía y tecnología nacional.',
      details: [
        'Exposición y venta directa de filigrana con certificado de pureza garantizado',
        'Demostraciones en vivo de luthiers calibrando y tallando arpas de maderas nobles',
        'Pabellón industrial con empresas metalúrgicas, calzados y servicios del distrito',
        'Patio gastronómico con comidas típicas y cervecerías artesanales de la región',
        'Noches temáticas de conciertos de jazz, música folclórica y orquestas infantojuveniles',
      ],
    },
    {
      id: 'festival-arpa-filigrana',
      title: 'Festival Internacional del Arpa y de la Filigrana',
      category: 'Música y Arte',
      period: 'Mes de Noviembre (Edición Anual)',
      location: 'Centro Cultural y Teatro Municipal Balderrama',
      time: 'Viernes y Sábados a partir de las 19:30 hs',
      image: '/Festival Internacional del Arpa y de la Filigrana.jpeg',
      fallbackImage: '/arpa-luque.jpg',
      featured: false,
      googleMapsUrl: 'https://maps.google.com/?q=Teatro+Municipal+Balderrama+Luque',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.8500000000000!2d-57.49400000000000!3d-25.26600000000000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945daf8849a449b1%3A0x3a2f2fdcb61496e!2sCentro%20Cultural%20Balderrama!5e0!3m2!1ses!2spy!4v1652833335189!5m2!1ses!2spy',
      summary:
        'Homenaje internacional al instrumento rey de nuestra identidad musical y a los artesanos del hilo de plata y oro. Destacados arpistas nacionales y delegaciones extranjeras interpretan polcas, guaranias y melodías clásicas universales.',
      details: [
        'Ensamble monumental de más de 50 arpas paraguayas en escena simultánea',
        'Tributo a los compositores históricos y creadores luqueños de la guarania',
        'Muestra viva del proceso de urdido y soldado de filigrana sobre el escenario',
        'Entrega del galardón de honor al mérito artístico "Filigrana de Oro"',
        'Talleres abiertos de luthería y técnica de ejecución para jóvenes talentos',
      ],
    },
    {
      id: 'san-juan-luqueno',
      title: 'Tradicional San Juan Ára Luqueño',
      category: 'Costumbres y Tradición',
      period: '23 y 24 de Junio (Víspera y Festividad)',
      location: 'Centro Cívico Municipal y Plazas Barriales',
      time: 'Desde las 17:00 hs hasta la medianoche',
      image: '/Tradicional San Juan Ára Luqueño.jpg',
      fallbackImage: '/historia-plaza.jpg',
      featured: false,
      googleMapsUrl: 'https://maps.google.com/?q=Municipalidad+de+Luque',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.7500000000000!2d-57.49000000000000!3d-25.26500000000000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da561f09ca0a9%3A0x2c70a08d51bdcce4!2sMunicipalidad%20de%20Luque!5e0!3m2!1ses!2spy!4v1652831846534!5m2!1ses!2spy',
      summary:
        'Una de las fiestas populares más coloridas y concurridas del país. Reúne las delicias gastronómicas tradicionales de San Juan elaboradas por comisiones de vecinos, junto con los juegos autóctonos y representaciones folclóricas llenas de humor.',
      details: [
        'Sabores autóctonos: pajagua maskada, mbeju mestizo al tatakua, pastel mandi\\'o y chipa so\\'o',
        'Juegos de tradición: Judas Kái, Toro Candil, Yvyra Syĩ (palo enjabonado) y Paila Jeheréi',
        'Juego de las brasas (Tata Ári Jehasa) bajo supervisión y tradición ritual',
        'Divertido casamiento koygua con elenco teatral municipal y música folclórica en vivo',
        'Fondos recaudados destinados a obras sociales y mejoras barriales',
      ],
    },
    {
      id: 'desfile-patrio',
      title: 'Desfile Cívico-Estudiantil de la Independencia',
      category: 'Cívico y Conmemorativo',
      period: '14 y 15 de Mayo (Fiestas Patrias)',
      location: 'Avda. General Aquino (Microcentro de Luque)',
      time: 'A partir de las 07:30 hs',
      image: '/Desfile Cívico-Estudiantil de la Independencia.avif',
      fallbackImage: '/Aniversario-bailarinas-luquenas.jpg',
      featured: false,
      googleMapsUrl: 'https://maps.google.com/?q=Avenida+General+Aquino+Luque',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3850.3439607375817!2d-57.4959007566448!3d-25.267401506716517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945daf8849a449b1%3A0x3a2f2fdcb61496e!2sMauseleo%20del%20Gral.%20Jos%C3%A9%20Elizardo%20Aquino!5e0!3m2!1ses!2spy!4v1652833335189!5m2!1ses!2spy',
      summary:
        'El desfile cívico y estudiantil más multitudinario del departamento Central. Decenas de colegios públicos y privados, cuerpos de bomberos voluntarios, reservistas y agrupaciones civiles marchan con orgullo rindiendo tributo a la gesta libertaria de 1811.',
      details: [
        'Participación de más de 70 instituciones educativas de Luque y sus 28 barrios',
        'Bandas de gala, liras, tambores y batallones de abanderados escolares',
        'Homenaje solemne con ofrenda floral en el Mausoleo del Gral. Elizardo Aquino',
        'Desfile de honor del Cuerpo de Bomberos Voluntarios y la Policía Municipal',
        'Acompañamiento masivo de familias luqueñas a lo largo de toda la avenida',
      ],
    },
    {
      id: 'aniversario-ciudad',
      title: 'Aniversario de Elevación a Ciudad y Gala Folclórica',
      category: 'Cívico y Conmemorativo',
      period: '27 de Diciembre (Semana Ciudadana)',
      location: 'Peatonal Histórica y Centro Cívico Municipal',
      time: 'A partir de las 19:00 hs',
      image: '/Aniversario-bailarinas-luquenas.jpg',
      fallbackImage: '/farias.jpg',
      featured: false,
      googleMapsUrl: 'https://maps.google.com/?q=Peatonal+Historica+Luque',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3850.3439607375817!2d-57.4959007566448!3d-25.267401506716517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945daf8849a449b1%3A0x3a2f2fdcb61496e!2sMauseleo%20del%20Gral.%20Jos%C3%A9%20Elizardo%20Aquino!5e0!3m2!1ses!2spy!4v1652833335189!5m2!1ses!2spy',
      summary:
        'Conmemoración solemne del decreto de 1935 que elevó oficialmente a Luque al rango de Ciudad. Una semana de actividades culturales que culmina con una gran gala de ballet folclórico, distinciones cívicas y serenata popular bajo las estrellas.',
      details: [
        'Presentación estelar de la Escuela Municipal de Danza y Ballet Folclórico',
        'Concierto especial de la Orquesta de Cámara y Banda de Músicos de Luque',
        'Entrega de la medalla "Ciudadano Ilustre" a personalidades destacadas',
        'Paseo peatonal adornado con iluminación festiva y ferias gastronómicas',
        'Cierre con fuegos de artificio y serenata comunitaria a la ciudad',
      ],
    },
  ];

  const filterOptions = [
    'Todos',
    'Gastronomía y Tradición',
    'Festividades Religiosas',
    'Exposiciones y Ferias',
    'Música y Arte',
    'Cívico y Conmemorativo',
  ];

  const filteredEvents = useMemo(() => {
    return events.filter((e) => {
      const matchCat = selectedFilter === 'Todos' || e.category === selectedFilter;
      const cleanTerm = searchTerm.toLowerCase().trim();
      if (!cleanTerm) return matchCat;

      const haystack = (e.title + ' ' + e.category + ' ' + e.period + ' ' + e.summary + ' ' + e.location + ' ' + e.details.join(' ')).toLowerCase();
      return matchCat && haystack.includes(cleanTerm);
    });
  }, [events, selectedFilter, searchTerm]);

  const toggleMap = (id) => {
    setActiveMapId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="subpage-view">
      <PageHero
        eyebrow="CALENDARIO CULTURAL, ARTÍSTICO Y POPULAR"
        title="Eventos y Festividades"
        subtitle="Viví las celebraciones más emblemáticas de la República de Luque: el Kure Luque Ára, la fiesta patronal de la Virgen del Rosario, la Expo Luque, el Festival del Arpa y las galas cívicas tradicionales."
        category="Ciudad"
        badge="Cultura Viva y Tradición"
        onBackToHome={onBackToHome}
      />

      <section className="section-pad">
        <div className="container">
          {/* Banner de Evento Destacado: Kure Luque Ára */}
          <div className="kure-featured-banner">
            <div className="kure-featured-badge">
              <Sparkles size={16} />
              <span>EL EVENTO MÁS ESPERADO DEL AÑO EN LUQUE</span>
            </div>
            <h2>Kure Luque Ára: El Gran Día del Cerdo Luqueño</h2>
            <p>
              Una celebración multitudinaria que reúne a más de 50.000 visitantes de todo el país en la Ciclovía
              Municipal de Luque. Disfrutá del sabor de nuestra gastronomía, las danzas folclóricas, los concursos tradicionales
              y la inconfundible calidez del pueblo auriazul.
            </p>
            <div className="kure-metrics-row">
              <div className="kure-metric">
                <b>+12.000 kg</b>
                <span>De carne porcina asada</span>
              </div>
              <div className="kure-metric">
                <b>+50.000</b>
                <span>Comensales y visitantes</span>
              </div>
              <div className="kure-metric">
                <b>100%</b>
                <span>Música, danza y tradición</span>
              </div>
            </div>
          </div>

          {/* Botonera de Salto Rápido a los Eventos */}
          <div className="quick-jump-places-grid" style={{ marginBottom: '2rem' }}>
            <a href="#kure-luque-ara" className="quick-jump-place-pill">
              <Sparkles size={15} />
              <span>Kure Luque Ára</span>
            </a>
            <a href="#patronales-rosario" className="quick-jump-place-pill">
              <Award size={15} />
              <span>Virgen del Rosario</span>
            </a>
            <a href="#expo-luque" className="quick-jump-place-pill">
              <Tag size={15} />
              <span>Expo Luque</span>
            </a>
            <a href="#festival-arpa-filigrana" className="quick-jump-place-pill">
              <Music size={15} />
              <span>Festival del Arpa</span>
            </a>
            <a href="#san-juan-luqueno" className="quick-jump-place-pill">
              <Flame size={15} />
              <span>San Juan Ára</span>
            </a>
            <a href="#desfile-patrio" className="quick-jump-place-pill">
              <Users size={15} />
              <span>Desfile de Independencia</span>
            </a>
            <a href="#aniversario-ciudad" className="quick-jump-place-pill">
              <Calendar size={15} />
              <span>Aniversario de Ciudad</span>
            </a>
          </div>

          {/* Filtros por Categoría y Buscador */}
          <div className="barrios-search-filter-wrap" style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', width: '100%' }}>
              <div className="search-field" style={{ flex: '1 1 300px', maxWidth: '450px' }}>
                <Search size={18} className="search-field-icon" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Buscar festival, fecha o plato típico..."
                  aria-label="Buscar evento o festividad en Luque"
                />
                {searchTerm && (
                  <button className="clear-search-btn" onClick={() => setSearchTerm('')} aria-label="Limpiar búsqueda">
                    ×
                  </button>
                )}
              </div>

              <div className="category-filters" role="tablist">
                {filterOptions.map((opt) => {
                  const count = opt === 'Todos' ? events.length : events.filter((e) => e.category === opt).length;
                  const isActive = selectedFilter === opt;
                  return (
                    <button
                      key={opt}
                      className={\`cat-pill \${isActive ? 'active' : ''}\`}
                      onClick={() => setSelectedFilter(opt)}
                      role="tab"
                      aria-selected={isActive}
                    >
                      <span>{opt}</span>
                      <span className="cat-count">{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Grilla de Tarjetas de Eventos */}
          <div className="events-cards-grid">
            {filteredEvents.map((ev) => {
              const isMapOpen = activeMapId === ev.id;

              return (
                <article className="event-detail-card" key={ev.id} id={ev.id}>
                  <div className="event-image-wrap">
                    <img
                      src={ev.image}
                      alt={ev.title}
                      loading="lazy"
                      width="600"
                      height="380"
                      onError={(e) => {
                        if (ev.fallbackImage && e.target.src !== ev.fallbackImage) {
                          e.target.src = ev.fallbackImage;
                        }
                      }}
                    />
                    <span className="event-category-badge">{ev.category}</span>
                    <div className="event-date-overlay">
                      <Calendar size={15} />
                      <span>{ev.period}</span>
                    </div>
                  </div>

                  <div className="event-card-body">
                    <h3>{ev.title}</h3>

                    <div className="place-meta-item">
                      <MapPin size={15} />
                      <span>{ev.location}</span>
                    </div>

                    <div className="place-meta-item">
                      <Clock size={15} />
                      <span>{ev.time}</span>
                    </div>

                    <p className="event-summary">{ev.summary}</p>

                    <div className="event-highlights-list">
                      <strong>Atracciones y Programa Destacado:</strong>
                      <ul>
                        {ev.details.map((d, i) => (
                          <li key={i}>
                            <Check size={14} className="hl-check" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Botonera de Acciones: Cómo Llegar y Ver Mapa */}
                    <div className="place-actions-row">
                      <a
                        href={ev.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-map-action"
                        title={\`Cómo llegar al lugar de \${ev.title}\`}
                      >
                        <Navigation size={15} />
                        <span>CÓMO LLEGAR</span>
                        <ExternalLink size={13} style={{ marginLeft: '2px', opacity: 0.8 }} />
                      </a>

                      <button
                        type="button"
                        className={\`btn-map-toggle \${isMapOpen ? 'active' : ''}\`}
                        onClick={() => toggleMap(ev.id)}
                        aria-expanded={isMapOpen}
                      >
                        <Map size={15} />
                        <span>{isMapOpen ? 'Ocultar Mapa' : 'Ver Ubicación en Mapa'}</span>
                        {isMapOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      </button>
                    </div>

                    {/* Mapa Interactivo Desplegable */}
                    {isMapOpen && (
                      <div className="place-map-wrapper">
                        <iframe
                          src={ev.mapEmbedUrl}
                          className="place-map-iframe"
                          title={\`Ubicación de \${ev.title}\`}
                          allowFullScreen=""
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                        <div style={{ padding: '0.6rem 0.9rem', background: '#ffffff', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem', color: '#666' }}>
                          <span>Ubicación verificada del evento · Luque</span>
                          <a
                            href={ev.googleMapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: 'var(--primary-blue)', fontWeight: 600, textDecoration: 'underline' }}
                          >
                            Abrir en Google Maps ↗
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Invitación a Artistas y Feriantes */}
          <div className="artists-call-card">
            <div className="artists-call-icon">
              <Music size={32} />
            </div>
            <div>
              <h3>¿Sos artista, luthier, orfebre o feriante gastronómico de Luque?</h3>
              <p>
                Inscribite en el registro municipal de artesanos y gestores culturales para participar de los festivales,
                escenarios oficiales y ferias comunitarias organizadas por la Dirección de Cultura y Eventos de la Municipalidad de Luque.
              </p>
              <div className="artists-call-action">
                <a href="#contacto" onClick={onBackToHome} className="btn btn-navy">
                  <span>Contactar con Dirección de Cultura</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
`,ii=`import { useState, useMemo, useEffect } from 'react';
import PageHero from './PageHero.jsx';
import {
  Search,
  FileText,
  Download,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  ChevronRight,
  ArrowLeft,
  X,
  Info,
  FolderOpen,
  Calendar,
  Coins,
  Eye,
} from 'lucide-react';
import { gestionesDirecciones } from '../data/gestionesData.js';

export default function GestionesPage({ selectedItemSlug = '', onBackToHome }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeDireccion, setActiveDireccion] = useState('Todas');
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [activeExpedicionCat, setActiveExpedicionCat] = useState(0);

  // Sincronizar ítem seleccionado cuando llega por URL (#gestiones-municipales/<slug>)
  useEffect(() => {
    if (!selectedItemSlug) {
      setSelectedEntry(null);
      return;
    }
    for (const dir of gestionesDirecciones) {
      const found = dir.items.find((item) => item.id === selectedItemSlug);
      if (found) {
        setSelectedEntry({ direccion: dir, item: found });
        setActiveExpedicionCat(0);
        return;
      }
    }
    setSelectedEntry(null);
  }, [selectedItemSlug]);

  // Cerrar visor/modal con tecla Escape
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && selectedEntry) {
        closeEntry();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedEntry]);

  const openEntry = (direccion, item) => {
    setSelectedEntry({ direccion, item });
    setActiveExpedicionCat(0);
    const targetHash = \`#gestiones-municipales/\${item.id}\`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
  };

  const closeEntry = () => {
    setSelectedEntry(null);
    if (window.location.hash !== '#gestiones-municipales') {
      window.location.hash = '#gestiones-municipales';
    }
  };

  const totalItems = useMemo(
    () => gestionesDirecciones.reduce((acc, dir) => acc + dir.items.length, 0),
    []
  );

  const filteredDirecciones = useMemo(() => {
    const clean = searchTerm.trim().toLowerCase();
    return gestionesDirecciones
      .filter((dir) => activeDireccion === 'Todas' || dir.id === activeDireccion)
      .map((dir) => {
        if (!clean) return dir;
        const dirMatches = dir.title.toLowerCase().includes(clean);
        const matchingItems = dir.items.filter((item) =>
          (item.title + ' ' + item.subtitle + ' ' + item.summary + ' ' + (item.badge || ''))
            .toLowerCase()
            .includes(clean)
        );
        return {
          ...dir,
          items: dirMatches && matchingItems.length === 0 ? dir.items : matchingItems,
        };
      })
      .filter((dir) => dir.items.length > 0);
  }, [searchTerm, activeDireccion]);

  return (
    <div className="subpage-view">
      <PageHero
        eyebrow="PORTAL DE ATENCIÓN CIUDADANA"
        title="Gestiones Municipales"
        subtitle="Accedé directamente a los requisitos, aranceles, calendarios y formularios PDF oficiales de cada dirección de la Municipalidad de Luque dentro de este portal."
        category="Gestiones"
        badge={\`\${gestionesDirecciones.length} Direcciones · \${totalItems} Trámites Oficiales\`}
        onBackToHome={onBackToHome}
      />

      <section className="section-pad">
        <div className="container">
          {/* Buscador y Filtros por Dirección */}
          <div className="barrios-search-filter-wrap" style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', width: '100%' }}>
              <div className="search-field" style={{ flex: '1 1 300px', maxWidth: '440px' }}>
                <Search size={18} className="search-field-icon" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Buscar trámite, registro, patente o plano..."
                  aria-label="Buscar gestión municipal"
                />
                {searchTerm && (
                  <button
                    className="clear-search-btn"
                    onClick={() => setSearchTerm('')}
                    aria-label="Limpiar búsqueda"
                  >
                    ×
                  </button>
                )}
              </div>

              <div className="category-filters" role="tablist" aria-label="Filtrar por dirección">
                <button
                  className={\`cat-pill \${activeDireccion === 'Todas' ? 'active' : ''}\`}
                  onClick={() => setActiveDireccion('Todas')}
                  role="tab"
                  aria-selected={activeDireccion === 'Todas'}
                >
                  <span>Todas</span>
                  <span className="cat-count">{totalItems}</span>
                </button>
                {gestionesDirecciones.map((dir) => {
                  const isActive = activeDireccion === dir.id;
                  return (
                    <button
                      key={dir.id}
                      className={\`cat-pill \${isActive ? 'active' : ''}\`}
                      onClick={() => setActiveDireccion(dir.id)}
                      role="tab"
                      aria-selected={isActive}
                    >
                      <span>{dir.shortTitle}</span>
                      <span className="cat-count">{dir.items.length}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Grilla de las 4 Direcciones (adaptación fiel de la estructura oficial en nuestra plantilla) */}
          {filteredDirecciones.length > 0 ? (
            <div className={\`gestiones-direcciones-grid \${filteredDirecciones.length === 1 ? 'single-dir' : ''}\`}>
              {filteredDirecciones.map((dir) => (
                <article className="gestion-dir-card" key={dir.id}>
                  <div
                    className="gestion-dir-accent"
                    style={{ backgroundColor: dir.accentColor }}
                  />

                  <div className="gestion-dir-logo-box">
                    <img
                      src={dir.logo}
                      alt={dir.title}
                      className="gestion-dir-logo-img"
                      loading="lazy"
                    />
                  </div>

                  <div className="gestion-dir-header">
                    <h3>{dir.title}</h3>
                    <span className="gestion-dir-count-pill">
                      {dir.items.length} {dir.items.length === 1 ? 'trámite disponible' : 'trámites disponibles'}
                    </span>
                  </div>

                  <ul className="gestion-dir-menu">
                    {dir.items.map((item) => {
                      const isPdf = Boolean(item.pdfUrl);
                      return (
                        <li key={item.id}>
                          <a
                            href={\`#gestiones-municipales/\${item.id}\`}
                            className="gestion-menu-link"
                            onClick={(e) => {
                              e.preventDefault();
                              openEntry(dir, item);
                            }}
                          >
                            <span className="gestion-menu-link-main">
                              {isPdf ? (
                                <FileText size={15} className="gestion-menu-icon pdf" />
                              ) : (
                                <ChevronRight size={15} className="gestion-menu-icon" />
                              )}
                              <span>{item.title}</span>
                            </span>
                            {isPdf && <span className="gestion-pdf-tag">PDF</span>}
                          </a>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="gestion-dir-footer">
                    <div>
                      <Clock size={13} />
                      <span>{dir.schedule}</span>
                    </div>
                    <div>
                      <Phone size={13} />
                      <span>{dir.phone}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="no-results-box" style={{ padding: '3rem 1.5rem', textAlign: 'center', background: '#ffffff', borderRadius: '12px', border: '1px dashed #cbd5e1' }}>
              <FolderOpen size={36} style={{ color: '#94a3b8', margin: '0 auto 0.75rem' }} />
              <h3 style={{ color: '#0b2265', marginBottom: '0.5rem' }}>No se encontraron trámites</h3>
              <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
                No hay coincidencias para <strong>"{searchTerm}"</strong> en la dirección seleccionada.
              </p>
              <button
                className="btn btn-navy"
                onClick={() => {
                  setSearchTerm('');
                  setActiveDireccion('Todas');
                }}
              >
                Ver todas las direcciones
              </button>
            </div>
          )}

          {/* Bloque Informativo Sede Central */}
          <div className="vecinos-participation-card" style={{ marginTop: '2.5rem' }}>
            <div className="vecinos-card-icon">
              <MapPin size={30} />
            </div>
            <div className="vecinos-card-text">
              <h3>Sede Central y Mesa de Entrada Municipal</h3>
              <p>
                Todos los trámites presenciales y presentaciones de expedientes se realizan en la Sede Central:
                <strong> Avda. Guillermo Leoz esq. Pasaje Santa Catalina, Luque</strong> · Horario: Lunes a viernes de 07:00 a 13:00 hs y sábados de 07:00 a 11:00 hs · Central Telefónica: +59521 642-215.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MODAL / DETALLE COMPLETO DEL ÍTEM SELECCIONADO (100% LOCAL DENTRO DEL REPOSITORIO) */}
      {selectedEntry && (
        <div
          className="resolucion-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gestion-detail-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeEntry();
          }}
        >
          <div className="resolucion-modal-container gestion-detail-modal">
            {/* Header */}
            <div className="resolucion-modal-header">
              <div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                  <span style={{ background: '#f5a623', color: '#0b2265', fontWeight: '800', fontSize: '0.74rem', padding: '3px 9px', borderRadius: '4px', textTransform: 'uppercase' }}>
                    {selectedEntry.direccion.title}
                  </span>
                  {selectedEntry.item.badge && (
                    <span style={{ background: 'rgba(255,255,255,0.18)', color: '#ffffff', fontSize: '0.74rem', padding: '3px 9px', borderRadius: '4px', fontWeight: '600' }}>
                      {selectedEntry.item.badge}
                    </span>
                  )}
                </div>
                <h3 id="gestion-detail-title">{selectedEntry.item.title}</h3>
              </div>
              <button
                className="resolucion-modal-close"
                onClick={closeEntry}
                aria-label="Cerrar detalle del trámite"
              >
                <X size={20} />
              </button>
            </div>

            {/* Body */}
            <div className="resolucion-modal-body">
              <p style={{ fontSize: '0.96rem', color: '#334155', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                {selectedEntry.item.summary}
              </p>

              {/* Metadatos de atención */}
              <div className="resolucion-meta-grid" style={{ marginBottom: '1.4rem' }}>
                <div className="resolucion-meta-item">
                  <strong>Dependencia</strong>
                  <span>{selectedEntry.direccion.title}</span>
                </div>
                <div className="resolucion-meta-item">
                  <strong>Lugar de Atención</strong>
                  <span>{selectedEntry.direccion.address}</span>
                </div>
                <div className="resolucion-meta-item">
                  <strong>Horario</strong>
                  <span>{selectedEntry.direccion.schedule}</span>
                </div>
                <div className="resolucion-meta-item">
                  <strong>Teléfono / Interno</strong>
                  <span>{selectedEntry.direccion.phone}</span>
                </div>
              </div>

              {/* Calendario de Vencimientos (Habilitaciones) */}
              {selectedEntry.item.scheduleRows && (
                <div className="gestion-detail-section">
                  <h4>
                    <Calendar size={16} />
                    <span>{selectedEntry.item.scheduleTableTitle || 'Calendario Oficial'}</span>
                  </h4>
                  <div className="gestion-cost-table-wrap">
                    <table className="gestion-cost-table">
                      <thead>
                        <tr>
                          <th>Terminación de Chapa</th>
                          <th>Mes de Vencimiento</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedEntry.item.scheduleRows.map((row) => (
                          <tr key={row.label}>
                            <td>{row.label}</td>
                            <td><strong>{row.value}</strong></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Categorías con Tabs (para Expedición de Registros) */}
              {selectedEntry.item.categories && (
                <div className="gestion-detail-section">
                  <h4>
                    <CheckCircle2 size={16} />
                    <span>Requisitos por Categoría de Licencia</span>
                  </h4>
                  <div className="gestion-cat-tabs" role="tablist">
                    {selectedEntry.item.categories.map((cat, idx) => (
                      <button
                        key={cat.name}
                        type="button"
                        role="tab"
                        aria-selected={activeExpedicionCat === idx}
                        className={\`gestion-cat-tab-btn \${activeExpedicionCat === idx ? 'active' : ''}\`}
                        onClick={() => setActiveExpedicionCat(idx)}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                  <ul className="requirements-list" style={{ marginTop: '0.9rem' }}>
                    {selectedEntry.item.categories[activeExpedicionCat].items.map((req, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={16} className="req-icon" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Requisitos Generales */}
              {selectedEntry.item.requirements && selectedEntry.item.requirements.length > 0 && (
                <div className="gestion-detail-section">
                  <h4>
                    <CheckCircle2 size={16} />
                    <span>Requisitos y Documentación</span>
                  </h4>
                  <ul className="requirements-list">
                    {selectedEntry.item.requirements.map((req, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={16} className="req-icon" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tabla de Costos / Aranceles */}
              {selectedEntry.item.costs && (
                <div className="gestion-detail-section">
                  <h4>
                    <Coins size={16} />
                    <span>{selectedEntry.item.costsTitle || 'Costos del Trámite'}</span>
                  </h4>
                  <div className="gestion-cost-table-wrap">
                    <table className="gestion-cost-table">
                      <thead>
                        <tr>
                          <th>Categoría / Concepto</th>
                          <th>Arancel Oficial</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedEntry.item.costs.map((cost) => (
                          <tr key={cost.label}>
                            <td>{cost.label}</td>
                            <td><strong>{cost.amount}</strong></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Notas / Observaciones */}
              {selectedEntry.item.notes && selectedEntry.item.notes.length > 0 && (
                <div className="gestion-notes-box">
                  <Info size={18} style={{ flexShrink: 0, marginTop: '2px', color: '#0b2265' }} />
                  <div>
                    {selectedEntry.item.notes.map((note, idx) => (
                      <p key={idx}>{note}</p>
                    ))}
                  </div>
                </div>
              )}

              {/* Visor de PDF Local (para Obras Particulares / Ordenanza 06/2024) */}
              {selectedEntry.item.pdfUrl && (
                <div className="gestion-detail-section">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <h4 style={{ marginBottom: 0 }}>
                      <FileText size={16} />
                      <span>{selectedEntry.item.pdfLabel || 'Documento PDF Oficial'}</span>
                    </h4>
                    <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                      <a
                        href={selectedEntry.item.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-source-doc"
                      >
                        <Eye size={14} />
                        <span>Abrir PDF en pestaña</span>
                      </a>
                      <a
                        href={selectedEntry.item.pdfUrl}
                        download
                        className="btn-download-doc"
                      >
                        <Download size={14} />
                        <span>Descargar PDF</span>
                      </a>
                    </div>
                  </div>
                  <div className="gestion-pdf-viewer-frame">
                    <iframe
                      src={selectedEntry.item.pdfUrl}
                      title={selectedEntry.item.title}
                      style={{ width: '100%', height: '460px', border: 0, display: 'block' }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="modal-footer" style={{ padding: '1rem 1.5rem', background: '#f8fafc', borderTop: '1px solid #e2e8f0', marginTop: 0 }}>
              <button type="button" className="btn btn-outline-dark" onClick={closeEntry}>
                <ArrowLeft size={15} />
                <span>Volver a Gestiones</span>
              </button>
              {selectedEntry.item.pdfUrl && (
                <a href={selectedEntry.item.pdfUrl} download className="btn btn-navy">
                  <Download size={15} />
                  <span>Descargar Documento PDF</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
`,si=`import { useState, useEffect, useMemo } from 'react';
import PageHero from './PageHero.jsx';
import {
  UserCheck,
  Users,
  Building,
  Mail,
  Phone,
  Search,
  ExternalLink,
  Flag,
  Calendar,
  MapPin,
  Award,
  ShieldCheck,
  Briefcase,
  ChevronRight,
} from 'lucide-react';
import { mayorInfo } from '../data/content.js';

export default function GobiernoPage({ defaultTab = 'intendente', onBackToHome }) {
  const [activeTab, setActiveTab] = useState(defaultTab);

  useEffect(() => {
    setActiveTab(defaultTab);
  }, [defaultTab]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === 'intendente') window.location.hash = '#intendente';
    if (tab === 'junta') window.location.hash = '#junta-municipal';
    if (tab === 'directores') window.location.hash = '#directores';
  };

  // Estados para Concejales
  const [concejalFilter, setConcejalFilter] = useState('Todos');
  const [concejalSearch, setConcejalSearch] = useState('');

  // Estados para Directores
  const [directorFilter, setDirectorFilter] = useState('Todos');
  const [directorSearch, setDirectorSearch] = useState('');

  // Nómina oficial de los 26 Directores y Encargados de Área de la Municipalidad de Luque
  const directores = [
    {
      id: 'tania-bavera',
      name: 'Dra. Tania Bavera',
      cargo: 'Directora de Gabinete',
      area: 'Gabinete y Finanzas',
      image: '/directores/tania-bavera.png',
      functions:
        'Coordinación ejecutiva del gabinete del Intendente Municipal, planificación estratégica y articulación de políticas públicas entre todas las dependencias.',
    },
    {
      id: 'nelly-gonzalez',
      name: 'Abg. Nelly González',
      cargo: 'Unidad de Transparencia y Anticorrupción',
      area: 'Gabinete y Finanzas',
      image: '/directores/nelly-gonzalez.jpeg',
      functions:
        'Garantía del derecho ciudadano de acceso a la información pública (Ley 5282/14), rendición de cuentas, prevención de conflictos de interés e integridad.',
    },
    {
      id: 'manuel-gonzalez',
      name: 'Abg. Manuel González',
      cargo: 'Dirección de Secretaría General',
      area: 'Gabinete y Finanzas',
      image: '/directores/manuel-gonzalez.jpg',
      functions:
        'Refrendo de resoluciones y decretos del ejecutivo comunal, gestión de expedientes administrativos y custodia del archivo general institucional.',
    },
    {
      id: 'german-espinola',
      name: 'C.P. Germán Espínola',
      cargo: 'Director de Auditoría Interna',
      area: 'Gabinete y Finanzas',
      image: '/directores/german-espinola.jpg',
      functions:
        'Fiscalización y evaluación técnica de los procesos contables, administrativos y cumplimiento del Modelo Estándar de Control Interno (MECIP).',
    },
    {
      id: 'raul-salinas',
      name: 'Abg. Raúl Salinas',
      cargo: 'Director de Asuntos Jurídicos',
      area: 'Gabinete y Finanzas',
      image: '/directores/raul-salinas.jpg',
      functions:
        'Asesoramiento legal al Intendente, defensa patrimonial de los bienes de la comuna luqueña, dictámenes jurídicos y patrocinio en causas institucionales.',
    },
    {
      id: 'armando-maldonado',
      name: 'Dr. Armando Maldonado',
      cargo: 'Director Unidad Operativa de Contrataciones (UOC)',
      area: 'Gabinete y Finanzas',
      image: '/directores/armando-maldonado.jpg',
      functions:
        'Licitaciones públicas, contrataciones directas y concursos de ofertas bajo normativas de la Dirección Nacional de Contrataciones Públicas (DNCP).',
    },
    {
      id: 'joel-coronel',
      name: 'Joel Francisco Coronel Martínez',
      cargo: 'Director de Administración y Finanzas',
      area: 'Gabinete y Finanzas',
      image: '/directores/joel-coronel.jpg',
      functions:
        'Gestión presupuestaria, tesorería comunal, recaudación tributaria, contabilidad fiscal y cumplimiento de pagos a proveedores y obras.',
    },
    {
      id: 'adrian-gonzalez',
      name: 'Arq. Adrián González',
      cargo: 'Director de Obras Públicas Municipales',
      area: 'Obras y Urbanismo',
      image: '/directores/adrian-gonzalez.jpg',
      functions:
        'Ejecución del plan integral de pavimentación asfáltica, empedrados, puentes, canalizaciones pluviales y mejoras viales en los 28 barrios.',
    },
    {
      id: 'viviana-torres',
      name: 'Arq. Viviana Torres',
      cargo: 'Directora de Obras Particulares Municipales',
      area: 'Obras y Urbanismo',
      image: '/directores/viviana-torres.jpg',
      functions:
        'Aprobación de planos arquitectónicos, fiscalización de construcciones civiles y loteamientos conforme al Plan de Ordenamiento Territorial.',
    },
    {
      id: 'francisco-ojeda',
      name: 'Sr. Francisco Ojeda',
      cargo: 'Director de Servicios Generales',
      area: 'Obras y Urbanismo',
      image: '/directores/francisco-ojeda.jpg',
      functions:
        'Mantenimiento continuo de edificios comunales, logística pesada, soporte en operativos comunitarios y provisión de servicios auxiliares.',
    },
    {
      id: 'elena-nunez',
      name: 'Lic. Elena Nuñez',
      cargo: 'Directora de Gestión Ambiental',
      area: 'Ambiente y Salud',
      image: '/directores/elena-nunez.jpg',
      functions:
        'Preservación de cauces hídricos, control de efluentes, arborización con especies nativas, fiscalización ambiental y educación ecológica barrial.',
    },
    {
      id: 'luis-ruiz',
      name: 'Lic. Luis Ruiz',
      cargo: 'Director de Higiene y Salubridad',
      area: 'Ambiente y Salud',
      image: '/directores/luis-ruiz.jpg',
      functions:
        'Inspección bromatológica diaria de carnes y alimentos en mercados, control higiénico comercial y campañas permanentes de vacunación y zoonosis.',
    },
    {
      id: 'pedro-gonzalez',
      name: 'Abg. Pedro González',
      cargo: 'Director de Aseo Urbano',
      area: 'Ambiente y Salud',
      image: '/directores/pedro-gonzalez.jpeg',
      functions:
        'Recolección sistemática de residuos sólidos domiciliarios, barrido continuo de calles y avenidas, y erradicación de vertederos clandestinos.',
    },
    {
      id: 'jose-franco',
      name: 'Dr. José Franco',
      cargo: 'Director de la Clínica Municipal',
      area: 'Ambiente y Salud',
      image: '/directores/jose-franco.jpeg',
      functions:
        'Atención médica comunitaria gratuita, consultas pediátricas, ginecológicas, odontología y entrega asistida de medicamentos esenciales.',
    },
    {
      id: 'christian-gill',
      name: 'Sr. Christian David Gill Chaparro',
      cargo: 'Director de Tránsito',
      area: 'Tránsito y Seguridad',
      image: '/directores/christian-gill.jpg',
      functions:
        'Planificación vial, semaforización inteligente, señalización vial y emisión moderna de licencias de conducir y habilitaciones de rodados.',
    },
    {
      id: 'griselda-ibarrola',
      name: 'Abg. Griselda Ibarrola',
      cargo: 'Directora de Policía Municipal de Tránsito (PMT)',
      area: 'Tránsito y Seguridad',
      image: '/directores/griselda-ibarrola.jpeg',
      functions:
        'Control y ordenamiento del tráfico automotor, patrullajes preventivos en zonas escolares y auxilio permanente en arterias de alto tránsito.',
    },
    {
      id: 'bruno-romero',
      name: 'Cnel. Bruno Romero',
      cargo: 'Director de Seguridad',
      area: 'Tránsito y Seguridad',
      image: '/directores/bruno-romero.jpg',
      functions:
        'Resguardo de dependencias comunales y espacios públicos, coordinación preventiva con la Policía Nacional y centros de monitoreo ciudadano.',
    },
    {
      id: 'daysi-rolon',
      name: 'Lic. Daysi Rolón',
      cargo: 'Directora de Territorio Social',
      area: 'Desarrollo Social',
      image: '/directores/daysi-rolon.jpg',
      functions:
        'Regularización jurídica y dominial de asentamientos, mediación comunitaria y canalización de obras básicas en zonas de urbanización social.',
    },
    {
      id: 'angelica-gimenez',
      name: 'Abg. María Angélica Giménez',
      cargo: 'Directora de Protección de Derecho de la Mujer',
      area: 'Desarrollo Social',
      image: '/directores/angelica-gimenez.jpg',
      functions:
        'Contención integral psicológica y jurídica a mujeres, talleres de empoderamiento laboral y prevención activa de la violencia intrafamiliar.',
    },
    {
      id: 'fernando-sosa',
      name: 'Sr. Fernando Sosa González',
      cargo: 'Director de Promoción y Desarrollo Social',
      area: 'Desarrollo Social',
      image: '/directores/fernando-sosa.jpg',
      functions:
        'Apoyo nutricional a comedores comunitarios barriales, atención inmediata ante emergencias climáticas y programas de inclusión ciudadana.',
    },
    {
      id: 'nadia-vazquez',
      name: 'Lic. Nadia Vázquez',
      cargo: 'Directora de CODENI',
      area: 'Desarrollo Social',
      image: '/directores/nadia-vazquez.jpg',
      functions:
        'Defensa y garantía de los derechos de niños, niñas y adolescentes luqueños conforme a las directrices del Código de la Niñez y la Adolescencia.',
    },
    {
      id: 'belen-villamayor',
      name: 'Lic. Belén Villamayor',
      cargo: 'Directora de Educación y Cultura',
      area: 'Cultura, Deportes y TI',
      image: '/directores/belen-villamayor.jpeg',
      functions:
        'Gestión de la Escuela Municipal de Danza y Arpa, promoción de la filigrana y artesanías, bibliotecas municipales y agenda cultural patriótica.',
    },
    {
      id: 'francisco-guerrero',
      name: 'Francisco Guerrero',
      cargo: 'Director de Deportes',
      area: 'Cultura, Deportes y TI',
      image: '/directores/francisco-guerrero.jpg',
      functions:
        'Coordinación de torneos barriales, escuelas formativas gratuitas de fútbol y atletismo, y acondicionamiento de plazas deportivas y ciclovía.',
    },
    {
      id: 'jessica-gomez',
      name: 'Lic. Jessica Gómez',
      cargo: 'Directora de Gestión y Desarrollo de Personas',
      area: 'Cultura, Deportes y TI',
      image: '/directores/jessica-gomez.jpeg',
      functions:
        'Capacitación y desarrollo profesional del funcionariado comunal, concursos de méritos, bienestar institucional y profesionalización del servicio público.',
    },
    {
      id: 'tomas-servin',
      name: 'Sr. Tomas Servín',
      cargo: 'Director de Gestión y Desarrollo de Mercado',
      area: 'Cultura, Deportes y TI',
      image: '/directores/tomas-servin.jpg',
      functions:
        'Administración y modernización del Mercado Municipal N° 1 y N° 2, ordenamiento de permisionarios y apoyo logístico a ferias agropecuarias.',
    },
    {
      id: 'javier-jacquet',
      name: 'Javier Jacquet',
      cargo: 'Director de Informática',
      area: 'Cultura, Deportes y TI',
      image: '/directores/javier-jacquet.jpg',
      functions:
        'Modernización tecnológica municipal, mantenimiento de la infraestructura de redes y servidores, trámites digitales y portal institucional.',
    },
  ];

  // Nómina oficial de Concejales Municipales de Luque (12 Concejales)
  const concejales = [
    {
      id: 'juan-angel-marecos',
      name: 'Juan Ángel Marecos',
      cargo: 'Presidente',
      isMesaDirectiva: true,
      partido: 'Partido Colorado (ANR)',
      partidoCorto: 'ANR',
      partidoColor: '#dd3333',
      partidoWiki: 'https://es.wikipedia.org/wiki/Partido_Colorado_(Paraguay)',
      image: '/concejales/ABG. JUAN ÁNGEL MARECOS - COLORADO.jpg',
      facebook: 'https://www.facebook.com/',
      instagram: 'https://www.instagram.com/',
      twitter: 'https://twitter.com/',
    },
    {
      id: 'javier-ortiz',
      name: 'Javier "CHITO" Ortiz',
      cargo: 'Vice Presidente',
      isMesaDirectiva: true,
      partido: 'Partido Colorado (ANR)',
      partidoCorto: 'ANR',
      partidoColor: '#dd3333',
      partidoWiki: 'https://es.wikipedia.org/wiki/Partido_Colorado_(Paraguay)',
      image: '/concejales/JAVIER “CHITO” ORTIZ - COLORADO.jpg',
      facebook: 'https://www.facebook.com/',
      instagram: 'https://www.instagram.com/',
      twitter: 'https://twitter.com/',
    },
    {
      id: 'hans-kemper',
      name: 'Abg. Hans Kemper',
      cargo: 'Concejal Municipal',
      isMesaDirectiva: false,
      partido: 'Partido Colorado (ANR)',
      partidoCorto: 'ANR',
      partidoColor: '#dd3333',
      partidoWiki: 'https://es.wikipedia.org/wiki/Partido_Colorado_(Paraguay)',
      image: '/concejales/ABG. HANS KEMPER - COLORADO.jpg',
      facebook: 'https://www.facebook.com/',
      instagram: 'https://www.instagram.com/',
      twitter: 'https://twitter.com/',
    },
    {
      id: 'enrique-quintana',
      name: 'Enrique Quintana',
      cargo: 'Concejal Municipal',
      isMesaDirectiva: false,
      partido: 'Partido Colorado (ANR)',
      partidoCorto: 'ANR',
      partidoColor: '#dd3333',
      partidoWiki: 'https://es.wikipedia.org/wiki/Partido_Colorado_(Paraguay)',
      image: '/concejales/ABG. ENRIQUE QUINTANA - CONCEJAL.jpg',
      facebook: 'https://www.facebook.com/',
      instagram: 'https://www.instagram.com/',
      twitter: 'https://twitter.com/',
    },
    {
      id: 'francisca-franco',
      name: 'Francisca Franco',
      cargo: 'Concejal Municipal',
      isMesaDirectiva: false,
      partido: 'Partido Liberal Radical Auténtico (PLRA)',
      partidoCorto: 'PLRA',
      partidoColor: '#1d56c1',
      partidoWiki: 'https://es.wikipedia.org/wiki/Partido_Liberal_Radical_Aut%C3%A9ntico',
      image: '/concejales/MAG. FRANCISCA FRANCO - LIBERAL.jpg',
      facebook: 'https://www.facebook.com/',
      instagram: 'https://www.instagram.com/',
      twitter: 'https://twitter.com/',
    },
    {
      id: 'josue-luraghi',
      name: 'Josué Luraghi',
      cargo: 'Concejal Municipal',
      isMesaDirectiva: false,
      partido: 'Partido Colorado (ANR)',
      partidoCorto: 'ANR',
      partidoColor: '#dd3333',
      partidoWiki: 'https://es.wikipedia.org/wiki/Partido_Colorado_(Paraguay)',
      image: '/concejales/JOSUÉ LURAGHI - COLORADO.jpg',
      facebook: 'https://www.facebook.com/',
      instagram: 'https://www.instagram.com/',
      twitter: 'https://twitter.com/',
    },
    {
      id: 'elena-nuñez',
      name: 'Lic. Elena Núñez',
      cargo: 'Concejal Municipal',
      isMesaDirectiva: false,
      partido: 'Partido Colorado (ANR)',
      partidoCorto: 'ANR',
      partidoColor: '#DD3333',
      partidoWiki: 'https://es.wikipedia.org/wiki/Partido_Colorado_(Paraguay)',
      image: '/concejales/LIC. ELENA NÚÑEZ - COLORADA.jpg',
      facebook: 'https://www.facebook.com/',
      instagram: 'https://www.instagram.com/',
      twitter: 'https://twitter.com/',
    },
    {
      id: 'daysi-rolon',
      name: 'Mag. Daysi Rolón',
      cargo: 'Concejal Municipal',
      isMesaDirectiva: false,
      partido: 'Partido Liberal Radical Auténtico (PLRA)',
      partidoCorto: 'PLRA',
      partidoColor: '#1d56c1',
      partidoWiki: 'https://es.wikipedia.org/wiki/Partido_Liberal_Radical_Aut%C3%A9ntico',
      image: '/concejales/MAG. DAYSI ROLÓN - LIBERAL.jpg',
      facebook: 'https://www.facebook.com/',
      instagram: 'https://www.instagram.com/',
      twitter: 'https://twitter.com/',
    },
    {
      id: 'rodrigo-rodriguez',
      name: 'Rodrigo Rodríguez "GUACAMAYO"',
      cargo: 'Concejal Municipal',
      isMesaDirectiva: false,
      partido: 'Partido Liberal Radical Auténtico (PLRA)',
      partidoCorto: 'PLRA',
      partidoColor: '#1d56c1',
      partidoWiki: 'https://es.wikipedia.org/wiki/Partido_Liberal_Radical_Aut%C3%A9ntico',
      image: '/concejales/RODRIGO RODRÍGUEZ “GUACAMAYO” - LIBERAL.jpg',
      facebook: 'https://www.facebook.com/',
      instagram: 'https://www.instagram.com/',
      twitter: 'https://twitter.com/',
    },
    {
      id: 'arnaldo-baeza',
      name: 'Abg. Arnaldo Baeza',
      cargo: 'Concejal Municipal',
      isMesaDirectiva: false,
      partido: 'Partido Colorado (ANR)',
      partidoCorto: 'ANR',
      partidoColor: '#dd3333',
      partidoWiki: 'https://es.wikipedia.org/wiki/Partido_Colorado_(Paraguay)',
      image: '/concejales/ABG. ARNALDO BAEZA - COLORADO.jpg',
      facebook: 'https://www.facebook.com/',
      instagram: 'https://www.instagram.com/',
      twitter: 'https://twitter.com/',
    },
    {
      id: 'raul-grunce',
      name: 'Raúl Grunce',
      cargo: 'Concejal Municipal',
      isMesaDirectiva: false,
      partido: 'Partido Colorado (ANR)',
      partidoCorto: 'ANR',
      partidoColor: '#dd3333',
      partidoWiki: 'https://es.wikipedia.org/wiki/Partido_Colorado_(Paraguay)',
      image: '/concejales/RAÚL GRUNCE - COLORADO.jpg',
      facebook: 'https://www.facebook.com/',
      instagram: 'https://www.instagram.com/',
      twitter: 'https://twitter.com/',
    },
    {
      id: 'santiago-florentin',
      name: 'Santiago Florentín',
      cargo: 'Concejal Municipal',
      isMesaDirectiva: false,
      partido: 'Partido Colorado (ANR)',
      partidoCorto: 'PLRA',
      partidoColor: '#1d56c1',
      partidoWiki: 'https://es.wikipedia.org/wiki/Partido_Liberal_Radical_Aut%C3%A9ntico',
      image: '/concejales/SANTIAGO FLORENTÍN - LIBERAL.jpg',
      facebook: 'https://www.facebook.com/',
      instagram: 'https://www.instagram.com/',
      twitter: 'https://twitter.com/',
    },
  ];

  // Filtrado de Concejales
  const filteredConcejales = useMemo(() => {
    return concejales.filter((c) => {
      let matchesFilter = true;
      if (concejalFilter === 'Mesa Directiva') {
        matchesFilter = c.isMesaDirectiva;
      } else if (concejalFilter === 'ANR') {
        matchesFilter = c.partidoCorto === 'ANR';
      } else if (concejalFilter === 'PLRA') {
        matchesFilter = c.partidoCorto === 'PLRA';
      }

      if (!matchesFilter) return false;

      if (!concejalSearch.trim()) return true;
      const term = concejalSearch.toLowerCase();
      return (c.name + ' ' + c.cargo + ' ' + c.partido).toLowerCase().includes(term);
    });
  }, [concejales, concejalFilter, concejalSearch]);

  // Filtrado de Directores
  const directorCategories = [
    'Todos',
    'Gabinete y Finanzas',
    'Obras y Urbanismo',
    'Ambiente y Salud',
    'Tránsito y Seguridad',
    'Desarrollo Social',
    'Cultura, Deportes y TI',
  ];

  const filteredDirectores = useMemo(() => {
    return directores.filter((d) => {
      const matchesCategory = directorFilter === 'Todos' || d.area === directorFilter;
      if (!matchesCategory) return false;

      if (!directorSearch.trim()) return true;
      const term = directorSearch.toLowerCase();
      return (d.name + ' ' + d.cargo + ' ' + d.area + ' ' + d.functions).toLowerCase().includes(term);
    });
  }, [directores, directorFilter, directorSearch]);

  return (
    <div className="subpage-view">
      <PageHero
        eyebrow="PODER EJECUTIVO Y LEGISLATIVO LOCAL"
        title="Gobierno Municipal de Luque"
        subtitle="Conocé las autoridades constitucionales de la Intendencia, el cuerpo legislativo de la Junta Municipal y el gabinete de Directores."
        category="Gobierno"
        badge="Administración Pública"
        onBackToHome={onBackToHome}
      />

      <section className="section-pad">
        <div className="container">
          {/* Navegación por pestañas de Gobierno */}
          <div className="gobierno-tabs-bar" role="tablist">
            <button
              className={\`gobierno-tab-btn \${activeTab === 'intendente' ? 'active' : ''}\`}
              onClick={() => handleTabChange('intendente')}
              role="tab"
              aria-selected={activeTab === 'intendente'}
            >
              <UserCheck size={18} />
              <span>Intendente Municipal</span>
            </button>
            <button
              className={\`gobierno-tab-btn \${activeTab === 'junta' ? 'active' : ''}\`}
              onClick={() => handleTabChange('junta')}
              role="tab"
              aria-selected={activeTab === 'junta'}
            >
              <Users size={18} />
              <span>Junta Municipal</span>
            </button>
            <button
              className={\`gobierno-tab-btn \${activeTab === 'directores' ? 'active' : ''}\`}
              onClick={() => handleTabChange('directores')}
              role="tab"
              aria-selected={activeTab === 'directores'}
            >
              <Building size={18} />
              <span>Gabinete de Directores ({directores.length})</span>
            </button>
          </div>

          {/* TAB 1: INTENDENTE MUNICIPAL */}
          {activeTab === 'intendente' && (
            <div className="tab-content-panel">
              <div className="mayor-profile-card">
                <div className="mayor-profile-photo-col">
                  <img src={mayorInfo.image} alt={mayorInfo.name} className="mayor-full-photo" />
                  <div className="mayor-flag-ribbon">
                    <img src="/escudo-luque.png" alt="Escudo de Luque" width="36" height="36" />
                    <span>EJECUTIVO MUNICIPAL</span>
                  </div>
                </div>

                <div className="mayor-profile-info-col">
                  <span className="eyebrow-accent">GOBIERNO LOCAL DE LA CIUDAD DE LUQUE</span>
                  <h2>{mayorInfo.name}</h2>
                  <span className="mayor-title-badge">{mayorInfo.title}</span>

                  <blockquote className="mayor-quote-box">{mayorInfo.quote}</blockquote>

                  <div className="mayor-bio-text">
                    <p>
                      La Intendencia Municipal de Luque encabeza el gobierno ejecutivo comunal con la misión de transformar
                      nuestra ciudad en un modelo de infraestructura, sustentabilidad, cercanía ciudadana y transparencia fiscal.
                    </p>
                    <p>
                      Con un enfoque integral que articula obras viales en las 28 compañías, modernización de servicios digitales,
                      salud preventiva y el fortalecimiento incondicional de nuestras tradiciones culturales y deportivas.
                    </p>
                  </div>

                  <div className="mayor-contact-row">
                    <div className="mayor-contact-item">
                      <Mail size={16} />
                      <span>intendencia@luque.gov.py</span>
                    </div>
                    <div className="mayor-contact-item">
                      <Phone size={16} />
                      <span>(021) 642 215 / (021) 642 217</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: JUNTA MUNICIPAL (CONCEJALES MUNICIPALES) */}
          {activeTab === 'junta' && (
            <div className="tab-content-panel">
              <div className="junta-intro-box">
                <span className="eyebrow-accent">ÓRGANO LEGISLATIVO COMUNAL</span>
                <h2>Concejales Municipales de Luque</h2>
                <p>
                  La Junta Municipal es el cuerpo legislativo de la ciudad de Luque, compuesto por 12 concejales electos democráticamente.
                  Cumple la función normativa a través de la sanción de Ordenanzas y Resoluciones, así como el control, fiscalización y
                  aprobación del Presupuesto Municipal para el bienestar de toda la ciudadanía luqueña.
                </p>
                <div className="junta-info-chips">
                  <span>
                    <Calendar size={15} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '4px' }} />
                    Sesiones Ordinarias: Todos los Martes 08:30 hs
                  </span>
                  <span>
                    <MapPin size={15} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '4px' }} />
                    Sala de Sesiones: Palacio Municipal de Luque (Avda. Guillermo Leoz)
                  </span>
                </div>
              </div>

              {/* Filtros por Bloque Político y Buscador */}
              <div className="barrios-search-filter-wrap" style={{ marginBottom: '1.8rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', width: '100%' }}>
                  <div className="search-field" style={{ flex: '1 1 300px', maxWidth: '420px' }}>
                    <Search size={18} className="search-field-icon" />
                    <input
                      type="text"
                      value={concejalSearch}
                      onChange={(e) => setConcejalSearch(e.target.value)}
                      placeholder="Buscar concejal por nombre o cargo..."
                      aria-label="Buscar concejal"
                    />
                    {concejalSearch && (
                      <button className="clear-search-btn" onClick={() => setConcejalSearch('')} aria-label="Limpiar búsqueda">
                        ×
                      </button>
                    )}
                  </div>

                  <div className="category-filters" role="tablist">
                    {[
                      { label: 'Todos', count: concejales.length },
                      { label: 'Mesa Directiva', count: concejales.filter((c) => c.isMesaDirectiva).length },
                      { label: 'ANR', count: concejales.filter((c) => c.partidoCorto === 'ANR').length },
                      { label: 'PLRA', count: concejales.filter((c) => c.partidoCorto === 'PLRA').length },
                    ].map((f) => {
                      const isActive = concejalFilter === f.label;
                      return (
                        <button
                          key={f.label}
                          className={\`cat-pill \${isActive ? 'active' : ''}\`}
                          onClick={() => setConcejalFilter(f.label)}
                          role="tab"
                          aria-selected={isActive}
                        >
                          <span>{f.label}</span>
                          <span className="cat-count">{f.count}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Grilla Oficial de Concejales */}
              <div className="concejales-grid">
                {filteredConcejales.map((c) => {
                  const isPresidente = c.cargo === 'Presidente';
                  const isVice = c.cargo === 'Vice Presidente' || c.cargo === 'Vice Presidenta';

                  return (
                    <article className="concejal-card" key={c.id}>
                      <div className={\`concejal-card-top-accent \${c.partidoCorto === 'ANR' ? 'color-anr' : 'color-plra'}\`} />

                      {c.isMesaDirectiva && (
                        <span className="concejal-mesa-badge">
                          <Award size={12} style={{ display: 'inline', verticalAlign: '-1px', marginRight: '3px' }} />
                          Mesa Directiva
                        </span>
                      )}

                      <div className="concejal-card-body">
                        <div className="concejal-photo-wrap">
                          <img
                            src={c.image}
                            alt={c.name}
                            className="concejal-photo-img"
                            loading="lazy"
                            width="108"
                            height="108"
                            onError={(e) => {
                              e.target.style.display = 'none';
                              e.target.parentElement.classList.add('photo-fallback');
                            }}
                          />
                        </div>

                        <div className="concejal-info-block">
                          <h4>{c.name}</h4>
                          <span className={\`concejal-cargo-pill \${isPresidente ? 'is-presidente' : isVice ? 'is-vice' : ''}\`}>
                            {c.cargo}
                          </span>

                          <div className="concejal-partido-row">
                            <a
                              href={c.partidoWiki}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={\`concejal-partido-link \${c.partidoCorto === 'ANR' ? 'partido-anr' : 'partido-plra'}\`}
                              title={\`Ver información sobre \${c.partido}\`}
                            >
                              <Flag size={13} style={{ fill: c.partidoColor, stroke: c.partidoColor }} />
                              <span>{c.partidoCorto}</span>
                              <ExternalLink size={11} style={{ opacity: 0.6 }} />
                            </a>
                          </div>

                          <div className="concejal-socials-row">
                            <span style={{ fontSize: '0.72rem', color: '#888', marginRight: '4px', fontWeight: 600 }}>Redes:</span>
                            <a
                              href={c.facebook}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="concejal-social-btn facebook"
                              aria-label={\`Facebook de \${c.name}\`}
                              title="Facebook"
                            >
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                              </svg>
                            </a>
                            <a
                              href={c.instagram}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="concejal-social-btn instagram"
                              aria-label={\`Instagram de \${c.name}\`}
                              title="Instagram"
                            >
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                              </svg>
                            </a>
                            <a
                              href={c.twitter}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="concejal-social-btn twitter"
                              aria-label={\`Twitter de \${c.name}\`}
                              title="Twitter / X"
                            >
                              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                              </svg>
                            </a>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: GABINETE DE DIRECTORES MUNICIPALES (26 DIRECTORES) */}
          {activeTab === 'directores' && (
            <div className="tab-content-panel">
              <div className="directores-intro-box">
                <span className="eyebrow-accent">ORGANIZACIÓN EJECUTIVA COMUNAL</span>
                <h2>Gabinete de Directores Municipales</h2>
                <p>
                  Estructura de direcciones operativas, técnicas y administrativas encabezada por los 26 directores y
                  jefes de área de la Municipalidad de Luque, comprometidos con la excelencia en los servicios urbanos,
                  la transparencia y la calidad de vida de cada familia luqueña.
                </p>
                <div className="junta-info-chips">
                  <span>
                    <Building size={15} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '4px' }} />
                    Sede Central: Avda. Guillermo Leoz esq. Santa Catalina, Luque
                  </span>
                  <span>
                    <Phone size={15} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '4px' }} />
                    Central Telefónica: +59521 642-215 / 642-217
                  </span>
                </div>
              </div>

              {/* Filtros por Categoría y Buscador de Directores */}
              <div className="barrios-search-filter-wrap" style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', width: '100%' }}>
                  <div className="search-field" style={{ flex: '1 1 320px', maxWidth: '440px' }}>
                    <Search size={18} className="search-field-icon" />
                    <input
                      type="text"
                      value={directorSearch}
                      onChange={(e) => setDirectorSearch(e.target.value)}
                      placeholder="Buscar por nombre, cargo o función..."
                      aria-label="Buscar director municipal"
                    />
                    {directorSearch && (
                      <button className="clear-search-btn" onClick={() => setDirectorSearch('')} aria-label="Limpiar búsqueda">
                        ×
                      </button>
                    )}
                  </div>

                  <div className="category-filters" role="tablist">
                    {directorCategories.map((cat) => {
                      const count = cat === 'Todos' ? directores.length : directores.filter((d) => d.area === cat).length;
                      const isActive = directorFilter === cat;

                      return (
                        <button
                          key={cat}
                          className={\`cat-pill \${isActive ? 'active' : ''}\`}
                          onClick={() => setDirectorFilter(cat)}
                          role="tab"
                          aria-selected={isActive}
                        >
                          <span>{cat}</span>
                          <span className="cat-count">{count}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Grilla Oficial de los 26 Directores */}
              <div className="directores-grid">
                {filteredDirectores.map((dir) => (
                  <article className="director-detail-card" key={dir.id}>
                    <div className="director-card-header">
                      <div className="director-photo-wrap">
                        <img
                          src={dir.image}
                          alt={dir.name}
                          className="director-photo-img"
                          loading="lazy"
                          width="110"
                          height="110"
                          onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.parentElement.classList.add('photo-fallback');
                          }}
                        />
                      </div>
                      <span className="director-area-tag">{dir.area}</span>
                    </div>

                    <div className="director-card-body">
                      <h3>{dir.name}</h3>
                      <div className="director-cargo-badge">{dir.cargo}</div>
                      <p className="director-functions-text">{dir.functions}</p>
                    </div>

                    <div className="director-card-footer">
                      <a href="#contacto" className="director-contact-btn">
                        <span>Contacto Institucional</span>
                        <ChevronRight size={14} />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
`,oi=`import PageHero from './PageHero.jsx';
import { Calendar, Landmark, Award, Shield, BookOpen, Music, Gem, Flag, MapPin, Sparkles, Train, Flame } from 'lucide-react';

export default function HistoriaPage({ onBackToHome }) {
  const timelineMilestones = [
    {
      year: '1537',
      title: 'Mba’e Yñu y Primeros Pobladores Guaraníes',
      desc: 'Meses después de fundarse Asunción, los españoles exploraron la comarca de Mba’e Yñu, liderada por los caciques Yka’a, Maka’i, Marambu y Jaguarete, abundante en arroyos salados y karanday.',
      badge: 'Orígenes Autóctonos',
      icon: <Sparkles size={18} />,
    },
    {
      year: '1635',
      title: 'Donación al Capitán Miguel Antón de Luque',
      desc: 'El Gobernador Martín Ledesma de Valderrama cedió 2 leguas de tierra en el Valle de las Salinas al Capitán Miguel Antón de Luque, instalando estanzuelas de ganado vacuno.',
      badge: 'Merced Colonial',
      icon: <Landmark size={18} />,
    },
    {
      year: 'Siglo XVIII',
      title: 'Capilla de la Virgen del Rosario y Fusión de Sangre',
      desc: 'El heredero Don Miguel de Luque autorizó construir la capilla de la Virgen del Rosario con fuerte de vigilancia, frailes franciscanos y chozas nativas, dando origen al mestizaje luqueño.',
      badge: 'Cuna Espiritual',
      icon: <Award size={18} />,
    },
    {
      year: '1781',
      title: 'Creación Oficial del "Partido de Luque"',
      desc: 'El Gobernador Pedro Melo de Portugal realizó la primera delimitación jurisdiccional de la provincia, consagrando formalmente al distrito como "Partido de Luque".',
      badge: 'Institución Civil',
      icon: <Shield size={18} />,
    },
    {
      year: '1811',
      title: 'Gesta Libertaria de la Independencia',
      desc: 'Los ciudadanos del Partido de Luque tuvieron una activa y valiente participación en el proceso que dio nacimiento a la República independiente del Paraguay.',
      badge: 'Independencia Patria',
      icon: <Flame size={18} />,
    },
    {
      year: '1861',
      title: 'Llegada Histórica del Primer Ferrocarril',
      desc: 'El ferrocarril Carlos Antonio López llegó a la estación de Luque, consolidando a la localidad como punto geopolítico y comercial clave de comunicación con el interior del país.',
      badge: 'Hito Ferroviario',
      icon: <Train size={18} />,
    },
    {
      year: 'Feb 1868',
      title: 'Luque: Sede de Gobierno y Segunda Capital',
      desc: 'Durante la Guerra de la Triple Alianza, Luque acogió a los compatriotas evacuados de Asunción y se convirtió en Sede de Gobierno y bastión de la resistencia patria.',
      badge: 'Capital de la República',
      icon: <Flag size={18} />,
    },
    {
      year: '1870 en adelante',
      title: 'Cuna de la Filigrana, Arpas y Guitarras',
      desc: 'Los luqueños afirmaron su querencia por la tierra organizándose en talleres artesanales. Destacaron mundialmente por la filigrana en oro y plata y la luthería de instrumentos de cuerda.',
      badge: 'Arte y Tradición',
      icon: <Gem size={18} />,
    },
    {
      year: '27 Dic 1935',
      title: 'Elevación Oficial a la Categoría de Ciudad',
      desc: 'El crecimiento demográfico y el incremento sostenido de la recaudación municipal motivaron al Poder Ejecutivo a elevar oficialmente a Luque al rango de Ciudad.',
      badge: 'Ciudad de Luque',
      icon: <Landmark size={18} />,
    },
    {
      year: '1940 a Hoy',
      title: 'Fábrica de Embutidos, Kuré Luqueño y Fervor Auriazul',
      desc: 'La radicación de familias productoras de chacinados y la distribución en tren popularizó la tradición porcina del Kuré Luqueño, unida a la pasión del Sportivo Luqueño.',
      badge: 'Identidad Propia',
      icon: <Music size={18} />,
    },
  ];

  return (
    <div className="subpage-view">
      <PageHero
        eyebrow="PATRIMONIO, IDENTIDAD Y TRADICIÓN OFICIAL"
        title="Historia de la Ciudad de Luque"
        subtitle="Recorré los anales históricos oficiales de nuestra querida ciudad: desde las tierras de Mba’e Yñu y la capilla franciscana, hasta su rol heroico como Sede de Gobierno en 1868 y capital de la música y la filigrana."
        category="Ciudad"
        badge="Documento Histórico Oficial"
        onBackToHome={onBackToHome}
      />

      <section className="section-pad">
        <div className="container">
          {/* Tarjeta de Introducción con Datos Claves */}
          <div className="history-intro-card">
            <div className="history-intro-content">
              <span className="eyebrow-accent">RESEÑA INSTITUCIONAL DE NUESTRA TIERRA</span>
              <h2>La Forja Heroica del Pueblo Luqueño</h2>
              <p>
                La historia de Luque es un testimonio viviente de laboriosidad, fe mariana, coraje patrio e identidad comunitaria propia.
                Fundada sobre el fluido relacionamiento de los conquistadores ibéricos y los valerosos caciques originarios de Mba’e Yñu,
                Luque creció al abrigo de la Virgen del Rosario, fue punta de riel del primer ferrocarril sudamericano y albergó la capitalidad
                de la República del Paraguay en sus horas más decisivas.
              </p>
              <div className="history-quick-stats">
                <div className="hist-stat">
                  <b>1537</b>
                  <span>Mba’e Yñu Guaraní</span>
                </div>
                <div className="hist-stat">
                  <b>1781</b>
                  <span>Partido de Luque</span>
                </div>
                <div className="hist-stat">
                  <b>1861</b>
                  <span>Primer Ferrocarril</span>
                </div>
                <div className="hist-stat">
                  <b>1868</b>
                  <span>Sede de Gobierno</span>
                </div>
                <div className="hist-stat">
                  <b>1935</b>
                  <span>Rango de Ciudad</span>
                </div>
              </div>
            </div>
          </div>

          {/* CAPÍTULOS HISTÓRICOS OFICIALES CON LAS FOTOS HISTÓRICAS DE LA MUNICIPALIDAD */}
          <div className="history-chapters-wrap">
            {/* CAPÍTULO 1: Orígenes, Mba'e Yñu y la Donación Colonial */}
            <article className="history-chapter-card">
              <div className="history-chapter-grid">
                <div className="history-chapter-image-col">
                  <div className="hist-img-frame">
                    <img
                      src="/historia-vivienda.jpg"
                      alt="Casonas coloniales y orígenes del Valle de Luque"
                      loading="lazy"
                      width="800"
                      height="600"
                    />
                    <span className="hist-img-tag">Siglo XVI - XVII</span>
                  </div>
                </div>

                <div className="history-chapter-text-col">
                  <div className="chapter-badge">Capítulo I · Orígenes Coloniales</div>
                  <h3>De la Comarca Indígena al Valle de las Salinas</h3>
                  <div className="chapter-prose">
                    <p>
                      Meses después de la Fundación del Fuerte de la Asunción en 1537 los conquistadores españoles visualizaron una amplia virgen comarca habitada por nativos llamada por los nativos <strong>Mba’e Yñu</strong> lideradas por los caciques <strong>Yka’a, Maka’i, Marambu y Jaguarete</strong>.
                    </p>
                    <p>
                      Encontrando en ella abundaban árboles frutales, plantas de <strong>karanday</strong> y arroyos ricos en sal. Los españoles instalaron unas estanzuelas donde criaron ganado vacuno cuyo engorde se vio favorecido por el arroyo de agua salada.
                    </p>
                    <p>
                      Fueron arrebatados de su virginal selva convirtiéndose en esclavos, los frailes franciscanos imponían y evangelizaban a los nativos. Demostrando su poder los conquistadores construyeron fuertes de vigilancia uno de ellos en la cercanía del <strong>Arroyo Yukyry</strong>.
                    </p>
                    <p>
                      Después de casi 100 años el entonces Gobernador de esta región <strong>Martín Ledesma de Valderrama</strong>, cedía en donación 2 leguas de tierra en el Valle de las Salinas al <strong>Capitán Miguel Antón de Luque</strong> asentado hace tiempo en la zona.
                    </p>
                  </div>
                </div>
              </div>
            </article>

            {/* CAPÍTULO 2: La Capilla de la Virgen del Rosario y el Partido de Luque */}
            <article className="history-chapter-card">
              <div className="history-chapter-grid reverse">
                <div className="history-chapter-image-col">
                  <div className="hist-img-frame">
                    <img
                      src="/historia-iglesia.jpg"
                      alt="Santuario Nuestra Señora del Rosario en Luque"
                      loading="lazy"
                      width="800"
                      height="600"
                    />
                    <span className="hist-img-tag">Siglo XVIII · 1781</span>
                  </div>
                </div>

                <div className="history-chapter-text-col">
                  <div className="chapter-badge">Capítulo II · Fe y Consolidación Civil</div>
                  <h3>La Capilla de la Virgen del Rosario y el Partido de Luque</h3>
                  <div className="chapter-prose">
                    <p>
                      Luego de 1 siglo de la donación de las 2 leguas al Capitán, el heredero <strong>Don Miguel de Luque</strong> autorizó la construcción de una capilla consagrada a la <strong>Virgen del Rosario</strong>.
                    </p>
                    <p>
                      Alrededor de la capilla construyeron un gran fuerte de vigilancia; dentro del mismo edificaron casas-habitaciones para las autoridades, separadamente para los soldados así como para los frailes franciscanos, y zonificaron para cementerio y caballerizas… fuera del fuerte delimitaron el área de uso para las chozas de los nativos.
                    </p>
                    <p>
                      La cercanía de las viviendas de los nativos y españoles permitió el fluido relacionamiento que facilitó el inicio de la unión de sangre y las costumbres, dando origen a los mestizos con la mezcla de la raza ibérica con los nativos.
                    </p>
                    <p>
                      El crecimiento poblacional dio origen a la comunidad luqueña alrededor de la capilla en el Valle de Luque. En <strong>1781</strong> el Gobernador <strong>Pedro Melo de Portugal</strong> hizo la primera distribución jurisdiccional de la provincia, consagrando oficialmente a este distrito con el nombre <strong>Partido de Luque</strong>.
                    </p>
                  </div>
                </div>
              </div>
            </article>

            {/* CAPÍTULO 3: Mayo de 1811, el Ferrocarril y Sede de Gobierno en 1868 */}
            <article className="history-chapter-card">
              <div className="history-chapter-grid">
                <div className="history-chapter-image-col">
                  <div className="hist-img-frame">
                    <img
                      src="/historia-plaza.jpg"
                      alt="Plaza Central y arquitectura cívica histórica de Luque"
                      loading="lazy"
                      width="800"
                      height="600"
                    />
                    <span className="hist-img-tag">1811 - 1868</span>
                  </div>
                </div>

                <div className="history-chapter-text-col">
                  <div className="chapter-badge">Capítulo III · Heroísmo Nacional</div>
                  <h3>Gesta Libertaria, el Tren y Capital de la República</h3>
                  <div className="chapter-prose">
                    <p>
                      Transcurrieron años y hechos históricos que dieron pie al golpe libertario de <strong>Mayo de 1811</strong>. El Partido de Luque tuvo protagonismo a través de sus ciudadanos en el proceso independentista de una República que estaba naciendo.
                    </p>
                    <p>
                      Cincuenta años después, en <strong>1861</strong>, el ferrocarril hizo su primera llegada a la estación del Partido de Luque, convirtiéndolo en un sitio geopolíticamente clave para el Paraguay, por ser la localidad que comunicaba con las localidades del interior; en consecuencia las actividades comerciales incrementaron velozmente.
                    </p>
                    <p>
                      Siete años pasaron y se inició la <strong>Guerra de la Triple Alianza</strong>. En febrero de <strong>1868</strong> el Partido de Luque se convirtió en <strong>Sede de Gobierno</strong> acogiendo a los compatriotas evacuados de Asunción. En esta contienda bélica los luqueños tuvieron una relevante y heroica participación en la defensa nacional.
                    </p>
                  </div>
                </div>
              </div>
            </article>

            {/* CAPÍTULO 4: Reconstrucción, Filigrana, Categoría de Ciudad y Tradición del Kuré */}
            <article className="history-chapter-card">
              <div className="history-chapter-grid reverse">
                <div className="history-chapter-image-col">
                  <div className="hist-img-frame">
                    <img
                      src="/historia-ferrocarril.jpg"
                      alt="Antigua Estación del Ferrocarril e identidad artesanal"
                      loading="lazy"
                      width="800"
                      height="600"
                    />
                    <span className="hist-img-tag">1870 - 1935 - Hoy</span>
                  </div>
                </div>

                <div className="history-chapter-text-col">
                  <div className="chapter-badge">Capítulo IV · Identidad y Pujanza</div>
                  <h3>Artesanía, Elevación a Ciudad y la Pasión Auriazul</h3>
                  <div className="chapter-prose">
                    <p>
                      Desde <strong>1870</strong> los ciudadanos afirman su querencia hacia la tierra que les vio nacer, fortaleciendo vínculos familiares y comerciales organizándose. Los luqueños demostraron gran destreza en la elaboración de productos artesanales como guitarras, arpas y joyas, agregándoles un toque distintivo.
                    </p>
                    <p>
                      En la orfebrería se destacaban en las <strong>joyas de filigrana de oro y plata</strong>, y las <strong>guitarras y arpas</strong> destacándose por su pureza de sonoridad y exquisito diseño.
                    </p>
                    <p>
                      El incremento de la recaudación municipal fue determinante para que el Ejecutivo disponga a Luque a la <strong>categoría de Ciudad el 27 de diciembre de 1935</strong>.
                    </p>
                    <p>
                      Desde <strong>1940</strong> aparecieron la familia alemana <strong>Kininger y Schulz</strong> quienes instalaron una fábrica de embutidos artesanales a base de carne porcina. Luque se convirtió en la mayor productora y proveedora de embutidos, distribuyéndolos a través del ferrocarril a todo el país. Los luqueños empleados en la fábrica, al ver el potencial financiero de estos productos, empezaron a criar, engordar y faenar en sus domicilios para luego elaborar los embutidos.
                    </p>
                    <p>
                      Hoy día Luque es respetada por su <strong>identidad propia</strong> impuesta por su misma población a través de la <strong>Música, la Artesanía, los colores auriazules del club deportivo junto a su mascota el Kuré</strong>.
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </div>

          {/* CRONOLOGÍA DETALLADA */}
          <div className="history-timeline-section" style={{ marginTop: '4rem' }}>
            <div className="section-header-compact">
              <span className="eyebrow-accent">LÍNEA DE TIEMPO OFICIAL</span>
              <h2>Hitos Claves de la Historia de Luque</h2>
              <p>Resumen cronológico de los sucesos fundamentales que forjaron la identidad luqueña.</p>
            </div>

            <div className="timeline-container">
              {timelineMilestones.map((item, index) => (
                <div className="timeline-item" key={index}>
                  <div className="timeline-marker">
                    <span className="timeline-icon">{item.icon}</span>
                  </div>
                  <div className="timeline-card">
                    <div className="timeline-card-header">
                      <span className="timeline-badge">{item.badge}</span>
                      <span className="timeline-year-tag">{item.year}</span>
                      <h3>{item.title}</h3>
                    </div>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PILARES IDENTITARIOS */}
          <div className="history-pillars-section">
            <div className="section-header-compact">
              <span className="eyebrow-accent">SÍMBOLOS Y TRADICIONES INALTERABLES</span>
              <h2>Pilares de la "República de Luque"</h2>
              <p>Las tres señas de identidad que llenan de orgullo a más de 300.000 habitantes.</p>
            </div>

            <div className="pillars-grid">
              <div className="pillar-card">
                <div className="pillar-icon-wrap">
                  <Gem size={32} />
                </div>
                <h3>Filigrana de Oro y Plata</h3>
                <p>
                  El refinado arte de transformar hilos milimétricos en piezas únicas. Joyería reconocida a nivel nacional e internacional como símbolo de la maestría orfebre luqueña.
                </p>
              </div>

              <div className="pillar-card">
                <div className="pillar-icon-wrap">
                  <Music size={32} />
                </div>
                <h3>Arpas y Guitarras de Concierto</h3>
                <p>
                  Tierra de consagrados luthiers que dan forma al arpa paraguaya tradicional de 36 cuerdas, instrumento que lleva el alma de nuestra música a todos los continentes.
                </p>
              </div>

              <div className="pillar-card">
                <div className="pillar-icon-wrap">
                  <Shield size={32} />
                </div>
                <h3>La Tradición del Kuré y el Azul y Oro</h3>
                <p>
                  Desde la fábrica de embutidos de 1940 y la fundación del Sportivo Luqueño, el cerdo (Kuré) y los colores auriazules encarnan la tenacidad, el trabajo y la alegría del pueblo.
                </p>
              </div>
            </div>
          </div>

          {/* MENCIÓN DE HONOR: GRAL. ELIZARDO AQUINO */}
          <div className="hero-aquino-card">
            <div className="hero-aquino-badge">
              <Award size={18} />
              <span>HÉROE NACIONAL LUQUEÑO</span>
            </div>
            <h2>General Elizardo Aquino (1824 - 1866)</h2>
            <p>
              Nacido en Luque, fue una de las figuras cívico-militares más insignes de la historia paraguaya.
              Genio técnico que organizó y dirigió los talleres de la Fundición de Hierro de Ybycuí y comandante heroico en la batalla de Paso de Patria.
              Sus restos reposan en el Mausoleo Central de la Plaza General Aquino de Luque con guardia cívica permanente de la ciudadanía.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
`,ri=`import { useState } from 'react';
import PageHero from './PageHero.jsx';
import {
  MapPin,
  Calendar,
  Clock,
  Compass,
  Landmark,
  Camera,
  ExternalLink,
  ShieldCheck,
  Map,
  Navigation,
  Sparkles,
  Train,
  Church,
  Award,
  ChevronDown,
  ChevronUp,
  Search,
  Building,
  Plane,
  Trophy,
  Gem,
} from 'lucide-react';

export default function LugaresHistoricosPage({ onBackToHome }) {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [activeMapId, setActiveMapId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const places = [
    {
      id: 'santuario-rosario',
      name: 'Santuario Virgen del Rosario',
      category: 'Templos y Fe',
      isOfficial: true,
      officialBadge: 'Monumento y Templo Histórico',
      year: '1750 (Capilla) · 1928 - 1939 (Templo Actual)',
      image: '/lugar-santuario.jpg',
      fallbackImage: '/historia-iglesia.jpg',
      location: 'Avda. Corrales esq. Rosario (frente a la Plaza Central de Luque)',
      schedule: 'Misas y visitas: Lunes a Domingo de 06:30 a 19:30 hs',
      googleMapsUrl: 'https://goo.gl/maps/xD41z2PeWaN2eb8N6',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14432.427298528251!2d-57.50890016555788!3d-25.266991672247233!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945daf897855715d%3A0x645129eb85827454!2sSantuario%20Virgen%20del%20Rosario%2C%20Luque!5e0!3m2!1ses!2spy!4v1652834176976!5m2!1ses!2spy',
      paragraphs: [
        'Entre los años 1750 y 1755 se erigió una capilla bajo el nombre de Virgen de Rosario, a cargo del Convento de San Francisco. Ese fue el origen de la edificación actual que contaba con torres hechas en maderos y en 1839 fue sustituido por materiales cocidos.',
        'Ya en 1920 y con el nombramiento de un nuevo cura párroco, comenzaron las tratativas para construir un nuevo y colosal templo. No fue hasta 1928 donde recién se pudo comenzar la construcción de la iglesia que hoy conocemos.',
        'En 1932 la obra fue detenida por el conflicto de la Guerra del Chaco, y continuó en 1934, donde se consiguió que varios prisioneros de guerra trabajen en la demolición del viejo campanario de más de un siglo y la nave del templo.',
        'En la post-guerra, el cura párroco retoma las actividades espirituales para con el pueblo por lo que las obras avanzan muy lentamente.',
        'En 1939 finalmente se termina de construir. La puerta principal de este templo es la puerta original del antiguo.',
      ],
      highlights: [
        'Capilla original franciscana de 1750-1755 y posterior torre de materiales cocidos (1839)',
        'Construcción monumental iniciada en 1928 tras gestiones comunitarias del curato parroquial',
        'Participación de prisioneros de la Guerra del Chaco en la demolición del antiguo campanario',
        'Conserva intacta la majestuosa puerta principal de madera original del primitivo templo colonial',
        'Epicentro de las tradicionales Fiestas Patronales cada mes de octubre',
      ],
    },
    {
      id: 'estacion-tren',
      name: 'Estación del Tren',
      category: 'Patrimonio Ferroviario',
      isOfficial: true,
      officialBadge: 'Patrimonio Ferroviario Nacional',
      year: '1854 (Proyecto) · Inauguración 25 Dic 1861',
      image: '/lugar-estacion.jpg',
      fallbackImage: '/historia-ferrocarril.jpg',
      location: 'Calle Pedro Juan Caballero y Valois Rivarola (Barrio Bella Vista)',
      schedule: 'Circuito y paseo peatonal histórico: Acceso libre todos los días',
      googleMapsUrl: 'https://goo.gl/maps/mQcAj7A9pMYE6XGH6',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1752.7501649877352!2d-57.49154170135292!3d-25.26320961513301!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da561f09ca0a9%3A0x2c70a08d51bdcce4!2sAntigua%20Estaci%C3%B3n%20del%20Tren!5e0!3m2!1ses!2spy!4v1652831846534!5m2!1ses!2spy',
      paragraphs: [
        'Los ferrocarriles en Paraguay se remontan a 1854, durante la presidencia de Carlos Antonio Lopez quien contrató a ingenieros de Gran Bretaña para su construcción.',
        'El 25 de diciembre de 1.861 fue inaugurado el Ferrocarril C.A. López en su trayecto desde Ybyray (hoy día conocida como Trinidad) hasta Luque,',
        'La estación del tren de Luque forma parte de la rica historia paraguaya. En sus inicios estuvo muy ligado al ferrocarril, así los pueblos se fueron formando a la vera del sistema de rieles que iba desde Asunción.',
      ],
      highlights: [
        'Impulso inicial bajo el gobierno de Don Carlos Antonio López en 1854 con ingeniería británica',
        'Inauguración del tramo Ybyray (Trinidad) a Luque en la Navidad de 1861',
        'Núcleo urbano fundacional que estructuró el crecimiento social y comercial de Luque',
        'Andenes históricos de mampostería, locomotoras a vapor y ciclovía recreativa municipal',
      ],
    },
    {
      id: 'mausoleo-aquino',
      name: 'Mausoleo del Gral. Aquino',
      category: 'Monumentos Cívicos',
      isOfficial: true,
      officialBadge: 'Monumento Cívico Nacional',
      year: 'Héroe Luqueño de la Epopeya Nacional (1835-1866)',
      image: '/lugar-mausoleo.jpg',
      fallbackImage: '/historia-plaza.jpg',
      location: 'Plaza General Elizardo Aquino (Microcentro Cívico de Luque)',
      schedule: 'Espacio público y panteón cívico: Abierto permanentemente',
      googleMapsUrl: 'https://goo.gl/maps/Qe1J32mar2BGcifM6',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3850.3439607375817!2d-57.4959007566448!3d-25.267401506716517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945daf8849a449b1%3A0x3a2f2fdcb61496e!2sMauseleo%20del%20Gral.%20Jos%C3%A9%20Elizardo%20Aquino!5e0!3m2!1ses!2spy!4v1652833335189!5m2!1ses!2spy',
      paragraphs: [
        'El Gral. Elizardo Aquino nació en Zárate Isla, compañía de Luque. Se destacó por su brillante inteligencia en la fundición de hierro de Ybycuí. Llegada la guerra grande creó el Cuerpo de Zapadores, trabajó en la fortificación de Humaitá, participó en la Campaña de Riachuelo y su fiereza le llevó a la gloria en Boquerón. Para perpetuar su ilustre memoria se construyó un mausoleo que representa su gloriosa muerte.',
        'Su estructura es una sucesión siete anillos, cada uno simboliza cada gesto glorioso que le toco vivir en aquella epopeya.',
      ],
      highlights: [
        'Ilustre hijo de Zárate Isla (Luque) y artífice de la fundición siderúrgica de Ybycuí',
        'Creador del heroico Cuerpo de Zapadores e ingeniero militar de las fortificaciones de Humaitá',
        'Comandante legendario con actuación inmortalizada en Riachuelo y la Batalla de Boquerón',
        'Estructura arquitectónica con 7 anillos concéntricos que simbolizan cada una de sus hazañas',
        'Panteón central para actos patrióticos y ofrendas de honor cívico',
      ],
    },
    {
      id: 'pesebre-sabate',
      name: 'Pesebre Hidráulico Sabaté',
      category: 'Tradición Popular',
      isOfficial: true,
      officialBadge: 'Tradición Popular e Interés Cultural',
      year: 'Iniciado en 1953 (Más de 70 Años de Vigencia)',
      image: '/lugar-sabate.jpg',
      fallbackImage: '/arpa-luque.jpg',
      location: 'Barrio Bella Vista, Luque (Residencia Familiar Sabaté)',
      schedule: 'Abre del 22 al 30 de diciembre de 18:30 a 22:00 hs (Entrada Libre y Gratuita)',
      googleMapsUrl: 'https://goo.gl/maps/2Evo9VXHbR2MWdmQ7',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.326759175042!2d-57.486010185168595!3d-25.25959118386731!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da5c7a7d15073%3A0x72dec063a50da9d1!2sPesebre%20Hidraulico%20Familia%20Sabate!5e0!3m2!1ses!2spy!4v1652833564318!5m2!1ses!2spy',
      paragraphs: [
        'La tradición de la familia Sabaté se remonta a 1953, año donde Don Esteban Sabaté comenzó a prepararlo y armarlo, con la promesa de ir ampliándolo cada año. Es así que con cuidado y devoción cada año presentan para todos los visitantes este pesebre hidráulico en la casa familiar ubicada en el barrio Bella Vista, de Luque. Su hijo comparte no sólo su mismo nombre, sino el mismo espíritu para mantener esta tradición familiar.',
        'Más de cien piezas en las que algunas cobran vida gracias a unos sistemas hidráulicos que le dan movilidad con ayuda de la fuerza el agua, he ahí su nombre y fama.',
        'Abre sus puertas al público de 18:30 a 22:00 hs cada año del 22 al 30 de diciembre.',
      ],
      highlights: [
        'Tradición de más de 70 años fundada por Don Esteban Sabaté y continuada por su familia',
        'Más de 100 piezas autóctonas movilizadas por un ingenioso sistema hidráulico con fuerza del agua',
        'Representación vívida de oficios tradicionales paraguayos, chiperas, campesinos y el nacimiento',
        'Atracción de renombre nacional e internacional visitada anualmente por miles de familias',
        'Acceso libre y solidario que fortalece el espíritu navideño y la identidad comunitaria',
      ],
    },
    {
      id: 'monumento-residentas',
      name: 'Monumento a Las Residentas',
      category: 'Monumentos Cívicos',
      isOfficial: true,
      officialBadge: 'Monumento Cívico y Escultórico Nacional',
      year: 'Inaugurado en 1979 · Homenaje a la Mujer Paraguaya',
      image: '/Monumento de la Residentas.jpg',
      fallbackImage: '/historia-plaza.jpg',
      location: 'Rotonda de Acceso Luque - Asunción (Autopista Silvio Pettirossi y Avda. Gral. Aquino)',
      schedule: 'Espacio público y monumento histórico: Acceso libre permanente las 24 hs',
      googleMapsUrl: 'https://maps.google.com/?q=Monumento+a+las+Residentas+Luque',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.7245523945415!2d-57.53420008498877!3d-25.26380008386008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da77f0c507b9f%3A0xe54d8ec6fe9b50b7!2sMonumento%20a%20las%20Residentas!5e0!3m2!1ses!2spy!4v1652836100000!5m2!1ses!2spy',
      paragraphs: [
        'Majestuosa obra escultórica creada por el notable artista plástico paraguayo Francisco Báez Rolón e inaugurada en 1979. Rinde un sentido y eterno homenaje a las mujeres paraguayas conocidas como "Las Residentas", quienes con heroísmo sobrehumano sostuvieron a la nación y reconstruyeron la patria tras la Guerra de la Triple Alianza.',
        'Emplazado en el portal de entrada principal a la ciudad de Luque, el conjunto de figuras de bronce y cemento retrata a las abnegadas matronas en marcha hacia el destino nacional, portando herramientas de labranza, cántaros y bultos con sus pertenencias.',
        'El monumento está rodeado por un parque ajardinado, palmeras autóctonas y una fuente de agua que jerarquiza el acceso vial más transitado entre la capital y Luque.',
      ],
      highlights: [
        'Obra cumbre del célebre escultor paraguayo Francisco Báez Rolón inaugurada en 1979',
        'Homenaje imperecedero al sacrificio, abnegación y valentía de la mujer paraguaya',
        'Escultura monumental con expresivas figuras de mujeres en actitud de marcha y refundación',
        'Postal icónica de bienvenida situada en la rotonda de ingreso de la Autopista Silvio Pettirossi',
      ],
    },
    {
      id: 'casona-julio-correa',
      name: 'Centro Cultural y Casona Museo Julio Correa',
      category: 'Arquitectura Civil',
      isOfficial: true,
      officialBadge: 'Monumento Histórico y Cultural Nacional',
      year: 'Construcción c. 1930 · Cuna del Teatro Guaraní',
      image: '/Casona Julio Correa.jpg',
      fallbackImage: '/historia-vivienda.jpg',
      location: 'Calle Antequera e/ Julio Correa (Barrio Julio Correa, Luque)',
      schedule: 'Lunes a Viernes de 07:00 a 17:00 hs | Sábados de 08:00 a 12:00 hs',
      googleMapsUrl: 'https://maps.google.com/?q=Centro+Cultural+Julio+Correa+Luque',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.1200000000000!2d-57.48260000000000!3d-25.26780000000000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da55555555555%3A0x1111111111111111!2sCentro%20Cultural%20Julio%20Correa!5e0!3m2!1ses!2spy!4v1652836200000!5m2!1ses!2spy',
      paragraphs: [
        'Histórica casona solariega donde residió, compuso y actuó Don Julio Correa (1890-1953), insigne dramaturgo, poeta y actor luqueño, unánimemente proclamado como el creador y padre del Teatro en Lengua Guaraní con obras inmortales como "Sandia Ko\\'e", "Guerra Aja" y "Tereho Jeý Frantépe".',
        'El inmueble preserva con fidelidad la arquitectura típica de las quintas suburbanas paraguayas de inicios del siglo XX: corredores jere perimetrales con pilares de madera labrada, techos de tejas coloniales con tacuara y pisos artesanales, rodeada de un añoso patio arbolado.',
        'Hoy funciona como Centro Cultural y Museo Municipal, albergando la sala teatral "Julio Correa", colecciones de manuscritos, vestuarios originales de sus elencos de época, retratos familiares y mobiliario histórico.',
      ],
      highlights: [
        'Residencia y taller creativo de Don Julio Correa, prócer indiscutido del teatro en guaraní',
        'Auténtica edificación de arquitectura vernácula con amplios corredores jere y patio tradicional',
        'Acervo patrimonial con libretos originales, fotos históricas, vestuario y enseres personales',
        'Sede activa de talleres municipales de actuación, peñas literarias y festivales teatrales',
      ],
    },
    {
      id: 'museo-conmebol',
      name: 'Museo del Fútbol Sudamericano (CONMEBOL)',
      category: 'Museos y Cultura',
      isOfficial: true,
      officialBadge: 'Museo Deportivo Internacional',
      year: 'Inaugurado en 2009 · Modernización Total 2024',
      image: '/Museo de la conmebol.jpg',
      fallbackImage: '/conmebol-luque.jpg',
      location: 'Autopista Silvio Pettirossi y Valois Rivarola (Sede Central CONMEBOL, Luque)',
      schedule: 'Lunes a Viernes de 09:00 a 18:00 hs | Sábados de 09:00 a 14:00 hs (Entrada con agendamiento)',
      googleMapsUrl: 'https://maps.google.com/?q=Museo+del+Futbol+Sudamericano+CONMEBOL+Luque',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.8285523945415!2d-57.51950008498877!3d-25.25950008386008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da62a048756c7%3A0x7d6f55e5b3ee581b!2sCONMEBOL!5e0!3m2!1ses!2spy!4v1652835200000!5m2!1ses!2spy',
      paragraphs: [
        'El Museo del Fútbol Sudamericano, ubicado en el complejo de la CONMEBOL en Luque, es el epicentro de la memoria viva del deporte más apasionante del continente. Tras su completa renovación en 2024, ofrece una de las experiencias museísticas interactivas más avanzadas del mundo.',
        'En sus salas se exponen con custodia los trofeos originales de mayor prestigio del fútbol universal: la mítica Copa Libertadores de América, la Copa Sudamericana y la centenaria Copa América, así como balones históricos y camisetas de campeones mundiales.',
        'Cuenta con estaciones de realidad virtual inmersiva 360°, salas audiovisuales envolventes, estatuas hiperrealistas de íconos del fútbol como Pelé, Diego Armando Maradona y Lionel Messi, y muros interactivos que repasan la trayectoria de cada una de las asociaciones miembro.',
      ],
      highlights: [
        'Trofeos originales de la Copa Libertadores, Copa América y Copa Sudamericana en exhibición',
        'Estatuas realistas a escala natural de leyendas continentales (Pelé, Maradona, Messi)',
        'Salas de tecnología inmersiva 360°, simuladores de penales y pantallas táctiles interactivas',
        'Polo turístico y deportivo internacional de máxima jerarquía situado en Luque',
      ],
    },
    {
      id: 'aeropuerto-pettirossi',
      name: 'Aeropuerto Internacional Silvio Pettirossi',
      category: 'Monumentos Cívicos',
      isOfficial: true,
      officialBadge: 'Principal Portal Aéreo de la República',
      year: 'Inaugurado en 1980 · Homenaje al Héroe de la Aviación Paraguaya',
      image: '/Aeropuerto Silvio Pettirosis.jpg',
      fallbackImage: '/historia-plaza.jpg',
      location: 'Autopista Silvio Pettirossi (Territorio y Jurisdicción Municipal de Luque)',
      schedule: 'Terminal de pasajeros y operaciones comerciales: Abierto 24 horas, los 365 días',
      googleMapsUrl: 'https://maps.google.com/?q=Aeropuerto+Internacional+Silvio+Pettirossi+Luque',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.6800000000003!2d-57.51920000000000!3d-25.23990000000000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da6f8566a5e0b%3A0x6b631f4961502476!2sAeropuerto%20Internacional%20Silvio%20Pettirossi!5e0!3m2!1ses!2spy!4v1652836300000!5m2!1ses!2spy',
      paragraphs: [
        'Principal aeropuerto internacional de la República del Paraguay, emplazado en el distrito de Luque. Rinde honor con su nombre a Don Silvio Pettirossi (1887-1916), pionero genial de la aviación paraguaya y figura ilustre de la aviación acrobática mundial que asombró a Europa y América a inicios del siglo XX.',
        'La actual aeroestación fue habilitada el 20 de marzo de 1980, destacándose por su imponente torre de control, sus amplios espigones de embarque y una pista principal de 3.353 metros de longitud apta para aeronaves de fuselaje ancho.',
        'Es el portal de bienvenida que recibe anualmente a más de un millón de pasajeros, albergando en sus pasillos monumentos conmemorativos a la aviación, exposiciones de artesanía de filigrana luqueña y centros de información turística.',
      ],
      highlights: [
        'Mayor complejo aeroportuario internacional del país ubicado íntegramente en Luque',
        'Homenaje permanente a Silvio Pettirossi, héroe civil y pionero de la aeronáutica internacional',
        'Pista de 3.353 metros y arquitectura emblemática con torre de control panorámica',
        'Punto neurálgico de conectividad aérea, turismo y logística de carga nacional',
      ],
    },
    {
      id: 'museo-olimpico',
      name: 'Museo Olímpico Paraguayo',
      category: 'Museos y Cultura',
      isOfficial: true,
      officialBadge: 'Patrimonio y Archivo Histórico del Deporte Nacional',
      year: 'Parque Olímpico Fundado en 2017 · Sede de los Juegos ASU 2022',
      image: '/comite olimpico.jpg',
      fallbackImage: '/conmebol-luque.jpg',
      location: 'Parque Olímpico - Acceso Ñu Guasu (Predio del Comité Olímpico Paraguayo, Luque)',
      schedule: 'Lunes a Viernes de 08:00 a 16:30 hs (Visitas guiadas para colegios y público general)',
      googleMapsUrl: 'https://maps.google.com/?q=Comite+Olimpico+Paraguayo+Luque',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.4500000000003!2d-57.52850000000000!3d-25.27250000000000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da79c13d30b69%3A0xe54c12695576a89c!2sComit%C3%A9%20Ol%C3%ADmpico%20Paraguayo!5e0!3m2!1ses!2spy!4v1652835300000!5m2!1ses!2spy',
      paragraphs: [
        'Emplazado en el moderno predio del Parque Olímpico de Luque, el Museo Olímpico Paraguayo preserva, documenta y celebra las mayores glorias y epopeyas deportivas de la historia de la nación.',
        'Entre sus tesoros más preciados custodia la histórica Medalla de Plata Olímpica conquistada por la Selección Paraguaya de Fútbol en los Juegos Olímpicos de Atenas 2004, antorchas de diversas ediciones olímpicas, diplomas de honor y uniformes de los atletas que representaron a Paraguay en citas ecuménicas.',
        'El museo rinde homenaje a los héroes de los Juegos Suramericanos ASU 2022, donde Luque fue la sede principal del evento multidisciplinario más importante jamás organizado en el país, inspirando a las nuevas generaciones hacia los ideales de superación y juego limpio.',
      ],
      highlights: [
        'Custodia de la Medalla de Plata Olímpica de Atenas 2004, máxima proeza del deporte nacional',
        'Colección oficial de antorchas olímpicas, indumentarias históricas y medallas continentales',
        'Homenaje a los Juegos Suramericanos ASU 2022 y atletas olímpicos paraguayos',
        'Espacio educativo y motivacional para academias juveniles y visitas escolares',
      ],
    },
    {
      id: 'asora-py',
      name: 'Centro Cultural y Museo de la Joyería - Asora Py',
      category: 'Tradición Popular',
      isOfficial: true,
      officialBadge: 'Patrimonio Vivo de la Filigrana Luqueña',
      year: 'Asociación Fundada en 2018 · Saber Artesanal Ancestral',
      image: '/AsoraPy.jpg',
      fallbackImage: '/arpa-luque.jpg',
      location: 'Calle Pedro Juan Caballero c/ Valois Rivarola (Microcentro Histórico de Luque)',
      schedule: 'Lunes a Sábados de 08:00 a 18:00 hs (Talleres demostrativos y sala de exposiciones)',
      googleMapsUrl: 'https://maps.google.com/?q=Asora+Py+Luque',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1752.7501649877352!2d-57.49154170135292!3d-25.26320961513301!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da561f09ca0a9%3A0x2c70a08d51bdcce4!2sAntigua%20Estaci%C3%B3n%20del%20Tren!5e0!3m2!1ses!2spy!4v1652831846534!5m2!1ses!2spy',
      paragraphs: [
        'Luque ostenta con legítimo orgullo el título de "Capital de la Música y la Filigrana". La Asociación de Joyeros, Orfebres y Afines (Asora Py) congrega a los más virtuosos artesanos que mantienen vivo el arte secular de tejer hebras de plata y oro, declarado Patrimonio Cultural Inmaterial de la Nación.',
        'En su sede y centro cultural, los visitantes pueden apreciar en vivo a los maestros orfebres trabajando con sopletes, pinzas y crisoles, transformando hilos de metal noble en flores de mburucuyá, arpas en miniatura, pendientes coloniales y relicarios.',
        'El espacio dispone de una sala de museo con piezas maestras laureadas en ferias internacionales, un centro de formación para jóvenes orfebres y un salón de venta directa de joyas con sello de autenticidad luqueña.',
      ],
      highlights: [
        'Custodia y promoción del arte de la filigrana luqueña en plata y oro',
        'Taller viviente: observación directa del proceso de hilado, moldeado y soldado artesanal',
        'Museo de orfebrería con piezas exclusivas premiadas a nivel nacional e internacional',
        'Venta directa con certificado de origen y pureza del metal de orfebres luqueños',
      ],
    },
    {
      id: 'peatonal-historica',
      name: 'Peatonal Histórica y Casonas de 1868',
      category: 'Arquitectura Civil',
      isOfficial: false,
      officialBadge: 'Circuito Histórico Urbano',
      year: 'Siglo XIX · Sede de Gobierno en 1868',
      image: '/Peatonal Histórica y Casonas.jpg',
      fallbackImage: '/historia-vivienda.jpg',
      location: 'Calle Mariscal López e/ Rosario y Cerro Corá',
      schedule: 'Acceso peatonal libre las 24 horas',
      googleMapsUrl: 'https://goo.gl/maps/Qe1J32mar2BGcifM6',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3850.3439607375817!2d-57.4959007566448!3d-25.267401506716517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945daf8849a449b1%3A0x3a2f2fdcb61496e!2sMauseleo%20del%20Gral.%20Jos%C3%A9%20Elizardo%20Aquino!5e0!3m2!1ses!2spy!4v1652833335189!5m2!1ses!2spy',
      paragraphs: [
        'Calle adoquinada que preserva la arquitectura tradicional paraguaya: anchas paredes de adobe, techos de teja y tacuara, y amplias galerías coloniales continuas. Aquí residieron el vicepresidente Sánchez y ministros durante la capitalidad de 1868.',
        'El trazado conecta la Plaza de Armas con los talleres de orfebres y artesanos de filigrana, configurando el corazón patrimonial luqueño.',
      ],
      highlights: [
        'Casonas coloniales con amplias galerías peatonales techadas',
        'Sede histórica de ministerios durante la capital de la República en 1868',
        'Talleres artesanales tradicionales de orfebrería en su recorrido',
        'Iluminación colonial nocturna y paseos culturales guiados',
      ],
    },
  ];

  const categories = [
    'Todos',
    'Patrimonio Oficial',
    'Templos y Fe',
    'Patrimonio Ferroviario',
    'Monumentos Cívicos',
    'Tradición Popular',
    'Arquitectura Civil',
    'Museos y Cultura',
  ];

  const filteredPlaces = places.filter((p) => {
    // Filtro por categoría
    if (selectedCategory === 'Patrimonio Oficial' && !p.isOfficial) return false;
    if (selectedCategory !== 'Todos' && selectedCategory !== 'Patrimonio Oficial' && p.category !== selectedCategory) {
      return false;
    }

    // Filtro por búsqueda
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchName = p.name.toLowerCase().includes(q);
      const matchLoc = p.location.toLowerCase().includes(q);
      const matchText = p.paragraphs.some((para) => para.toLowerCase().includes(q));
      return matchName || matchLoc || matchText;
    }

    return true;
  });

  const toggleMap = (id) => {
    setActiveMapId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="subpage-view">
      <PageHero
        eyebrow="PATRIMONIO CULTURAL Y EDILICIO DE LA CIUDAD"
        title="Lugares y Edificios Históricos"
        subtitle="Conocé los monumentos, templos, museos y sitios emblemáticos que forjaron la identidad luqueña: el Santuario Virgen del Rosario, la Estación del Tren, el Mausoleo del Gral. Aquino, el Monumento a Las Residentas, la Casona Julio Correa, el Museo de la CONMEBOL, el Aeropuerto Silvio Pettirossi, el Museo Olímpico y Asora Py."
        category="Ciudad"
        badge="Patrimonio Protegido"
        onBackToHome={onBackToHome}
      />

      <section className="section-pad">
        <div className="container">
          {/* Tarjeta de Introducción con Accesos Rápidos a Sitios Emblemáticos */}
          <div className="history-intro-card" style={{ marginBottom: '2.5rem' }}>
            <div className="history-intro-content" style={{ width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                <span className="eyebrow-accent">CIRCUITO PATRIMONIAL OFICIAL DE SOMOS LUQUE</span>
              </div>
              <h2 style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>Tesoros Vivos de la Identidad Luqueña</h2>
              <p style={{ maxWidth: '900px', marginBottom: '1.5rem', lineHeight: '1.65' }}>
                La Municipalidad de Luque custodia y promueve los espacios arquitectónicos y monumentales que narran
                nuestros más de 250 años de historia cívica, espiritual, ferroviaria y popular. Hacé clic en cualquiera
                de los sitios oficiales para explorar su reseña documentada, fotos de época y ubicación exacta en Google Maps.
              </p>

              {/* Botonera de Salto Rápido a Sitios Emblemáticos */}
              <div className="quick-jump-places-grid">
                <a href="#santuario-rosario" className="quick-jump-place-pill">
                  <Church size={16} />
                  <span>Santuario Virgen del Rosario</span>
                </a>
                <a href="#estacion-tren" className="quick-jump-place-pill">
                  <Train size={16} />
                  <span>Estación del Tren</span>
                </a>
                <a href="#mausoleo-aquino" className="quick-jump-place-pill">
                  <Award size={16} />
                  <span>Mausoleo Gral. Aquino</span>
                </a>
                <a href="#monumento-residentas" className="quick-jump-place-pill">
                  <Landmark size={16} />
                  <span>Monumento Las Residentas</span>
                </a>
                <a href="#casona-julio-correa" className="quick-jump-place-pill">
                  <Building size={16} />
                  <span>Casona Julio Correa</span>
                </a>
                <a href="#museo-conmebol" className="quick-jump-place-pill">
                  <Trophy size={16} />
                  <span>Museo de la CONMEBOL</span>
                </a>
                <a href="#aeropuerto-pettirossi" className="quick-jump-place-pill">
                  <Plane size={16} />
                  <span>Aeropuerto Pettirossi</span>
                </a>
                <a href="#museo-olimpico" className="quick-jump-place-pill">
                  <Sparkles size={16} />
                  <span>Museo Olímpico</span>
                </a>
                <a href="#asora-py" className="quick-jump-place-pill">
                  <Gem size={16} />
                  <span>Asora Py Filigrana</span>
                </a>
                <a href="#pesebre-sabate" className="quick-jump-place-pill">
                  <Sparkles size={16} />
                  <span>Pesebre Sabaté</span>
                </a>
              </div>
            </div>
          </div>

          {/* Barra de Filtros y Búsqueda */}
          <div className="category-filters-container" style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <span className="filter-label" style={{ fontWeight: 700, color: 'var(--primary-blue)' }}>
                  Filtrar sitios históricos:
                </span>
                <div className="search-box-wrap" style={{ position: 'relative', minWidth: '260px' }}>
                  <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#888' }} />
                  <input
                    type="text"
                    placeholder="Buscar monumento o lugar..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.45rem 1rem 0.45rem 2.2rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid #c9d8f5',
                      fontSize: '0.88rem',
                      outline: 'none',
                    }}
                  />
                </div>
              </div>

              <div className="category-filters" role="tablist">
                {categories.map((cat) => {
                  const isActive = selectedCategory === cat;
                  let count = 0;
                  if (cat === 'Todos') count = places.length;
                  else if (cat === 'Patrimonio Oficial') count = places.filter((p) => p.isOfficial).length;
                  else count = places.filter((p) => p.category === cat).length;

                  return (
                    <button
                      key={cat}
                      className={\`cat-pill \${isActive ? 'active' : ''}\`}
                      onClick={() => setSelectedCategory(cat)}
                      role="tab"
                      aria-selected={isActive}
                    >
                      <span>{cat}</span>
                      <span className="cat-count">{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Grilla Detallada de Lugares Históricos */}
          <div className="places-cards-grid">
            {filteredPlaces.map((place) => {
              const isMapOpen = activeMapId === place.id;

              return (
                <article className="place-detail-card" key={place.id} id={place.id}>
                  {/* Imagen y badges de encabezado */}
                  <div className="place-image-wrap">
                    <img
                      src={place.image}
                      alt={place.name}
                      loading="lazy"
                      width="600"
                      height="380"
                      onError={(e) => {
                        if (place.fallbackImage && e.target.src !== place.fallbackImage) {
                          e.target.src = place.fallbackImage;
                        }
                      }}
                    />
                    <span className="place-category-tag">{place.category}</span>
                    {place.isOfficial && <span className="place-official-tag">OFICIAL</span>}
                    <span className="place-year-pill">{place.year}</span>
                  </div>

                  {/* Cuerpo de Contenido */}
                  <div className="place-content-body">
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.5rem' }}>
                      <span className="place-badge-type">{place.officialBadge}</span>
                    </div>

                    <h3>{place.name}</h3>

                    {/* Metadatos: Ubicación y Horario */}
                    <div className="place-meta-item">
                      <MapPin size={16} />
                      <span>{place.location}</span>
                    </div>

                    <div className="place-meta-item">
                      <Clock size={16} />
                      <span>{place.schedule}</span>
                    </div>

                    {/* Párrafos Oficiales */}
                    <div className="place-prose">
                      {place.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>

                    {/* Recuadro de Puntos Destacados */}
                    <div className="place-highlights-box">
                      <strong>Hitos y Características Destacadas:</strong>
                      <ul>
                        {place.highlights.map((h, i) => (
                          <li key={i}>
                            <ShieldCheck size={14} className="hl-check" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Botonera de Acciones: Cómo Llegar y Ver Mapa */}
                    <div className="place-actions-row">
                      <a
                        href={place.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-map-action"
                        title="Abrir ubicación en Google Maps"
                      >
                        <Navigation size={15} />
                        <span>CÓMO LLEGAR</span>
                        <ExternalLink size={13} style={{ marginLeft: '2px', opacity: 0.8 }} />
                      </a>

                      <button
                        type="button"
                        className={\`btn-map-toggle \${isMapOpen ? 'active' : ''}\`}
                        onClick={() => toggleMap(place.id)}
                        aria-expanded={isMapOpen}
                      >
                        <Map size={15} />
                        <span>{isMapOpen ? 'Ocultar Mapa' : 'Ver Mapa en Pantalla'}</span>
                        {isMapOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      </button>
                    </div>

                    {/* Contenedor del Mapa Interactivo (si está desplegado) */}
                    {isMapOpen && (
                      <div className="place-map-wrapper">
                        <iframe
                          src={place.mapEmbedUrl}
                          className="place-map-iframe"
                          title={\`Mapa de \${place.name}\`}
                          allowFullScreen=""
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                        <div style={{ padding: '0.6rem 0.9rem', background: '#ffffff', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem', color: '#666' }}>
                          <span>Ubicación verificada en Google Maps · Luque, Paraguay</span>
                          <a
                            href={place.googleMapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: 'var(--primary-blue)', fontWeight: 600, textDecoration: 'underline' }}
                          >
                            Abrir en pantalla completa ↗
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Banner de Recomendaciones al Visitante */}
          <div className="tourism-tips-banner">
            <div className="tourism-tips-icon">
              <Compass size={32} />
            </div>
            <div>
              <h3>Circuito Turístico y Patrimonial Municipal</h3>
              <p>
                Los cuatro monumentos históricos oficiales se encuentran convenientemente ubicados en el radio cívico
                y urbano de Luque. Recomendamos iniciar el recorrido en la <strong>Antigua Estación del Tren</strong>,
                visitar el <strong>Mausoleo del Gral. Elizardo Aquino</strong> en la plaza central, ingresar al majestuoso{' '}
                <strong>Santuario Virgen del Rosario</strong> para apreciar su puerta colonial original y, durante las
                festividades de fin de año (22 al 30 de diciembre), concurrir en familia al tradicional{' '}
                <strong>Pesebre Hidráulico Sabaté</strong> en el barrio Bella Vista.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
`,ni=`import { useState } from 'react';
import PageHero from './PageHero.jsx';
import { ShoppingBag, Utensils, Gem, MapPin, Clock, Tag, Sparkles, ShieldCheck, Heart } from 'lucide-react';

export default function MercadosFeriasPage({ onBackToHome }) {
  const [activeCategory, setActiveCategory] = useState('Todos');

  const markets = [
    {
      id: 'mercado-1',
      name: 'Mercado Municipal N° 1 (Mercado Central)',
      category: 'Mercados Municipales',
      tag: 'Abastecimiento y Comedor Popular',
      image: '/santuario-luque-opt.jpg',
      location: 'Calles Cerro Corá esq. Moisés Bertoni (Casco Urbano)',
      schedule: 'Lunes a Domingos de 04:00 a 16:00 hs',
      description:
        'El corazón comercial tradicional y gastronómico de la ciudad. Punto neurálgico de compras donde productores y puesteros ofrecen carnes seleccionadas, verduras y frutas frescas recién traídas del campo, especias y hierbas medicinales paraguayas (pohã ñana).',
      sections: [
        'Comedor Popular: Vori vori casero, sopa paraguaya, bife a caballo, marinera caliente y caldo de pescado',
        'Paseo de Yuyeras: Más de 50 variedades de hierbas medicinales y refrescantes para el tereré matutino',
        'Sector Frutihortícola: Hortalizas frescas de productores locales de Itapuamí, Tarumandy y Maramburé',
        'Sector Carnicería y Pescadería: Cortes inspeccionados diariamente por el departamento de Salubridad',
      ],
    },
    {
      id: 'mercado-2',
      name: 'Mercado Municipal N° 2',
      category: 'Mercados Municipales',
      tag: 'Comercio Minorista Barrial',
      image: '/conmebol-luque.jpg',
      location: 'Acceso Este de Luque (Avda. Humaitá y Capitán Bado)',
      schedule: 'Lunes a Sábados de 05:00 a 15:00 hs',
      description:
        'Mercado minorista complementario que abastece a los barrios de la zona este y norte. Ofrece gran variedad de productos secos, almacén, confección textil, calzados artesanales y artículos del hogar.',
      sections: [
        'Almacenes de granos, harinas de maíz de primera molienda y quesos paraguayos',
        'Puestos de zapatería artesanal y composturas',
        'Mercería y artículos tradicionales de campo',
      ],
    },
    {
      id: 'paseo-orfebres',
      name: 'Paseo de los Orfebres y Joyeros de Filigrana',
      category: 'Orfebrería y Artesanía',
      tag: 'Patrimonio de Oro y Plata',
      image: '/arpa-luque.jpg',
      location: 'Eje comercial calle Cerro Corá, Gral. Aquino y Peatonal Histórica',
      schedule: 'Lunes a Sábados de 08:00 a 18:30 hs',
      description:
        'El epicentro de la orfebrería paraguaya. Más de 60 joyerías y talleres familiares donde se pueden adquirir directamente de las manos de los artesanos pendientes, collares, rosarios y prendedores modelados en finos hilos de oro de 18k y plata 925.',
      sections: [
        'Joyas en filigrana tradicionales con motivos de la flor del mburucuyá y jazmines',
        'Servicio de grabado personalizado y confección de alianzas nupciales a medida',
        'Certificado de autenticidad y pureza del metal expedido por la Asociación de Joyeros de Luque',
      ],
    },
    {
      id: 'talleres-luthiers',
      name: 'Talleres de Luthiers (Arpas y Guitarras de Concierto)',
      category: 'Orfebrería y Artesanía',
      tag: 'Instrumentos de Cuerda de Luque',
      image: '/arpa-luque.jpg',
      location: 'Casco Céntrico y Barrio Maka\\'i',
      schedule: 'Lunes a Viernes de 08:00 a 17:00 hs (Atención con visita guiada)',
      description:
        'Visitas a los legendarios talleres donde maestros artesanos seleccionan maderas nobles (cedro paraguayo, jacarandá y pino armónico) para construir y afinar las célebres arpas de 36 cuerdas y guitarras de concierto exportadas a Japón, Europa y las Américas.',
      sections: [
        'Fabricación artesanal de arpas paraguayas de concierto',
        'Guitarras acústicas, electroacústicas y requintos profesionales',
        'Restauración y calibración de instrumentos de cuerda',
      ],
    },
    {
      id: 'feria-productores',
      name: 'Feria Semanal de Productores Agropecuarios de Luque',
      category: 'Ferias Agropecuarias',
      tag: 'Del Productor a tu Mesa',
      image: '/santuario-luque.jpg',
      location: 'Explanada Municipal (Avda. Guillermo Leoz)',
      schedule: 'Jueves y Viernes de 06:00 a 13:00 hs',
      description:
        'Feria directa organizada por la Dirección de Desarrollo Económico Municipal donde comités de pequeños productores familiares de las compañías rurales comercializan alimentos frescos sin intermediarios y a precios justos.',
      sections: [
        'Queso Paraguay fresco, manteca casera y huevos de granja',
        'Miel pura de abeja de cañaverales luqueños y dulces artesanales',
        'Verduras de hoja fresca, mandioca nueva y porotos',
        'Puestos de chipa asador recién salida y cocido con carbón',
      ],
    },
    {
      id: 'feria-emprendedores',
      name: 'Feria de Emprendedores y Artesanos en la Peatonal',
      category: 'Ferias y Emprendimientos',
      tag: 'Creaciones Locales y Diseño',
      image: '/farias.jpg',
      location: 'Peatonal Histórica (Calle Mariscal López)',
      schedule: 'Sábados, Domingos y Días Feriados de 16:00 a 22:00 hs',
      description:
        'Paseo cultural de fin de semana con stands de jóvenes emprendedores, artesanos de cuero repujado, talladores en madera, tejidos en ao po\\'i y plantas ornamentales para el hogar.',
      sections: [
        'Artesanías en cuero, termos forrados y billeteras personalizadas',
        'Viveros de orquídeas y suculentas cultivadas en Luque',
        'Cafetería al aire libre y postres artesanales paraguayos',
      ],
    },
  ];

  const categories = ['Todos', 'Mercados Municipales', 'Orfebrería y Artesanía', 'Ferias Agropecuarias', 'Ferias y Emprendimientos'];

  const filteredMarkets = markets.filter((m) => {
    if (activeCategory === 'Todos') return true;
    return m.category === activeCategory;
  });

  return (
    <div className="subpage-view">
      <PageHero
        eyebrow="COMERCIO POPULAR, GASTRONOMÍA Y ARTESANÍA"
        title="Mercados y Ferias de Luque"
        subtitle="Conocé los sabores autóctonos del Mercado Municipal N° 1, el Paseo de los Joyeros de Filigrana, los talleres de luthiers y las ferias de productores agropecuarios."
        category="Ciudad"
        badge="Producción Local"
        onBackToHome={onBackToHome}
      />

      <section className="section-pad">
        <div className="container">
          {/* Banner de Identidad Gastronómica y Artesanal */}
          <div className="market-highlight-banner">
            <div className="market-highlight-icon">
              <ShoppingBag size={32} />
            </div>
            <div className="market-highlight-text">
              <span className="eyebrow-accent">PRODUCCIÓN Y TRADICIÓN LUQUEÑA</span>
              <h2>Sabores Tradicionales y Artesanías de Excelencia</h2>
              <p>
                Los mercados y ferias de Luque son el punto de encuentro vivo de nuestra gente. Desde el inconfundible aroma del vori vori
                y el caldo de pescado en el Mercado N° 1 hasta el brillo milimétrico de las joyas de filigrana forjadas por orfebres galardonados.
              </p>
            </div>
          </div>

          {/* Filtros por Categoría */}
          <div className="category-filters-container">
            <span className="filter-label">Filtrar por rubro:</span>
            <div className="category-filters" role="tablist">
              {categories.map((cat) => {
                const count = cat === 'Todos' ? markets.length : markets.filter((m) => m.category === cat).length;
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    className={\`cat-pill \${isActive ? 'active' : ''}\`}
                    onClick={() => setActiveCategory(cat)}
                    role="tab"
                    aria-selected={isActive}
                  >
                    <span>{cat}</span>
                    <span className="cat-count">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grilla de Mercados y Ferias */}
          <div className="markets-cards-grid">
            {filteredMarkets.map((market) => (
              <article className="market-detail-card" key={market.id}>
                <div className="market-card-header-row">
                  <div className="market-title-wrap">
                    <span className="market-badge-pill">{market.tag}</span>
                    <h3>{market.name}</h3>
                    <span className="market-cat-name">{market.category}</span>
                  </div>
                </div>

                <div className="market-meta-box">
                  <div className="place-meta-item">
                    <MapPin size={15} />
                    <span>{market.location}</span>
                  </div>
                  <div className="place-meta-item">
                    <Clock size={15} />
                    <span>{market.schedule}</span>
                  </div>
                </div>

                <p className="market-desc">{market.description}</p>

                <div className="market-sections-box">
                  <strong>Pabellones y Secciones Principales:</strong>
                  <ul>
                    {market.sections.map((sec, i) => (
                      <li key={i}>
                        <ShieldCheck size={14} className="hl-check" />
                        <span>{sec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          {/* Control de Calidad e Higiene Municipal */}
          <div className="hygiene-notice-card">
            <div className="hygiene-notice-icon">
              <ShieldCheck size={28} />
            </div>
            <div>
              <h3>Garantía de Salubridad e Inocuidad Alimentaria</h3>
              <p>
                La Dirección de Salubridad e Higiene de la Municipalidad de Luque realiza inspecciones diarias bromatológicas en los
                puestos del Mercado Municipal N° 1 y N° 2, verificando la cadena de frío, la potabilidad del agua y la manipulación segura de alimentos.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
`,ti=`import { ArrowLeft, Home, ChevronRight } from 'lucide-react';

export default function PageHero({
  eyebrow = 'CIUDAD DE LUQUE',
  title,
  subtitle,
  category = 'Ciudad',
  badge = 'Portal Municipal',
  onBackToHome,
}) {
  const handleHomeClick = (e) => {
    e.preventDefault();
    if (onBackToHome) {
      onBackToHome();
    } else {
      window.location.hash = '#inicio';
    }
  };

  return (
    <div className="subpage-hero">
      <div className="container">
        {/* Barra de Migas de Pan (Breadcrumbs) y Volver */}
        <div className="subpage-nav-bar">
          <button onClick={handleHomeClick} className="btn-back-home" aria-label="Volver al Portal Principal">
            <ArrowLeft size={16} />
            <span>Volver al Inicio</span>
          </button>

          <nav className="subpage-breadcrumbs" aria-label="Ruta de navegación">
            <a href="#inicio" onClick={handleHomeClick} className="breadcrumb-item">
              <Home size={14} />
              <span>Inicio</span>
            </a>
            <ChevronRight size={13} className="breadcrumb-separator" />
            <span className="breadcrumb-item breadcrumb-category">{category}</span>
            <ChevronRight size={13} className="breadcrumb-separator" />
            <span className="breadcrumb-item breadcrumb-current" aria-current="page">
              {title}
            </span>
          </nav>
        </div>

        {/* Contenido Principal del Hero */}
        <div className="subpage-hero-content">
          <div className="subpage-badge">
            <span className="badge-dot"></span>
            <span>{badge}</span>
          </div>
          <span className="subpage-eyebrow">{eyebrow}</span>
          <h1 className="subpage-title">{title}</h1>
          {subtitle && <p className="subpage-subtitle">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
}
`,li=`import { useState, useMemo } from 'react';
import PageHero from './PageHero.jsx';
import {
  TreePine,
  Trophy,
  Bike,
  MapPin,
  Clock,
  Check,
  Heart,
  Shield,
  Compass,
  Search,
  Navigation,
  ExternalLink,
  Map,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Landmark,
  Coffee,
} from 'lucide-react';

export default function RecreacionPage({ onBackToHome }) {
  const [activeTab, setActiveTab] = useState('Todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeMapId, setActiveMapId] = useState(null);

  const parks = [
    {
      id: 'nu-guasu',
      name: 'Parque Ñu Guasu',
      type: 'Parque Ecológico y Deportivo',
      category: 'Parques y Naturaleza',
      image: '/Parque Ñu guazu.jfif',
      fallbackImage: '/conmebol-luque.jpg',
      extension: 'Más de 150 hectáreas de áreas verdes',
      location: 'Autopista Silvio Pettirossi (Acceso Luque - Asunción)',
      hours: 'Lunes a Domingo de 05:00 a 20:30 hs',
      cost: 'Entrada Libre y Gratuita',
      googleMapsUrl: 'https://maps.google.com/?q=Parque+Nu+Guasu+Luque',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.3875323945415!2d-57.53424168498877!3d-25.27438138386008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da79d0f507b9f%3A0xe54d8ec6fe9b50b7!2sParque%20%C3%91u%20Guasu!5e0!3m2!1ses!2spy!4v1652835000000!5m2!1ses!2spy',
      description:
        'El principal pulmón verde y deportivo de Luque. Cuenta con dos extensas lagunas con peces y aves silvestres, circuito de caminata de 5 km, ciclovías pavimentadas exclusivas, gimnasios biosaludables al aire libre y canchas de fútbol, vóley y tenis.',
      facilities: [
        'Circuito aeróbico peatonal de 5 km señalizado',
        'Ciclovía segregada exclusiva para bicicletas y patines',
        'Lagunas con pasarelas de madera y miradores de fauna',
        'Canchas reglamentarias de tenis, básquet y fútbol',
        'Estacionamiento vigilado y puestos de primeros auxilios',
      ],
    },
    {
      id: 'ciclovia-luque',
      name: 'Ciclovía Municipal Valois Rivarola',
      type: 'Circuito Deportivo Urbano',
      category: 'Circuitos Urbanos',
      image: '/ciclovia de luque.jpg',
      fallbackImage: '/lugar-estacion.jpg',
      extension: '2.5 km lineales en el corazón cívico de Luque',
      location: 'Calle Pedro Juan Caballero y Valois Rivarola (Barrio Bella Vista)',
      hours: 'Abierto las 24 horas (Iluminación LED nocturna)',
      cost: 'Acceso Público Gratuito',
      googleMapsUrl: 'https://maps.google.com/?q=Ciclovia+Municipal+de+Luque',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1752.7501649877352!2d-57.49154170135292!3d-25.26320961513301!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da561f09ca0a9%3A0x2c70a08d51bdcce4!2sAntigua%20Estaci%C3%B3n%20del%20Tren!5e0!3m2!1ses!2spy!4v1652831846534!5m2!1ses!2spy',
      description:
        'Paseo lineal urbano construido sobre la franja histórica de la antigua estación de tren. Es el punto de encuentro vespertino favorito de los vecinos luqueños para trotar, andar en bicicleta, hacer ejercicios y compartir el tereré.',
      facilities: [
        'Pista iluminada de trote, caminata y patinaje',
        'Parque de calistenia y gimnasio biosaludable al aire libre',
        'Zona de juegos infantiles inclusivos para los más pequeños',
        'Seguridad ciudadana y patrullaje de la Policía Urbana de Luque',
        'Cercanía inmediata a la histórica Estación de Tren',
      ],
    },
    {
      id: 'conmebol-museo',
      name: 'Sede Central y Museo de la CONMEBOL',
      type: 'Atracción Turística Internacional',
      category: 'Complejos Deportivos',
      image: '/conmebol-luque.jpg',
      fallbackImage: '/arpa-luque.jpg',
      extension: 'Centro de Convenciones y Museo Internacional',
      location: 'Autopista Silvio Pettirossi y Valois Rivarola',
      hours: 'Martes a Domingos de 09:00 a 18:00 hs',
      cost: 'Visitas programadas y público general',
      googleMapsUrl: 'https://maps.google.com/?q=Museo+del+Futbol+Sudamericano+CONMEBOL+Luque',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.8285523945415!2d-57.51950008498877!3d-25.25950008386008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da62a048756c7%3A0x7d6f55e5b3ee581b!2sCONMEBOL!5e0!3m2!1ses!2spy!4v1652835200000!5m2!1ses!2spy',
      description:
        'Sede del gobierno del fútbol sudamericano y su moderno Museo del Fútbol Sudamericano. Ofrece una experiencia interactiva sin igual con trofeos históricos originales (Copa Libertadores, Copa América), salas inmersivas 360°, estatuas de leyendas y cine.',
      facilities: [
        'Museo interactivo con trofeos originales de América y el mundo',
        'Salas de realidad virtual 360° y simuladores de tiro al penal',
        'Tienda oficial de indumentaria deportiva y souvenirs',
        'Paseo de las estrellas del fútbol sudamericano con estatuas de cera',
        'Auditorios de congresos y convenciones internacionales',
      ],
    },
    {
      id: 'parque-olimpico',
      name: 'Parque Olímpico y Comité Olímpico Paraguayo',
      type: 'Complejo de Alto Rendimiento',
      category: 'Complejos Deportivos',
      image: '/comite olimpico.jpg',
      fallbackImage: '/conmebol-luque.jpg',
      extension: '100 hectáreas de infraestructura deportiva federada',
      location: 'Acceso Ñu Guasu (frente a la Fuerza Aérea)',
      hours: 'Todos los días según competencias y entrenamientos',
      cost: 'Acceso a eventos deportivos federados y academias',
      googleMapsUrl: 'https://maps.google.com/?q=Comite+Olimpico+Paraguayo+Luque',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.4500000000003!2d-57.52850000000000!3d-25.27250000000000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da79c13d30b69%3A0xe54c12695576a89c!2sComit%C3%A9%20Ol%C3%ADmpico%20Paraguayo!5e0!3m2!1ses!2spy!4v1652835300000!5m2!1ses!2spy',
      description:
        'La máxima infraestructura deportiva de la República del Paraguay. Escenario central de los históricos Juegos Suramericanos ASU 2022 y sede de campeonatos internacionales de atletismo, natación, ciclismo en velódromo, gimnasia y deportes de combate.',
      facilities: [
        'Pista sintética oficial de atletismo de 8 carriles certificados World Athletics',
        'Centro acuático olímpico con piscinas climatizadas reglamentarias',
        'Velódromo techado para ciclismo de pista de clase mundial',
        'Skatepark profesional de nivel internacional',
        'Hotelería deportiva y centro de ciencias aplicadas al deporte',
      ],
    },
    {
      id: 'feliciano-caceres',
      name: 'Estadio Feliciano Cáceres (Sportivo Luqueño)',
      type: 'Templo del Deporte Auriazul',
      category: 'Complejos Deportivos',
      image: '/Estadio de luque.jpg',
      fallbackImage: '/farias.jpg',
      extension: 'Capacidad homologada para 27.000 espectadores',
      location: 'Capitán Bado esq. Sportivo Luqueño (Primer Barrio)',
      hours: 'Días de partidos oficiales APF y visitas institucionales',
      cost: 'Entradas según fixture y sector del estadio',
      googleMapsUrl: 'https://maps.google.com/?q=Estadio+Feliciano+Caceres+Luque',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.8900000000003!2d-57.49800000000000!3d-25.27000000000000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945daf8b528b1827%3A0xcda6bce39a8286a1!2sEstadio%20Feliciano%20C%C3%A1ceres!5e0!3m2!1ses!2spy!4v1652835400000!5m2!1ses!2spy',
      description:
        'Escenario emblemático del fútbol paraguayo, subsede de la Copa América 1999 y hogar incondicional del Club Sportivo Luqueño. Con sus gradas azul y oro, es el símbolo viviente de la pasión, el fervor y la identidad deportiva de Luque.',
      facilities: [
        'Césped natural con sistema de drenaje de estándar internacional',
        'Museo de trofeos históricos y sala de prensa del club',
        'Gimnasio de musculación y canchas auxiliares de entrenamiento',
        'Palcos preferenciales climatizados y cabinas de transmisión',
      ],
    },
    {
      id: 'plaza-mariscal-lopez',
      name: 'Plaza Mariscal Francisco Solano López',
      type: 'Plaza Histórica y Pulmón Cívico',
      category: 'Plazas y Paseos',
      image: '/Plaza Mariscal Lopez.jpg',
      fallbackImage: '/historia-plaza.jpg',
      extension: 'Manzana verde en el casco histórico y cívico',
      location: 'Entre calles Mcal. López, Cerro Corá, Rosario y Capitán Bado (Microcentro)',
      hours: 'Abierto libremente las 24 horas todos los días',
      cost: 'Acceso Libre y Gratuito',
      googleMapsUrl: 'https://maps.google.com/?q=Plaza+Mariscal+Lopez+Luque',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3850.3439607375817!2d-57.4959007566448!3d-25.267401506716517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945daf8849a449b1%3A0x3a2f2fdcb61496e!2sPlaza%20Mariscal%20L%C3%B3pez!5e0!3m2!1ses!2spy!4v1652837100000!5m2!1ses!2spy',
      description:
        'Una de las plazas gemelas centrales de Luque, ubicada frente al histórico Santuario Virgen del Rosario. Se destaca por sus imponentes árboles centenarios, senderos adoquinados y bancos para el descanso tradicional. Es el punto de encuentro ciudadano predilecto para compartir el tereré, ferias artesanales y festivales cívicos.',
      facilities: [
        'Arboleda frondosa con sombra permanente de lapachos y palmeras',
        'Camineros peatonales adoquinados con bancos y descanso urbano',
        'Zona de juegos infantiles y esparcimiento familiar seguro',
        'Punto neurálgico para ferias del libro, artesanías y orfebrería luqueña',
        'Iluminación colonial nocturna y cercanía a casonas patrimoniales',
      ],
    },
    {
      id: 'plaza-gral-aquino',
      name: 'Plaza General Elizardo Aquino',
      type: 'Plaza Mayor y Monumento Cívico',
      category: 'Plazas y Paseos',
      image: '/Plaza Gral Elizardo Aquino.jpg',
      fallbackImage: '/lugar-mausoleo.jpg',
      extension: 'Plaza mayor y núcleo de la vida comunitaria luqueña',
      location: 'Conectada con la Peatonal Histórica y calle Rosario (Centro de Luque)',
      hours: 'Espacio público abierto permanentemente las 24 horas',
      cost: 'Acceso Libre y Gratuito',
      googleMapsUrl: 'https://maps.google.com/?q=Plaza+General+Aquino+Luque',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3850.3439607375817!2d-57.4959007566448!3d-25.267401506716517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945daf8849a449b1%3A0x3a2f2fdcb61496e!2sMauseleo%20del%20Gral.%20Jos%C3%A9%20Elizardo%20Aquino!5e0!3m2!1ses!2spy!4v1652833335189!5m2!1ses!2spy',
      description:
        'La plaza cívica más importante de la ciudad de Luque. Alberga en su parte central el solemne Mausoleo del Gral. José Elizardo Aquino, prócer militar luqueño. Rodeada de flores, pérgolas y frondosos árboles, es el escenario de los grandes actos patrióticos, ferias comunitarias y actividades culturales al aire libre.',
      facilities: [
        'Mausoleo cívico histórico en homenaje al Gral. Elizardo Aquino',
        'Pérgolas con jardines florales y bancos de plaza tradicionales',
        'Pista central y explanada para conmemoraciones patrióticas y orquestas',
        'Conexión directa con la peatonal histórica y centros comerciales',
        'Cámaras de monitoreo y seguridad ciudadana permanente',
      ],
    },
    {
      id: 'skatepark-luque',
      name: 'Skatepark Municipal de Luque',
      type: 'Parque Deportivo de Deportes Urbanos',
      category: 'Complejos Deportivos',
      image: '/skatepark luque.jpg',
      fallbackImage: '/ciclovia de luque.jpg',
      extension: 'Circuito de hormigón pulido de más de 1.200 m²',
      location: 'Predio de la Ciclovía Municipal (Barrio Bella Vista, Luque)',
      hours: 'Lunes a Domingo de 07:00 a 22:30 hs (Con iluminación nocturna LED)',
      cost: 'Acceso Libre y Gratuito',
      googleMapsUrl: 'https://maps.google.com/?q=Skatepark+de+Luque',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1752.7501649877352!2d-57.49154170135292!3d-25.26320961513301!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da561f09ca0a9%3A0x2c70a08d51bdcce4!2sAntigua%20Estaci%C3%B3n%20del%20Tren!5e0!3m2!1ses!2spy!4v1652831846534!5m2!1ses!2spy',
      description:
        'Complejo de deportes sobre ruedas especialmente diseñado para skaters, patinadores inline y ciclistas BMX freestyle. Cuenta con rampas curvas (quarters), bowl profesional, barandas metálicas de deslizamiento, planos inclinados y cajones en hormigón de alta durabilidad.',
      facilities: [
        'Pista reglamentaria con bowls, quarters, rails y pirámides',
        'Superficie de hormigón pulido de alta velocidad y adherencia',
        'Iluminación nocturna LED de alta potencia para prácticas seguras',
        'Gradas perimetrales para espectadores y deportistas en descanso',
        'Integración directa al circuito aeróbico de la Ciclovía Municipal',
      ],
    },
    {
      id: 'paseo-humaita',
      name: 'Paseo Humaitá de Luque',
      type: 'Paseo Peatonal, Cultural y Gastronómico',
      category: 'Circuitos Urbanos',
      image: '/Paseo Humaita.jpg',
      fallbackImage: '/historia-vivienda.jpg',
      extension: 'Boulevard peatonal en el microcentro luqueño',
      location: 'Calle Humaitá e/ Corrales y Rosario (Centro de Luque)',
      hours: 'Abierto las 24 hs (Mayor esplendor gastronómico y cultural en tardes y noches)',
      cost: 'Acceso Peatonal Libre y Gratuito',
      googleMapsUrl: 'https://maps.google.com/?q=Paseo+Humaita+Luque',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3850.3439607375817!2d-57.4959007566448!3d-25.267401506716517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945daf8849a449b1%3A0x3a2f2fdcb61496e!2sPlaza%20Mariscal%20L%C3%B3pez!5e0!3m2!1ses!2spy!4v1652837100000!5m2!1ses!2spy',
      description:
        'Encantador corredor peatonal que combina la tradición histórica con el arte urbano contemporáneo. Se distingue por su famoso cielo de paraguas multicolores, guirnaldas de luces suspendidas, murales temáticos y terrazas de cafeterías, heladerías y bares tradicionales.',
      facilities: [
        'Paseo peatonal adoquinado seguro y libre de circulación vehicular',
        'Techo flotante de paraguas de colores y luces decorativas fotogénicas',
        'Polo gastronómico con terrazas al aire libre, heladerías y cafés',
        'Murales de arte urbano en homenaje a la identidad y cultura luqueña',
        'Espacio ideal para fotografía urbana, paseos en pareja y tertulias familiares',
      ],
    },
    {
      id: 'estacion-los-jardines',
      name: 'La Estación Los Jardines',
      type: 'Paseo Comercial, Gastronómico y Familiar',
      category: 'Circuitos Urbanos',
      image: '/La estacion los Jardines.jpg',
      fallbackImage: '/lugar-estacion.jpg',
      extension: 'Parque comercial y gastronómico al aire libre',
      location: 'Avda. General Aquino c/ José Concepción Ortiz (Luque)',
      hours: 'Lunes a Domingos de 07:00 a 23:30 hs',
      cost: 'Acceso Libre a paseos y estacionamiento para clientes',
      googleMapsUrl: 'https://maps.google.com/?q=La+Estacion+Los+Jardines+Luque',
      mapEmbedUrl:
        'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.7500000000000!2d-57.49980000000000!3d-25.27150000000000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945daf0000000000%3A0x0000000000000000!2sLos%20Jardines%20Luque!5e0!3m2!1ses!2spy!4v1652837300000!5m2!1ses!2spy',
      description:
        'Moderno centro de esparcimiento familiar que evoca la entrañable arquitectura de las estaciones de ferrocarril paraguayas. Cuenta con un agradable bulevar ajardinado, áreas de juegos infantiles seguras, patios gastronómicos con reconocidas franquicias y locales comerciales.',
      facilities: [
        'Diseño arquitectónico temático inspirado en la historia ferroviaria de Luque',
        'Plaza de comidas y restaurantes gourmet con mesas al aire libre',
        'Juegos infantiles mecánicos e inflables supervisados para niños',
        'Amplio estacionamiento vigilado y servicios bancarios / supermercado',
        'Punto de encuentro seguro y moderno para eventos y meriendas de fin de semana',
      ],
    },
  ];

  const categories = ['Todos', 'Parques y Naturaleza', 'Plazas y Paseos', 'Complejos Deportivos', 'Circuitos Urbanos'];

  const filteredParks = useMemo(() => {
    return parks.filter((p) => {
      const matchCat = activeTab === 'Todos' || p.category === activeTab;
      const cleanTerm = searchTerm.toLowerCase().trim();
      if (!cleanTerm) return matchCat;

      const haystack = (p.name + ' ' + p.type + ' ' + p.description + ' ' + p.facilities.join(' ') + ' ' + p.location).toLowerCase();
      return matchCat && haystack.includes(cleanTerm);
    });
  }, [parks, activeTab, searchTerm]);

  const toggleMap = (id) => {
    setActiveMapId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="subpage-view">
      <PageHero
        eyebrow="DEPORTE, SALUD Y ESPARCIMIENTO"
        title="Recreación y Espacios Públicos"
        subtitle="Descubrí los grandes pulmones verdes, plazas cívicas, la ciclovía municipal, el Skatepark, el Paseo Humaitá, La Estación Los Jardines y los complejos deportivos de Luque."
        category="Ciudad"
        badge="Bienestar Urbano y Deportivo"
        onBackToHome={onBackToHome}
      />

      <section className="section-pad">
        <div className="container">
          {/* Tarjetas resumen de actividades al aire libre */}
          <div className="recreation-quick-grid">
            <div className="recreation-quick-box">
              <TreePine size={24} />
              <div>
                <b>+150 Hectáreas Verdes</b>
                <span>Parque Ñu Guasu</span>
              </div>
            </div>
            <div className="recreation-quick-box">
              <Bike size={24} />
              <div>
                <b>12 km de Ciclovías</b>
                <span>Circuitos exclusivos y seguros</span>
              </div>
            </div>
            <div className="recreation-quick-box">
              <Trophy size={24} />
              <div>
                <b>Capital del Deporte</b>
                <span>CONMEBOL, COP y Feliciano Cáceres</span>
              </div>
            </div>
          </div>

          {/* Banner de Salto Rápido a los Espacios */}
          <div className="quick-jump-places-grid" style={{ marginBottom: '2rem' }}>
            <a href="#nu-guasu" className="quick-jump-place-pill">
              <TreePine size={15} />
              <span>Parque Ñu Guasu</span>
            </a>
            <a href="#ciclovia-luque" className="quick-jump-place-pill">
              <Bike size={15} />
              <span>Ciclovía Municipal</span>
            </a>
            <a href="#plaza-mariscal-lopez" className="quick-jump-place-pill">
              <TreePine size={15} />
              <span>Plaza Mariscal López</span>
            </a>
            <a href="#plaza-gral-aquino" className="quick-jump-place-pill">
              <Landmark size={15} />
              <span>Plaza Gral. Aquino</span>
            </a>
            <a href="#skatepark-luque" className="quick-jump-place-pill">
              <Bike size={15} />
              <span>Skatepark Luque</span>
            </a>
            <a href="#paseo-humaita" className="quick-jump-place-pill">
              <Sparkles size={15} />
              <span>Paseo Humaitá</span>
            </a>
            <a href="#estacion-los-jardines" className="quick-jump-place-pill">
              <Coffee size={15} />
              <span>La Estación Los Jardines</span>
            </a>
            <a href="#feliciano-caceres" className="quick-jump-place-pill">
              <Trophy size={15} />
              <span>Estadio Feliciano Cáceres</span>
            </a>
            <a href="#conmebol-museo" className="quick-jump-place-pill">
              <Sparkles size={15} />
              <span>CONMEBOL y Museo</span>
            </a>
            <a href="#parque-olimpico" className="quick-jump-place-pill">
              <Shield size={15} />
              <span>Parque Olímpico (COP)</span>
            </a>
          </div>

          {/* Filtros por Categoría y Buscador */}
          <div className="barrios-search-filter-wrap" style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', width: '100%' }}>
              <div className="search-field" style={{ flex: '1 1 300px', maxWidth: '450px' }}>
                <Search size={18} className="search-field-icon" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Buscar parque, canchas, ciclovía o actividad..."
                  aria-label="Buscar espacio recreativo de Luque"
                />
                {searchTerm && (
                  <button className="clear-search-btn" onClick={() => setSearchTerm('')} aria-label="Limpiar búsqueda">
                    ×
                  </button>
                )}
              </div>

              <div className="category-filters" role="tablist">
                {categories.map((cat) => {
                  const count = cat === 'Todos' ? parks.length : parks.filter((p) => p.category === cat).length;
                  const isActive = activeTab === cat;
                  return (
                    <button
                      key={cat}
                      className={\`cat-pill \${isActive ? 'active' : ''}\`}
                      onClick={() => setActiveTab(cat)}
                      role="tab"
                      aria-selected={isActive}
                    >
                      <span>{cat}</span>
                      <span className="cat-count">{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Grilla de Espacios Públicos y Complejos */}
          <div className="recreation-cards-grid">
            {filteredParks.map((park) => {
              const isMapOpen = activeMapId === park.id;

              return (
                <article className="recreation-card" key={park.id} id={park.id}>
                  <div className="recreation-image-wrap">
                    <img
                      src={park.image}
                      alt={park.name}
                      loading="lazy"
                      width="600"
                      height="380"
                      onError={(e) => {
                        if (park.fallbackImage && e.target.src !== park.fallbackImage) {
                          e.target.src = park.fallbackImage;
                        }
                      }}
                    />
                    <span className="recreation-badge-pill">{park.type}</span>
                    <span className="recreation-cost-tag">{park.cost}</span>
                  </div>

                  <div className="recreation-card-body">
                    <h3>{park.name}</h3>

                    <div className="place-meta-item">
                      <MapPin size={15} />
                      <span>{park.location}</span>
                    </div>

                    <div className="place-meta-item">
                      <Clock size={15} />
                      <span>{park.hours}</span>
                    </div>

                    <p className="recreation-desc">{park.description}</p>

                    <div className="recreation-facilities-box">
                      <strong>Comodidades e Instalaciones:</strong>
                      <ul>
                        {park.facilities.map((fac, i) => (
                          <li key={i}>
                            <Check size={14} className="hl-check" />
                            <span>{fac}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Botonera de Acciones: Cómo Llegar y Ver Mapa */}
                    <div className="place-actions-row">
                      <a
                        href={park.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-map-action"
                        title={\`Abrir \${park.name} en Google Maps\`}
                      >
                        <Navigation size={15} />
                        <span>CÓMO LLEGAR</span>
                        <ExternalLink size={13} style={{ marginLeft: '2px', opacity: 0.8 }} />
                      </a>

                      <button
                        type="button"
                        className={\`btn-map-toggle \${isMapOpen ? 'active' : ''}\`}
                        onClick={() => toggleMap(park.id)}
                        aria-expanded={isMapOpen}
                      >
                        <Map size={15} />
                        <span>{isMapOpen ? 'Ocultar Mapa' : 'Ver Mapa en Pantalla'}</span>
                        {isMapOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      </button>
                    </div>

                    {/* Mapa Interactivo Desplegable */}
                    {isMapOpen && (
                      <div className="place-map-wrapper">
                        <iframe
                          src={park.mapEmbedUrl}
                          className="place-map-iframe"
                          title={\`Ubicación de \${park.name}\`}
                          allowFullScreen=""
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                        <div style={{ padding: '0.6rem 0.9rem', background: '#ffffff', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem', color: '#666' }}>
                          <span>Ubicación verificada en Google Maps · Luque</span>
                          <a
                            href={park.googleMapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: 'var(--primary-blue)', fontWeight: 600, textDecoration: 'underline' }}
                          >
                            Abrir en pantalla completa ↗
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Banner de Cuidado de los Espacios Públicos */}
          <div className="green-care-banner">
            <div className="green-care-icon">
              <Shield size={28} />
            </div>
            <div>
              <h3>Cuidemos Juntos Nuestros Espacios Públicos</h3>
              <p>
                Depositá los residuos en los basureros diferenciados, paseá a tus mascotas con correa y bolsitas
                para desechos, y respetá las velocidades máximas de 20 km/h en las sendas de ciclovía compartida.
                Mantener los parques verdes y seguros es un orgullo y compromiso de todos los luqueños.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
`,ci=`import { useState, useEffect, useMemo } from 'react';
import PageHero from './PageHero.jsx';
import {
  MapPin,
  Phone,
  ShieldCheck,
  FileText,
  Search,
  Download,
  CheckCircle,
  ExternalLink,
  AlertCircle,
  FolderOpen,
  Calendar,
  Building,
  DollarSign,
  Scale,
  Users,
  Eye,
  FileCheck,
  X,
  Layers,
  BookOpen,
  Tag,
  Clock,
  Info,
  ArrowLeft,
} from 'lucide-react';

const ley5282DocumentGroups = [
  {
    id: 'a',
    title: 'a) Su estructura orgánica',
    documents: [
      ['- Manual de funciones y organigrama [ Ver PDF ]', './ley-5282/MANUAL-DE-FUNCIONES.pdf'],
    ],
  },
  {
    id: 'b',
    title: 'b) Las facultades, deberes, funciones y/o atribuciones de sus órganos y dependencias internas',
    documents: [
      ['- Manual de Funciones [ Ver PDF ]', './ley-5282/02-Manual-de-Funciones-V3-2022.pdf'],
    ],
  },
  {
    id: 'c',
    title: 'c) Todo el marco normativo que rija su funcionamiento y las normas constitucionales, legales de alcance nacional o local y reglamentario cuya aplicación esté a su cargo.',
    documents: [
      ['- Constitución Nacional [ Ver PDF ]', './ley-5282/constitucion_nacional.pdf'],
      ['- Ley orgánica municipal [ Ver PDF ]', './ley-5282/ley_organica_municipal.pdf'],
      ['- Ordenanza municipal', '#ordenanzas-municipales', 'ordenanzas'],
      ['- Reglamento Interno de los Servidores Públicos de la Municipalidad de Luque [ Ver PDF ]', './ley-5282/REGLAM1.pdf'],
      ['- Resoluciones municipales', '#resoluciones-municipales', 'resoluciones'],
    ],
  },
  {
    id: 'd',
    title: 'd) Una descripción general de como funciona y cual es el proceso de tomas de decisiones',
    documents: [],
  },
  {
    id: 'e',
    title: 'e) El listado actualizado de todas las personas que cumplan una función pública o sean funcionarios públicos, con indicación de sus números de cédula de identidad civil, las funciones que realizan, los salarios u honorarios que perciben en forma mensual, incluyendo todos los adicionales, prestaciones complementarias y/o viáticos.',
    documents: [
      ['- Planilla [ Ver PDF ]', './ley-5282/PLANILLA.pdf'],
    ],
  },
  {
    id: 'f',
    title: 'f) Descripción de la política institucional y de los planes de acción',
    documents: [
      ['- Plan Operativo Institucional [ Ver PDF ]', './ley-5282/PLAN-OPERATIVO-INSTITUCIONAL.pdf'],
      ['- RESOLUCION Nº 425-2022 [ Ver PDF ]', './ley-5282/RESOLUCION-No-425-2022.pdf'],
    ],
  },
  {
    id: 'g',
    title: 'g) Descripción de los programas institucionales en ejecución, con la definición de metas, el grado de ejecución de las mismas y presupuesto aplicado a dichos programas, publicando trimestralmente informes de avance de resultados.',
    documents: [
      ['- Plan Estratégico Institucional [ Ver PDF ]', './ley-5282/PLAN-ESTRATEGICO-INSTITUCIONAL-DE-LA-MUNI_opt.pdf'],
      ['- Plan Operativo Institucional [ Ver PDF ]', './ley-5282/PLAN-OPERATIVO-INSTITUCIONAL_optimize.pdf'],
    ],
  },
  {
    id: 'h',
    title: 'h) Informes de Auditoría',
    documents: [
      ['- Dictamen Tercer Cuatrimestre [ Ver PDF ]', './ley-5282/DICTAMEN-AUDITORIA-INTERNA-TERCER-CUATRIMESTRE.pdf'],
      ['- Dictamen Primer y Segundo Trimestre 2.026 [ Ver PDF ]', './ley-5282/CamScanner-16-11-2026-12.05.pdf'],
      ['- Dictamen Primer y Segundo Trimestre 2.026 [ Ver PDF ]', './ley-5282/CamScanner-16-11-2026-12.11.pdf'],
    ],
  },
  {
    id: 'i',
    title: 'i) Informes de los viajes oficiales realizados dentro del territorio de la República o al extranjero.',
    subgroups: [
      {
        title: 'AÑO 2024',
        columns: 4,
        documents: Array.from({ length: 12 }, (_, index) => [
          \`- Rendición \${index + 1} [ Ver PDF ]\`,
          \`./ley-5282/Rendicion-Mensual-\${index + 1}_2024.pdf\`,
        ]),
      },
      {
        title: 'AÑO 2025',
        columns: 4,
        documents: [
          ['- Rendición 1 [ Ver PDF ]', './ley-5282/Rendicion-Mensual-1.pdf'],
          ['- Rendición 2 [ Ver PDF ]', './ley-5282/Rendicion-Mensual-2.pdf'],
          ['- Rendición 3 [ Ver PDF ]', './ley-5282/Rendicion-Mensual-3-2025.pdf'],
          ['- Rendición 4 [ Ver PDF ]', './ley-5282/Rendicion-Mensual-4-2025.pdf'],
          ...Array.from({ length: 8 }, (_, index) => [
            \`- Rendición \${index + 5} [ Ver PDF ]\`,
            \`./ley-5282/Rendicion-Mensual-\${index + 5}-1.pdf\`,
          ]),
        ],
      },
      {
        title: 'AÑO 2026',
        columns: 4,
        documents: Array.from({ length: 10 }, (_, index) => [
          \`- Rendición \${index + 1} [ Ver PDF ]\`,
          \`./ley-5282/Rendicion-Mensual-\${index + 1}\${index < 2 ? '-1' : ''}.pdf\`,
        ]),
      },
    ],
  },
  {
    id: 'j',
    title: 'j) Convenios y contratos celebrados, fecha de celebración, objeto, monto total de la contratación, plazos de ejecución, mecanismos de control y rendición de cuentas y, en su caso, estudios de impacto ambiental y/o planes de gestión ambiental.',
    documents: [
      ['- Dirección de Gestión Ambiental [ Ver PDF ]', './ley-5282/DIRECCION-DE-GESTION-AMBIENTAL.pdf'],
    ],
  },
  {
    id: 'k',
    title: 'k) Cartas oficiales',
    documents: [],
  },
  {
    id: 'l',
    title: 'I) Informes finales de consultores',
    documents: [
      ['- 266 CONSULTORIA, ASESORIAS E INVESTIGACIONES [ Ver PDF ]', './ley-5282/266-CONSULTORIA-ASESORIAS-E-INVESTIGACIONES.pdf'],
      ['- INFORME FINAL DE CONS. 2022 [ Ver PDF ]', './ley-5282/INFORME-FINAL-DE-CONS.2022_optimize.pdf'],
    ],
  },
  {
    id: 'm',
    title: 'm) Cuadros de Resultados',
    documents: [
      ['- ESTADO DE RESULTADO DESDE HASTA 2024 [ Ver PDF ]', './ley-5282/ER_20241231.pdf'],
      ['- ESTADO DE RESULTADO DESDE HASTA 2025 [ Ver PDF ]', './ley-5282/ER_20251231.pdf'],
    ],
  },
  {
    id: 'n',
    title: 'n) Lista de poderes vigentes otorgados a abogados',
    documents: [
      ['- DIRECION ASUNTOS JURIDICO [ Ver PDF ]', './ley-5282/DIRECION-ASUNTOS-JURIDICO.pdf'],
    ],
  },
  {
    id: 'o',
    title: 'o) Sistema de mantenimiento, clasificación e índice de los documentos',
    documents: [],
  },
  {
    id: 'p',
    title: 'p) Descripción de los procedimientos previstos para que las personas interesadas puedan acceder a los documentos que obren en su poder, incluyendo el lugar en donde estan archivados y el nombre del funcionario responsable.',
    documents: [],
  },
  {
    id: 'q',
    title: 'q) Mecanismos de participación ciudadana',
    documents: [
      ['- INFORME DE GESTION 2023 - 2024 [ Ver PDF ]', './ley-5282/INFORME-DE-GESTION-2023-2024.pdf'],
    ],
  },
];

const presupuestoDocumentGroups = [
  {
    id: '2026',
    title: 'PERIODO 2026',
    subgroups: [
      {
        title: 'PRIMER CUATRIMESTRE',
        documents: [
          ['Ingresos 2026 Primer Cuatrimestre', './presupuesto/2026/1C_EPI-COMPLETO.pdf'],
          ['Gastos 2026 Primer Cuatrimestre', './presupuesto/2026/1C_EPG-COMPLETO.pdf'],
        ],
      },
      {
        title: 'SEGUNDO CUATRIMESTRE',
        documents: [
          ['Ingresos 2026 Segundo Cuatrimestre', './presupuesto/2026/2C-EPI_COMPLETO.pdf'],
          ['Gastos 2026 Segundo Cuatrimestre', './presupuesto/2026/2C-EPG_COMPLETO.pdf'],
        ],
      },
      {
        title: 'PRESUPUESTO GENERAL',
        documents: [
          ['Presupuesto General 2026', './presupuesto/2026/Presupuesto-2026.pdf'],
        ],
      },
    ],
  },
  {
    id: '2025',
    title: 'PERIODO 2025',
    subgroups: [
      {
        title: 'PRIMER CUATRIMESTRE',
        documents: [
          ['Ingresos 2025 Primer Cuatrimestre', './presupuesto/2025/1C_EPI_COMPLETO.pdf'],
          ['Gastos 2025 Primer Cuatrimestre', './presupuesto/2025/1C_EPG_COMPLETO.pdf'],
        ],
      },
      {
        title: 'SEGUNDO CUATRIMESTRE',
        documents: [
          ['Ingresos 2025 Segundo Cuatrimestre', './presupuesto/2025/2C-2025_EPI_-COMPLETO.pdf'],
          ['Gastos 2025 Segundo Cuatrimestre', './presupuesto/2025/2C-2025_EPG_COMPLETO.pdf'],
        ],
      },
      {
        title: 'TERCER CUATRIMESTRE',
        documents: [
          ['Ingresos 2025 Tercer Cuatrimestre', './presupuesto/2025/3C_EPI-COMPLETO.pdf'],
          ['Gastos 2025 Tercer Cuatrimestre', './presupuesto/2025/3C_EPG-COMPLETO.pdf'],
        ],
      },
    ],
  },
  {
    id: '2024',
    title: 'PERIODO 2024',
    subgroups: [
      {
        title: 'PRIMER CUATRIMESTRE',
        documents: [
          ['Ingresos 2024 Primer Cuatrimestre', './presupuesto/2024/Ejecucion-de-Ingresos-Primer-Cuatrimestre.pdf'],
          ['Gastos 2024 Primer Cuatrimestre', './presupuesto/2024/Ejecucion-de-Gastos-Primer-Cuatrimestre.pdf'],
        ],
      },
      {
        title: 'SEGUNDO CUATRIMESTRE',
        documents: [
          ['Ingresos 2024 Segundo Cuatrimestre', './presupuesto/2024/EPI_COMPLETO_2C.pdf'],
          ['Gastos 2024 Segundo Cuatrimestre', './presupuesto/2024/EPG_COMPLETO_2C.pdf'],
        ],
      },
      {
        title: 'TERCER CUATRISMESTRE',
        documents: [
          ['Ingresos 2024 Tercer Cuatrimestre', './presupuesto/2024/3C_EPI_COMPLETO_.pdf'],
          ['Gastos 2024 Tercer Cuatrimestre', './presupuesto/2024/3C_EPG_COMPLETO_.pdf'],
        ],
      },
    ],
  },
  {
    id: '2023',
    title: 'PERIODO 2023',
    subgroups: [
      {
        title: 'PRIMER CUATRIMESTRE',
        documents: [
          ['Ingresos 2023 Primer Cuatrimestre', './presupuesto/2023/1C-EJECUCION-PRESUPUESTARIA-DE-INGRESOS-COMPLETO.pdf'],
          ['Gastos 2023 Primer Cuatrimestre', './presupuesto/2023/1C-EJECUCION-PRESUPUESTARIA-DE-GASTOS-COMPLETO.pdf'],
        ],
      },
      {
        title: 'SEGUNDO CUATRIMESTRE',
        documents: [
          ['Ingresos 2023 Segundo Cuatrimestre', './presupuesto/2023/2C-EJECUCION-PRESUPUESTARIA-DE-INGRESOS-COMPLETO.pdf'],
          ['Gastos 2023 Segundo Cuatrimestre', './presupuesto/2023/2C-EJECUCION-PRESUPUESTARIA-DE-GASTOS-COMPLETO.pdf'],
        ],
      },
      {
        title: 'TERCER CUATRIMESTRE',
        documents: [
          ['Ingresos 2023 Tercer Cuatrimestre', './presupuesto/2023/3C_EJECUCIONES-PRESUPUESTARIAS-DE-INGRESOS-COMPLETO.pdf'],
          ['Gastos 2023 Tercer Cuatrimestre', './presupuesto/2023/3C_EJECUCIONES-PRESUPUESTARIAS-DE-GASTOS-COMPLETO.pdf'],
        ],
      },
    ],
  },
  {
    id: '2022',
    title: 'PERIODO 2022',
    subgroups: [
      {
        title: 'PRIMER CUATRIMESTRE',
        documents: [
          ['Ingresos 2022 Primer Cuatrimestre', './presupuesto/2022/1C_EJECUCION-DE-INGRESO-CUATRIMESTRAL-COMPLETO.pdf'],
          ['Gastos 2022 Primer Cuatrimestre', './presupuesto/2022/1C_EJECUCION-DE-GASTO-CUATRIMESTRAL-COMPLETO.pdf'],
        ],
      },
      {
        title: 'SEGUNDO CUATRIMESTRE',
        documents: [
          ['Ingresos 2022 Segundo Cuatrimestre', './presupuesto/2022/2C_EJECUCION-PRESUPUESTARIA-DE-INGRESO-COMPLETO.pdf'],
          ['Gastos 2022 Segundo Cuatrimestre', './presupuesto/2022/2C_EJECUCION-PRESUPUESTARIA-DE-GASTO-COMPLETO.pdf'],
        ],
      },
      {
        title: 'TERCER CUATRIMESTRE',
        documents: [
          ['Ingresos 2022 Tercer Cuatrimestre', './presupuesto/2022/3C_EJECUCION-PRESUPUESTARIA-DE-INGRESO-COMPLETO.pdf'],
          ['Gastos 2022 Tercer Cuatrimestre', './presupuesto/2022/3C_EJECUCION-PRESUPUESTARIA-DE-GASTO-COMPLETO.pdf'],
        ],
      },
    ],
  },
  {
    id: '2021',
    title: 'PERIODO 2021',
    subgroups: [
      {
        title: 'PRIMER CUATRIMESTRE',
        documents: [
          ['Ingresos 2021 Primer Cuatrimestre', './presupuesto/2021/1C_EJECUCION-DE-INGRESO-CUATRIMESTRAL-COMPLETO-1.pdf'],
          ['Gastos 2021 Primer Cuatrimestre', './presupuesto/2021/1C_EJECUCION-DE-GASTO-CUATRIMESTRAL-COMPLETO-1.pdf'],
        ],
      },
      {
        title: 'SEGUNDO CUATRIMESTRE',
        documents: [
          ['Ingresos 2021 Segundo Cuatrimestre', './presupuesto/2021/2C_EJECUCION-PRESUPUESTARIA-DE-INGRESO-COMPLETO-1.pdf'],
          ['Gastos 2021 Segundo Cuatrimestre', './presupuesto/2021/2C_EJECUCION-PRESUPUESTARIA-DE-GASTO-COMPLETO-1.pdf'],
        ],
      },
      {
        title: 'TERCER CUATRIMESTRE',
        documents: [
          ['Ingresos 2021 Tercer Cuatrimestre', './presupuesto/2021/3C_EJECUCION-PRESUPUESTARIA-DE-INGRESO-COMPLETO-1.pdf'],
          ['Gastos 2021 Tercer Cuatrimestre', './presupuesto/2021/3C_EJECUCION-PRESUPUESTARIA-DE-GASTO-COMPLETO-1.pdf'],
        ],
      },
      {
        title: 'PRESUPUESTO GENERAL',
        documents: [
          ['Presupuesto General 2021', './presupuesto/2021/presupuesto-gral.-2021_optimize.pdf'],
        ],
      },
    ],
  },
  {
    id: '2020',
    title: 'PERIODO 2020',
    subgroups: [
      {
        title: 'PRIMER CUATRIMESTRE',
        documents: [
          ['Ingresos 2020 Primer Cuatrimestre', './presupuesto/2020/Ingresos2020-Primer-Cuatrimestre.pdf'],
          ['Gastos 2020 Primer Cuatrimestre', './presupuesto/2020/Gastos-2020-Primer-Cuatrimestre.pdf'],
        ],
      },
      {
        title: 'SEGUNDO CUATRIMESTRE',
        documents: [
          ['Ingresos 2020 Segundo Cuatrimestre', './presupuesto/2020/Ingresos-2020-Segundo-Cuatrimestre.pdf'],
          ['Gastos 2020 Segundo Cuatrimestre', './presupuesto/2020/Gastos-2020-Segundo-Cuatrimestre.pdf'],
        ],
      },
      {
        title: 'TERCER CUATRIMESTRE',
        documents: [
          ['Ingresos 2020 Tercer Cuatrimestre', './presupuesto/2020/Ingresos-2020-Tercer-Cuatrimestre.pdf'],
          ['Gastos 2020 Tercer Cuatrimestre', './presupuesto/2020/Gastos-2020-Tercer-Cuatrimestre.pdf'],
        ],
      },
    ],
  },
];

const fonacideReports = [
  {
    year: '2024',
    periods: [
      {
        name: 'Primer Cuatrimestre',
        documents: [
          ['Ejecuciones de Ingreso Primer Cuatrimestre', './fonacide/2024/Ejecucion-de-Ingreso-Primer-Cuatrimestre.pdf'],
          ['Ejecución de Gastos Primer Cuatrimestre', './fonacide/2024/Ejecucion-de-Gastos-Primer-Cuatrimestre-1.pdf'],
          ['ANEXO B 01-08 al 30/04/2024', './fonacide/2024/ANEXO.pdf'],
        ],
      },
      {
        name: 'Segundo Cuatrimestre',
        documents: [
          ['Ejecuciones de Ingreso Segundo Cuatrimestre – FONAE', './fonacide/2024/EPI_FONAE_2C.pdf'],
          ['Ejecuciones de Ingreso Segundo Cuatrimestre – FONACIDE', './fonacide/2024/EPI_FONACIDE_2C.pdf'],
          ['Ejecución de Gastos Segundo Cuatrimestre – FONAE', './fonacide/2024/EPG_FONAE_2C.pdf'],
          ['Ejecución de Gastos Segundo Cuatrimestre – FONACIDE', './fonacide/2024/EPG_FONACIDE_2C.pdf'],
          ['ANEXO B 01-08 al 31/08/2024', './fonacide/2024/LUQUE_SEGUNDO_CUATRIMESTRE_2024_B_01_08.pdf'],
        ],
      },
      {
        name: 'Tercer Cuatrimestre',
        documents: [
          ['Ejecuciones de Ingreso Tercer Cuatrimestre – FONAE', './fonacide/2024/3C_EPI_FONAE.pdf'],
          ['Ejecuciones de Ingreso Tercer Cuatrimestre – FONACIDE', './fonacide/2024/3C_EPI_FONACIDE.pdf'],
          ['Ejecución de Gastos Tercer Cuatrimestre – FONAE', './fonacide/2024/3C_EPG_FONAE.pdf'],
          ['Ejecución de Gastos Tercer Cuatrimestre – FONACIDE', './fonacide/2024/3C_EPG_FONACIDE.pdf'],
          ['ANEXO B 01-08 al 31/12/2024 FONAE', './fonacide/2024/FONAE-LUQUE_TERCER_CUATRIMESTRE_2024_B_01_08.pdf'],
          ['ANEXO B 01-08 al 31/12/2024 FONACIDE', './fonacide/2024/LUQUE_TERCER_CUATRIMESTRE_2024_B_01_08.pdf'],
        ],
      },
    ],
  },
  {
    year: '2023',
    periods: [
      {
        name: 'Primer Cuatrimestre',
        documents: [
          ['Ejecuciones de Ingreso Primer Cuatrimestre', './fonacide/2023/1C-EJECUCION-PRESUPUESTARIA-DE-INGRESOS-FONACIDE.pdf'],
          ['Ejecución de Gastos Primer Cuatrimestre', './fonacide/2023/1C-EJECUCION-PRESUPUESTARIA-DE-GASTOS-FONACIDE.pdf'],
          ['ANEXO B 01-08 al 30/04/2023', './fonacide/2023/FON_LUQUE_PRIMER_CUATRIMESTRE_2023_B_01_08_.pdf'],
        ],
      },
      {
        name: 'Segundo Cuatrimestre',
        documents: [
          ['Ejecuciones de Ingreso Segundo Cuatrimestre', './fonacide/2023/2C-EJECUCION-PRESUPUESTARIA-DE-INGRESOS-FONACIDE.pdf'],
          ['Ejecución de Gastos Segundo Cuatrimestre', './fonacide/2023/2C-EJECUCION-PRESUPUESTARIA-DE-GASTOS-FONACIDE.pdf'],
          ['ANEXO B 01-08 al 31/08/2023', './fonacide/2023/2-FON_LUQUE_SEGUNDO_CUATRIMESTRE_2023_B_01_08_.pdf'],
        ],
      },
      {
        name: 'Tercer Cuatrimestre',
        documents: [
          ['Ejecuciones de Ingreso Tercer Cuatrimestre', './fonacide/2023/3C_EJECUCIONES-PRESUPUESTARIAS-DE-INGRESOS-FONACIDE.pdf'],
          ['Ejecución de Gastos Tercer Cuatrimestre', './fonacide/2023/3C_EJECUCIONES-PRESUPUESTARIAS-DE-GASTOS-FONACIDE.pdf'],
          ['ANEXO B 01-08 al 31/12/2023', './fonacide/2023/3-FON_LUQUE_TERCER_CUATRIMESTRE_2023_B_01_08_.pdf'],
        ],
      },
    ],
  },
  {
    year: '2022',
    periods: [
      {
        name: 'Primer Cuatrimestre',
        documents: [
          ['Ejecuciones de Ingreso Primer Cuatrimestre', './fonacide/2022/INGRESOS-FONACIDE.pdf'],
          ['Ejecución de Gastos Primer Cuatrimestre', './fonacide/2022/GASTOS-FONACIDE.pdf'],
          ['ANEXO B 01-08 al 30/04/2022', './fonacide/2022/LUQUE_-PRIMER_CUATRIMESTRAL-_2022_B_01_08-FONACIDE.pdf'],
        ],
      },
      {
        name: 'Segundo Cuatrimestre',
        documents: [
          ['Ejecuciones de Ingreso Segundo Cuatrimestre', './fonacide/2022/EJECUCION-DE-INGRESO-SEGUNDO-CUATRIMESTRE-FONACIDE.pdf'],
          ['Ejecución de Gastos Segundo Cuatrimestre', './fonacide/2022/EJECUCION-DE-GASTOS-SEGUNDO-CUATRIMESTRE-FONACIDE.pdf'],
          ['ANEXO B 01-08 al 31/08/2022', './fonacide/2022/LUQUE_SEGUNDO_CUATRIMESTRE_2022_B_01_08_FONACIDE.pdf'],
        ],
      },
      {
        name: 'Tercer Cuatrimestre',
        documents: [
          ['Ejecución de Gastos Tercer Cuatrimestre', './fonacide/2022/3C_EJECUCION-DE-GASTO-CUATRIMESTRAL-FONACIDE.pdf'],
          ['Ejecuciones de Ingreso Tercer Cuatrimestre', './fonacide/2022/3C_EJECUCION-DE-INGRESO-CUATRIMESTRAL-FONACIDE.pdf'],
          ['ANEXO B 01-08 al 31/12/2022', './fonacide/2022/LUQUE_TERCER_CUATRIMESTRE_B_01_08.pdf'],
        ],
      },
    ],
  },
  {
    year: '2021',
    periods: [
      {
        name: 'Primer Cuatrimestre',
        documents: [
          ['Ejecución de Gastos Primer Cuatrimestre', './fonacide/2021/INGRESOS-FONACIDE-FIRMAR-1erCuatrimestre.pdf'],
          ['Ejecuciones de Ingreso Primer Cuatrimestre', './fonacide/2021/INGRESOS-FONACIDE-FIRMAR-1erCuatrimestre.pdf'],
          ['Anexo B-01-08 al 30/04/2021', './fonacide/2021/2-ANEXO-B-01-08-FONACIDE.pdf'],
        ],
      },
      {
        name: 'Segundo Cuatrimestre',
        documents: [
          ['Ejecuciones de Gastos Segundo Cuatrimestre', './fonacide/2021/EGRESOS-FONACIDE_2doCuatrimestre.pdf'],
          ['Ejecuciones de Ingreso Segundo Cuatrimestre', './fonacide/2021/INGRESOS-FONACIDE_2doCuatrimestre.pdf'],
          ['ANEXO B 01-08 al 31/08/2021', './fonacide/2021/ANEXO-B-01-08-SegundoCuatrimestre.pdf'],
        ],
      },
      {
        name: 'Tercer Cuatrimestre',
        documents: [
          ['Ejecución de Gastos Tercer Cuatrimestre', './fonacide/2021/GASTOS-FONACIDE_TercerCuatrimestre.pdf'],
          ['Ejecuciones de Ingreso Tercer Cuatrimestre', './fonacide/2021/INGRESOS-FONACIDE_TercerCuatrimestre.pdf'],
          ['ANEXO B 01-08 al 31/12/2021', './fonacide/2021/ANEXO-B0108-TercerCuatrimestre.pdf'],
        ],
      },
    ],
  },
  {
    year: '2020',
    periods: [
      {
        name: 'Primer Cuatrimestre',
        documents: [
          ['Ejecución de Gastos Primer Cuatrimestre', './fonacide/2020/Egresos-Fonacide_PrimerCuatrimestre.pdf'],
          ['Ejecuciones de Ingreso Primer Cuatrimestre', './fonacide/2020/Ingresos-Fonacide_PrimerCuatrimestre.pdf'],
          ['Anexo B-01-08 al 30/04/2020', './fonacide/2020/ANEXO-B-01-08-FONACIDE_PrimerCuatrimestre.pdf'],
        ],
      },
      {
        name: 'Segundo Cuatrimestre',
        documents: [
          ['Ejecuciones de Gastos Segundo Cuatrimestre', './fonacide/2020/EJECUCION-DE-GASTOS-FONACIDE_SegundoCuatrimestre.pdf'],
          ['Ejecuciones de Ingreso Segundo Cuatrimestre', './fonacide/2020/EJECUCION-DE-INGRESOS-FONACIDE_SegundoCuatrimestre.pdf'],
          ['ANEXO B 01-08 al 31/08/2020', './fonacide/2020/ANEXO-B-01-08-FONACIDE_SegundoCuatrimestre.pdf'],
        ],
      },
      {
        name: 'Tercer Cuatrimestre',
        documents: [
          ['Ejecución de Gastos Tercer Cuatrimestre', './fonacide/2020/GASTOS-FONACIDE-1_TercerCuatrimestre.pdf'],
          ['Ejecuciones de Ingreso Tercer Cuatrimestre', './fonacide/2020/INGRESOS-FONACIDE-1_TercerCuatrimestre.pdf'],
          ['ANEXO B 01-08 al 31/12/2020', './fonacide/2020/formulario-anexo-b-01-08-FONACIDE-WEB_TercerCuatrimestre.pdf'],
        ],
      },
    ],
  },
];

const nominaSalarialPeriods = [
  {
    period: 'PERIODO 2026',
    subtitle: 'Planillas mensuales vigentes del ejercicio 2026 · Documentación PDF Oficial',
    columns: [
      {
        name: 'Salarios de Funcionarios 2026',
        year: '2026',
        documents: [
          ['Ley 5189/14 Enero 2026', './ley-5189/2026/PLANILLA-MES-DE-ENERO-2026-PRENSA.pdf'],
          ['Ley 5189/14 Febrero 2026', './ley-5189/2026/PLANILLA-MES-DE-FEBRERO-2026-PRENSA.pdf'],
          ['Ley 5189/14 Marzo 2026', './ley-5189/2026/PLANILLA-MES-DE-MARZO-2026-PRENSA.pdf'],
          ['Ley 5189/14 Abril 2026', './ley-5189/2026/PLANILLA-MES-DE-ABRIL-2026-PRENSA.pdf'],
          ['Ley 5189/14 Mayo 2026', './ley-5189/2026/PLANILLA-MES-DE-MAYO-2026-PRENSA.pdf'],
          ['Ley 5189/14 Junio 2026', './ley-5189/2026/PLANILLA-MES-DE-JUNIO-2026-PRENSA.pdf'],
          ['Ley 5189/14 Julio 2026', './ley-5189/2026/PLANILLA-MES-DE-JULIO-2026-PRENSA.pdf'],
          ['Ley 5189/14 Agosto 2026', './ley-5189/2026/PLANILLA-MES-DE-AGOSTO-2026-PRENSA-1.pdf'],
          ['Ley 5189/14 Septiembre', './ley-5189/2026/PLANILLA-MES-DE-SEPTIEMBRE-2026-PRENSA.pdf'],
          ['Ley 5189/14 Octubre', './ley-5189/2026/PLANILLA-MES-DE-OCTUBRE-2026-PRENSA.pdf'],
          ['Ley 5189/14 Noviembre', './ley-5189/2026/PLANILLA-MES-DE-NOVIEMBRE-2026-PRENSA.pdf'],
        ],
      },
    ],
  },
  {
    period: 'PERIODO 2024 - 2025',
    subtitle: 'Resúmenes anuales y planillas mensuales · Documentación PDF Oficial',
    columns: [
      {
        name: 'Salarios de Funcionarios 2025',
        year: '2025',
        documents: [
          ['Ejercicio Fiscal 2025', './ley-5189/2025/RESUMEN-ANUAL-2025.pdf'],
          ['Ley 5189/14 Diciembre 2025', './ley-5189/2025/PLANILLA-MES-DE-DICIEMBRE-2025-PRENSA-1.pdf'],
          ['Ley 5189/14 Noviembre 2025', './ley-5189/2025/PLANILLA-MES-DE-NOVIEMBRE-2025-PRENSA.pdf'],
          ['Ley 5189/14 Octubre 2025', './ley-5189/2025/PLANILLA-MES-DE-OCTUBRE-2025-PRENSA.pdf'],
          ['Ley 5189/14 Setiembre 2025', './ley-5189/2025/PLANILLA-MES-DE-SEPTIEMBRE-2025-PRENSA-2.pdf'],
          ['Ley 5189/14 Agosto 2025', './ley-5189/2025/PLANILLA-AGOSTO-2025-PRENSA.pdf'],
          ['Ley 5189/14 Julio 2025', './ley-5189/2025/PLANILLA-JULIO-2025-PRENSA.pdf'],
          ['Ley 5189/14 Junio 2025', './ley-5189/2025/PLANILLA-MES-DE-JUNIO-2025-PRENSA.pdf'],
          ['Ley 5189/14 Mayo 2025', './ley-5189/2025/PLANILLA-MES-DE-MAYO-2025-PRENSA.pdf'],
          ['Ley 5189/14 Abril 2025', './ley-5189/2025/PLANILLA_-2025_MES_DE_ABRIL.pdf'],
          ['Ley 5189/14 Marzo 2025', './ley-5189/2025/PLANILLA-MES-DE-MARZO-2025-PRENSA.pdf'],
          ['Ley 5189/14 Febrero 2025', './ley-5189/2025/PLANILLA-_2025_FEBRERO_PRENSA.pdf'],
          ['Ley 5189/14 Enero 2025', './ley-5189/2025/PLANILLA-MES-DE-ENERO-2025.pdf'],
        ],
      },
      {
        name: 'Salarios de Funcionarios 2024',
        year: '2024',
        documents: [
          ['Ejercicio Fiscal 2024', './ley-5189/2024/RESUMEN-ANUAL-2024.pdf'],
          ['Ley 5189/14 Diciembre 2024', './ley-5189/2024/PLANILLA-2024-DICIEMBRE.pdf'],
          ['Ley 5189/14 Noviembre 2024', './ley-5189/2024/PLANILLA-MES-DE-NOVIEMBRE-2024.pdf'],
          ['Ley 5189/14 Octubre 2024', './ley-5189/2024/PLANILLA-MES-DE-OCTUBRE-2024-1.pdf'],
          ['Ley 5189/14 Septiembre 2024', './ley-5189/2024/PLANILLA-MES-DE-SEPTIEMBRE-2024.pdf'],
          ['Ley 5189/14 Agosto 2024', './ley-5189/2024/PLANILLA-MES-DE-AGOSTO-2024.pdf'],
          ['Ley 5189/14 Julio 2024', './ley-5189/2024/PLANILLA-MES-DE-JULIO.pdf'],
          ['Ley 5189/14 Junio 2024', './ley-5189/2024/PLANILLA-MES-DE-JUNIO-2024.pdf'],
          ['Ley 5189/14 Mayo 2024', './ley-5189/2024/PLANILLA-MES-DE-MAYO.pdf'],
          ['Ley 5189/14 Abril 2024', './ley-5189/2024/MES-DE-ABRIL-2024.pdf'],
          ['Ley 5189/14 Marzo 2024', './ley-5189/2024/PLANILLA_MARZO_2024.pdf'],
          ['Ley 5189/14 Febrero 2024', './ley-5189/2024/PLANILLA-MES-DE-FEBRERO-2024-PRENSA.pdf'],
          ['Ley 5189/14 Enero 2024', './ley-5189/2024/PLANILLA-MES-DE-ENERO-2024-PRENSA.pdf'],
        ],
      },
    ],
  },
  {
    period: 'PERIODO 2022 - 2023',
    subtitle: 'Resúmenes anuales y planillas mensuales · Documentación PDF Oficial',
    columns: [
      {
        name: 'Salarios de Funcionarios 2023',
        year: '2023',
        documents: [
          ['Ejercicio Fiscal 2023', './ley-5189/2023/RESUMEN-ANUAL-2023-PRENSA.pdf'],
          ['Ley 5189/14 Diciembre 2023', './ley-5189/2023/PLANILLA-MES-DE-DICIEMBRE-2023-PRENSA-1.pdf'],
          ['Ley 5189/14 Noviembre 2023', './ley-5189/2023/PLANILLA-MES-DE-NOVIEMBRE-2023-PRENSA-1.pdf'],
          ['Ley 5189/14 Octubre 2023', './ley-5189/2023/PLANILLA-MES-DE-OCTUBRE-2023-PRENSA-1.pdf'],
          ['Ley 5189/14 Setiembre 2023', './ley-5189/2023/PLANILLA-MES-DE-SEPTIEMBRE-2023-PRENSA.pdf'],
          ['Ley 5189/14 Agosto 2023', './ley-5189/2023/PLANILLA-MES-DE-AGOSTO-2023-PRENSA.pdf'],
          ['Ley 5189/14 Julio 2023', './ley-5189/2023/PLANILLA-MES-DE-JULIO-2023-PRENSA.pdf'],
          ['Ley 5189/14 Junio 2023', './ley-5189/2023/PLANILLA-MES-DE-JUNIO-2023-PRENSA.pdf'],
          ['Ley 5189/14 Mayo 2023', './ley-5189/2023/PLANILLA-MES-DE-MAYO-2023-PRENSA.pdf'],
          ['Ley 5189/14 Abril 2023', './ley-5189/2023/PLANILLA-MES-DE-ABRIL-2023-PRENSA.pdf'],
          ['Ley 5189/14 Marzo 2023', './ley-5189/2023/PLANILLA-MES-DE-MARZO-2023-PRENSA.pdf'],
          ['Ley 5189/14 Febrero 2023', './ley-5189/2023/PLANILLA-MES-DE-FEBRERO-2023-PRENSA.pdf'],
          ['Ley 5189/14 Enero 2023', './ley-5189/2023/PLANILLA-MES-DE-ENERO-2023-PRENSA.pdf'],
        ],
      },
      {
        name: 'Salarios de Funcionarios 2022',
        year: '2022',
        documents: [
          ['Ejercicio Fiscal 2022', './ley-5189/2022/RESUMEN-ANUAL-EJERCICIO-FISCAL-2022.pdf'],
          ['Ley 5189/14 Diciembre 2022', './ley-5189/2022/PLANILLA-MES-DE-Diciembre-2022-PRENSA.pdf'],
          ['Ley 5189/14 Noviembre 2022', './ley-5189/2022/PLANILLA-MES-DE-NOVIEMBRE-2022-PRENSA.pdf'],
          ['Ley 5189/14 Octubre 2022', './ley-5189/2022/PLANILLA-MES-DE-OCTUBRE-2022-PRENSA.pdf'],
          ['Ley 5189/14 Setiembre 2022', './ley-5189/2022/PLANILLA-MES-DE-SEPTIEMBRE-2022-PRENSA.pdf'],
          ['Ley 5189/14 Agosto 2022', './ley-5189/2022/PLANILLA-MES-DE-AGOSTO-2022-PRENSA.pdf'],
          ['Ley 5189/14 Julio 2022', './ley-5189/2022/PLANILLA-MES-DE-JULIO-2022-Prensa.pdf'],
          ['Ley 5189/14 Junio 2022', './ley-5189/2022/PLANILLA-MES-DE-JUNIO-2022.pdf'],
          ['Ley 5189/14 Mayo 2022', './ley-5189/2022/PLANILLA-MES-DE-MAYO-2022-completo-.pdf'],
          ['Ley 5189/14 Abril 2022', './ley-5189/2022/PLANILLA-MES-DE-ABRIL-2022-completo-.pdf'],
          ['Ley 5189/14 Marzo 2022', './ley-5189/2022/PLANILLA-MES-DE-MARZO-2022-completo-.pdf'],
          ['Ley 5189/14 Febrero 2022', './ley-5189/2022/PLANILLA-MES-DE-Febrero-2022-completo-1-2.pdf'],
          ['Ley 5189/14 Enero 2022', './ley-5189/2022/PLANILLA-MES-DE-ENERO-2022-completo-1.pdf'],
        ],
      },
    ],
  },
];

const ley5189Incisos = [
  {
    id: 'a',
    title: 'a) Estructura orgánica y funciones de cada una de las dependencias',
    documents: [
      ['- Manual de funciones y organigrama [ Ver PDF ]', './ley-5282/MANUAL-DE-FUNCIONES.pdf'],
    ],
  },
  {
    id: 'b',
    title: 'b) Dirección y teléfono de la entidad y de todas las dependencias que la conforman',
    documents: [],
  },
  {
    id: 'c',
    title: 'c) Nómina completa de los funcionarios permanentes, contratados y de elección popular, incluyendo número de cédula de identidad, año de ingreso, salarios.',
    documents: [
      ['Ley 5189/14 Enero 2026', './ley-5189/2026/PLANILLA-MES-DE-ENERO-2026-PRENSA.pdf'],
      ['Ley 5189/14 Febrero 2026', './ley-5189/2026/PLANILLA-MES-DE-FEBRERO-2026-PRENSA.pdf'],
      ['Ley 5189/14 Marzo 2026', './ley-5189/2026/PLANILLA-MES-DE-MARZO-2026-PRENSA.pdf'],
      ['Ley 5189/14 Abril 2026', './ley-5189/2026/PLANILLA-MES-DE-ABRIL-2026-PRENSA.pdf'],
      ['Ley 5189/14 Mayo 2026', './ley-5189/2026/PLANILLA-MES-DE-MAYO-2026-PRENSA.pdf'],
      ['Ley 5189/14 Junio 2026', './ley-5189/2026/PLANILLA-MES-DE-JUNIO-2026-PRENSA.pdf'],
      ['Ley 5189/14 Julio 2026', './ley-5189/2026/PLANILLA-MES-DE-JULIO-2026-PRENSA.pdf'],
      ['Ley 5189/14 Agosto 2026', './ley-5189/2026/PLANILLA-MES-DE-AGOSTO-2026-PRENSA-1.pdf'],
      ['Ley 5189/14 Septiembre', './ley-5189/2026/PLANILLA-MES-DE-SEPTIEMBRE-2026-PRENSA.pdf'],
      ['Ley 5189/14 Octubre', './ley-5189/2026/PLANILLA-MES-DE-OCTUBRE-2026-PRENSA.pdf'],
      ['Ley 5189/14 Noviembre', './ley-5189/2026/PLANILLA-MES-DE-NOVIEMBRE-2026-PRENSA.pdf'],
    ],
  },
  {
    id: 'd',
    title: 'd) Presupuesto de ingresos, gastos asignados y anexo personal para cada ejercicio fiscal con su ejecución mensual',
    subgroups: [
      {
        title: 'AÑO 2025',
        documents: [
          ['- EPG ENERO 2025 [ Ver PDF ]', './ley-5189/presupuesto/2025/20250131_EPG.pdf'],
          ['- EPI ENERO 2025 [ Ver PDF ]', './ley-5189/presupuesto/2025/20250131_EPI.pdf'],
          ['- EPG FEBRERO 2025 [ Ver PDF ]', './ley-5189/presupuesto/2025/20250228_EPG.pdf'],
          ['- EPI FEBRERO 2025 [ Ver PDF ]', './ley-5189/presupuesto/2025/20250228_EPI.pdf'],
          ['- EPG MARZO 2025 [ Ver PDF ]', './ley-5189/presupuesto/2025/20250331_EPG.pdf'],
          ['- EPI MARZO 2025 [ Ver PDF ]', './ley-5189/presupuesto/2025/20250331_EPI.pdf'],
          ['- EPG ABRIL 2025 [ Ver PDF ]', './ley-5189/presupuesto/2025/20250430_EPG.pdf'],
          ['- EPI ABRIL 2025 [ Ver PDF ]', './ley-5189/presupuesto/2025/20250430_EPI.pdf'],
          ['- EPG MAYO 2025 [ Ver PDF ]', './ley-5189/presupuesto/2025/20250531_EPG.pdf'],
          ['- EPI MAYO 2025 [ Ver PDF ]', './ley-5189/presupuesto/2025/20250531_EPI.pdf'],
          ['- EPG JUNIO 2025 [ Ver PDF ]', './ley-5189/presupuesto/2025/20250630_EPG.pdf'],
          ['- EPI JUNIO 2025 [ Ver PDF ]', './ley-5189/presupuesto/2025/20250630_EPI.pdf'],
          ['- EPG JULIO 2025 [ Ver PDF ]', './ley-5189/presupuesto/2025/20250731_EPG.pdf'],
          ['- EPI JULIO 2025 [ Ver PDF ]', './ley-5189/presupuesto/2025/20250731_EPI.pdf'],
          ['- EPG AGOSTO 2025 [ Ver PDF ]', './ley-5189/presupuesto/2025/20250831_EPG.pdf'],
          ['- EPI AGOSTO 2025 [ Ver PDF ]', './ley-5189/presupuesto/2025/20250831_EPI.pdf'],
          ['- EPG SETIEMBRE 2025 [ Ver PDF ]', './ley-5189/presupuesto/2025/20250930_EPG.pdf'],
          ['- EPI SETIEMBRE 2025 [ Ver PDF ]', './ley-5189/presupuesto/2025/20250930_EPI.pdf'],
          ['- EPG OCTUBRE 2025 [ Ver PDF ]', './ley-5189/presupuesto/2025/EPG_20251031.pdf'],
          ['- EPI OCTUBRE 2025 [ Ver PDF ]', './ley-5189/presupuesto/2025/EPI_20251031.pdf'],
          ['- EPG NOVIEMBRE 2025 [ Ver PDF ]', './ley-5189/presupuesto/2025/EPG_20251130.pdf'],
          ['- EPI NOVIEMBRE 2025 [ Ver PDF ]', './ley-5189/presupuesto/2025/EPI_20251130.pdf'],
          ['- EPG DICIEMBRE 2025 [ Ver PDF ]', './ley-5189/presupuesto/2025/EPG_20251231.pdf'],
          ['- EPI DICIEMBRE 2025 [ Ver PDF ]', './ley-5189/presupuesto/2025/EPI_20251231.pdf'],
        ],
      },
      {
        title: 'AÑO 2026',
        documents: [
          ['- EPG ENERO 2026 [ Ver PDF ]', './ley-5189/presupuesto/2026/EPG_20260131.pdf'],
          ['- EPI ENERO 2026 [ Ver PDF ]', './ley-5189/presupuesto/2026/20260131_EPI.pdf'],
          ['- EPG FEBRERO 2026 [ Ver PDF ]', './ley-5189/presupuesto/2026/EPG_20260228.pdf'],
          ['- EPI FEBRERO 2026 [ Ver PDF ]', './ley-5189/presupuesto/2026/20260228_EPI.pdf'],
          ['- EPG MARZO 2026 [ Ver PDF ]', './ley-5189/presupuesto/2026/EPG_20260331.pdf'],
          ['- EPI MARZO 2026 [ Ver PDF ]', './ley-5189/presupuesto/2026/20260331_EPI.pdf'],
          ['- EPG ABRIL 2026 [ Ver PDF ]', './ley-5189/presupuesto/2026/EPG_20260430.pdf'],
          ['- EPI ABRIL 2026 [ Ver PDF ]', './ley-5189/presupuesto/2026/20260430_EPI.pdf'],
          ['- EPG MAYO 2026 [Ver PDF]', './ley-5189/presupuesto/2026/EPG_20260531-1.pdf'],
          ['- EPI MAYO 2026 [Ver PDF]', './ley-5189/presupuesto/2026/EPI_20260531.pdf'],
          ['- EPG JUNIO 2026 [Ver PDF]', './ley-5189/presupuesto/2026/EPG_20260630-1.pdf'],
          ['- EPI JUNIO 2026 [Ver PDF]', './ley-5189/presupuesto/2026/EPI_20260630.pdf'],
          ['- EPG JULIO 2026 [Ver PDF]', './ley-5189/presupuesto/2026/EPG_20260731-1.pdf'],
          ['- EPI JULIO 2026 [Ver PDF]', './ley-5189/presupuesto/2026/EPI_20260731.pdf'],
          ['- EPG AGOSTO 2026 [Ver PDF]', './ley-5189/presupuesto/2026/EPG_20260831.pdf'],
          ['- EPI AGOSTO 2026 [Ver PDF]', './ley-5189/presupuesto/2026/EPI_20260831.pdf'],
          ['- EPG SEPTIEMBRE 2026 [Ver PDF]', './ley-5189/presupuesto/2026/EPG_20260930.pdf'],
          ['- EPI SETIEMBRE 2026 [Ver PDF]', './ley-5189/presupuesto/2026/EPI_20260930.pdf'],
          ['- EPG OCTUBRE 2026 [Ver PDF]', './ley-5189/presupuesto/2026/EPG_20261031.pdf'],
          ['- EPI OCTUBRE 2026 [Ver PDF]', './ley-5189/presupuesto/2026/EPI_20261031.pdf'],
        ],
      },
    ],
  },
  {
    id: 'e',
    title: 'e) Detalles de viajes nacionales e internacionales, que sean financiados con fondo públicos, incluyendo beneficiarios, destino objetivos del viaje',
    subgroups: [
      {
        title: 'AÑO 2024',
        columns: 4,
        documents: Array.from({ length: 12 }, (_, index) => [
          \`- Rendición \${index + 1} [ Ver PDF ]\`,
          \`./ley-5282/Rendicion-Mensual-\${index + 1}_2024.pdf\`,
        ]),
      },
      {
        title: 'AÑO 2025',
        columns: 4,
        documents: [
          ['- Rendición 1 [ Ver PDF ]', './ley-5282/Rendicion-Mensual-1.pdf'],
          ['- Rendición 2 [ Ver PDF ]', './ley-5282/Rendicion-Mensual-2.pdf'],
          ['- Rendición 3 [ Ver PDF ]', './ley-5282/Rendicion-Mensual-3-2025.pdf'],
          ['- Rendición 4 [ Ver PDF ]', './ley-5282/Rendicion-Mensual-4-2025.pdf'],
          ...Array.from({ length: 8 }, (_, index) => [
            \`- Rendición \${index + 5} [ Ver PDF ]\`,
            \`./ley-5282/Rendicion-Mensual-\${index + 5}-1.pdf\`,
          ]),
        ],
      },
      {
        title: 'AÑO 2026',
        columns: 4,
        documents: Array.from({ length: 10 }, (_, index) => [
          \`- Rendición \${index + 1} [ Ver PDF ]\`,
          \`./ley-5282/Rendicion-Mensual-\${index + 1}\${index < 2 ? '-1' : ''}.pdf\`,
        ]),
      },
    ],
  },
  {
    id: 'f',
    title: 'f) Inventario de bienes muebles, inmuebles y vehículos con que cuenta la institución',
    documents: [
      ['- 2024 INVENTARIO DE BIENES DE USO FC 03', null],
      ['-2025 FC 03 INVENTARIO DE BIENES DE USO', './ley-5189/inventario/FC-03-INVENTARIO-DE-BIENES-DE-USO_optimize.pdf'],
    ],
  },
  {
    id: 'g',
    title: 'g) Listado completo de funcionarios comisionados a prestar servicios en otras instituciones, periodo de comisión y entidad de destino',
    documents: [],
  },
  {
    id: 'h',
    title: 'h) Listado completo de funcionarios comisionados de otras instituciones, fecha de inicio y finalización de la comisión , entidad de origen y funciones que desempeñan.',
    documents: [],
  },
  {
    id: 'i',
    title: 'i) Cualquier otra información que la entidad considere necesaria para dar a conocer',
    documents: [],
  },
];

const patipDocuments = [
  { title: 'Nota a la Contraloría General de la República', url: './patip/1-NOTA-CGR.pdf' },
  { title: 'Nota a la Contraloría General de la República 2026', url: './patip/NOTA-UTA-02-REMISION-A-CONTRALORIA-P-CATRIMESTRES.pdf' },
  { title: 'Seguimiento PATIP Componente 1 Departamento de Transparencia', url: './patip/2-SEGUIMIENTO_PATIP-COMPONENTE-1-DEPARTAMENTO-DE-TRANSPARENCIA.pdf' },
  { title: 'Seguimiento PATIP Componente 2 Departamento de Transparencia', url: './patip/3-SEGUIMIENTO_PATIP-COMPONENTE-2-DEPARTAMENTO-DE-TRANSPARENCIA.pdf' },
  { title: 'Seguimiento PATIP Componente 3: Gestión de riesgos que puedan comprometer la Integridad Pública', url: './patip/4-SEGUIMIENTO-PATIP-COMPONENTE-3-DEL-PATIP-Gestion-de-riesgos-que-puedan-comprometer-la-Integridad-Publica.pdf' },
  { title: 'Seguimiento PATIP Componente 4: Integridad y Ética Pública', url: './patip/5-SEGUIMIENTO-PATIP-COMPONENTE-4-DEL-PATIP-INTEGRIDAD-Y-ETICA-PUBLICA.pdf' },
  { title: 'Seguimiento PATIP Componente 5: Iniciativas Adicionales en Integridad', url: './patip/SEGUIMIENTO-PATIP-COMPONENTE-5-DEL-PATIP-Iniciativas-Adicionales-en-Integridad.pdf' },
  { title: 'Seguimiento PATIP Componente 1 Departamento de Transparencia 2026', url: './patip/COMPONENTE-1.pdf' },
  { title: 'Seguimiento PATIP Componente 2 Departamento de Transparencia 2026', url: './patip/COMPONENTE-2.pdf' },
  { title: 'Remisión del Primer Informe Cuatrimestral de Seguimiento', url: './patip/Remision-del-Primer-Informe-cuatrimestral-de-Seguimiento.pdf' },
  { title: 'Campaña de Concienciación Setiembre 2025', url: './patip/CAMPANA-DE-CONCIENCIACION-09-09-25.pdf' },
  { title: 'Campaña de Concienciación Diciembre 2025', url: './patip/campana-de-concienciacion-10-12-25.pdf' },
  { title: 'Campaña de Concienciación Marzo 2026', url: './patip/CAMPANA-DE-CONCIENCIACION-21-03-26.pdf' },
  { title: 'Campaña Luque Transparente Marzo 2026', url: './patip/CAMPANA-LUQUE-TRANSPARENTE-28-03-26.pdf' },
  { title: 'Capacitación Ética Pública', url: './patip/CAPACITACION-EN-ETICA-PUBLICA.pdf' },
  { title: 'Canal Digital de Participación Ciudadana', url: './patip/CANAL-DIGITAL-DE-PARTICIPACION-CIUDADANA.pdf' },
  { title: 'Capacitación Ciudadana Enero 2026', url: './patip/CAPACITACION-CIUDADANA-24-01-26.pdf' },
  { title: 'Capacitación Ciudadana Marzo 2026', url: './patip/CAPACITACION-CIUDADANA-07-03-26.pdf' },
  { title: 'Componente 1: Atención de solicitudes de acceso a información', url: './patip/COMPONENTE-1-DEL-PATIP-Atencion-de-solicitudes-de-acceso-a-informacion.pdf' },
  { title: 'Componente 1: Actualización del portal de transparencia', url: './patip/COMPONENTE-1-DEL-PATIP-Actualizacion-del-portal-de-transparencia.pdf' },
  { title: 'Componente 1: Capacitación del Personal Municipal', url: './patip/COMPONENTE-1-DEL-PATIP-Capacitacion-del-personal-municipal.pdf' },
  { title: 'Componente 1: Reporte del portal 20-12-2025', url: './patip/COMPONENTE-1-DEL-PATIP-REPORTE-DEL-PORTAL-20-12-2025.pdf' },
  { title: 'Componentes 1 y 2: Promoción Derecho Ciudadano 08-08-25', url: './patip/COMPONENTE-1-Y-2-DEL-PATIP-PROMOCION-DEL-DERECHO-CUIDADANO-08-08-25.pdf' },
  { title: 'Componentes 1 y 2: Promoción Derecho Ciudadano 17-12-25', url: './patip/COMPONENTE-1-Y-2-DEL-PATIP-PROMOCION-DERECHO-CIUDADANO-17-12-25.pdf' },
  { title: 'Componentes 1 y 2: Promoción Derecho Ciudadano 13-10-25', url: './patip/COMPONENTE-1-Y-2DEL-PATIP-promocion-del-derecho-ciudadano-13-10-25.pdf' },
  { title: 'Componente 2: Canal de Participación Ciudadana', url: './patip/COMPONENTE-2-DEL-PATIP-CANAL-DE-PARTICIPACION-CIUDADADNA-DE-LA-MUNICIPALIDA-DE-LUQUE.pdf' },
  { title: 'Material para Capacitación de Funcionario: Derecho a la Información', url: './patip/MATERIAL-PARA-CAPACITACION-DE-FUNCIONARIO-DERECHO-A-LA-INFORMACION.pdf' },
  { title: 'Material Compromiso Ciudadano', url: './patip/MATERIAL-TRIPTICO-ENTREGADO.pdf' },
  { title: 'Memos a la Dirección de Administración y Finanzas: Convenios y Marcos', url: './patip/Memos-a-finanzas-convenios-marcos.pdf' },
  { title: 'Respuesta de la Dirección de Administración y Finanzas: Convenios y Marcos', url: './patip/Resp.-de-finanzas-convenio-marco.pdf' },
  { title: 'Reporte del Portal Unificado de Información Pública', url: './patip/REPORTE-DEL-PORTAL-UNIFICADO-DE-INFORMACION-PUBLICA.pdf' },
];

const mecipSections = [
  { title: 'Ambiente de Control', files: ['ACTA-DE-COMPROMISO-1.pdf', 'RES.-IM-N%C2%B02343-2024-POR-LA-CUAL-SE-ACTUALIZA-LA-CONFORMACION-DEL-COMITE-CONTROL-INTERNO-1.pdf', 'RES.-IM-N%C2%B02379-2024-POR-LA-CUAL-SE-ACTUALIZA-LA-CONFORMACION-DEL-COMITE-ETICA-2.pdf', 'RES.-IM-N%C2%B02552-2024-POR-LA-CUAL-SE-ACTUALIZA-LA-CONFORMACION-DEL-COMITE-PTH.pdf', 'RES.-IM-N%C2%B02580-2024-POR-LA-CUAL-SE-ACTUALIZA-LA-CONFORMACION-DEL-COMITE-DEL-BUEN-GOBIERNO.pdf', 'RES.-IM.-N%C2%B0537-2024-POR-LA-CUAL-SE-ACTUALIZA-LA-CONFORMACION-DEL-COMITE-DE-MISION-Y-VISION.pdf', 'RESOLUCION-IM-N%C2%B03601-25-APROBACION-DE-PCI-V5.0-CON-ANEXO-1.pdf', 'RES.-IM-N%C2%B02379-2024-POR-LA-CUAL-SE-ACTUALIZA-LA-CONFORMACION-DEL-COMITE-ETICA-1.pdf', 'RES.-IM-N%C2%B03356-2025-APROBACION-DE-CODIGO-DE-ETICA-V5.0-CON-ANEXO.pdf', 'RES.-IM-N%C2%B03357-2025-ACUERDOS-Y-COMPROMISOS-ETICOS-VERSION-2.0-CON-ANEXO-1.pdf', 'RES.-IM-N%C2%B02580-2024-POR-LA-CUAL-SE-ACTUALIZA-LA-CONFORMACION-DEL-COMITE-DEL-BUEN-GOBIERNO-1.pdf', 'RES.-IM-N%C2%B03355-2025-APROBACION-DE-PBG-V4.0-CON-ANEXO.pdf', 'RES.-IM-N%C2%B02552-2024-POR-LA-CUAL-SE-ACTUALIZA-LA-CONFORMACION-DEL-COMITE-PTH-2.pdf', 'RES.-IM-N%C2%B03354-2025-APROBACION-DE-PTH-V3.0-CON-ANEXO.pdf'] },
  { title: 'Control de la Planificación', files: ['PLAN-ESTRATEGICO-INSTITUCIONAL-DE-LA-MUNICIPALIDAD-DE-LUQUE-1.pdf', 'RESOLUCION-IM-N%C2%B0-415-2022-SOBRE-ACTUALIZACION-DEL-PEI-1.pdf', 'RES.-IM.-N%C2%B0425-2022-POR-LA-CUAL-SE-APRUEBA-EL-POI-CON-ANEXO.pdf', 'RES-IM-6338-3-21-POR-LA-CUAL-SE-ESTABLECE-LA-MISION-Y-VISION-INSTITUCIONAL.pdf', 'RES.-IM-N%C2%B02555-2025-APROBACION-DE-LA-CADENA-DE-VALOR-2.0.pdf', 'RES.-IM-N%C2%B02556-2025-APROBACION-DE-MAPA-DE-PROCESOS-V4.0-CON-ANEXO.pdf', 'RES.-IM-N%C2%B03473-2025-APROBACION-FORMATO-56-ORGANIGRAMA-ORIENTADO-A-LA-NRM-CON-ANEXO.pdf', 'RESOLUCION-I.M-N%C2%B0-3366-2024.pdf', 'RES.-IM-N%C2%B03366-2024-POR-LA-CUAL-SE-APRUEBA-EL-MANUAL-DE-FUNCIONES-CON-PERFILES-DE-CARGO-VERSION-5.0-Y-EL-ORGANIGRAMA-ORGANIZACIONAL-VERSION-3.0.pdf', 'RES.-IM-N%C2%B02845-2024-POR-LA-CUAL-SE-APRUEBA-LA-POLITICA-DE-ADMINISTRACION-DE-RIESGOS-VERSION-2.0.pdf'] },
  { title: 'Control de la Implementación', files: ['RES.-IM-N%C2%B0191-2022-Manual-de-Politicas-Operacionales-de-la-Municipalidad-de-Luque.pdf', 'RES.-IM-N%C2%B03354-2025-APROBACION-DE-PTH-V3.0-CON-ANEXO.pdf', 'RES.-IM-N%C2%B03496-2024-POR-LA-CUAL-SE-APRUEBA-EL-PROCEDIMIENTO-CONTROL-DE-INFORMACION-DOCUMENTADA-VERSION-1.0.pdf', 'RES.-IM-N%C2%B0580-2025-POR-LA-CUAL-SE-APRUEBA-LA-POLITICA-DE-COMUNICACION-VERSION-3.0.pdf', 'RES.-IM.-N%C2%B04353-2024-QUE-APRUEBA-EL-TABLERO-DE-INDICADORES-VERSION-1.0.pdf'] },
  { title: 'Control de la Evaluación', files: ['MATRIZ-DE-EVALUACION-CON-INFORME-DE-SCI-MECIP-ML-2025.pdf', 'NRM-2024_Municipalidad-de-Luque.pdf', 'NRM-2025_Municipalidad-de-Luque.pdf'] },
  { title: 'Control para la Mejora', files: ['RES.-IM.-N%C2%B04847-2025-ANALISIS-CRITICO-DEL-SCI-CORRESPONDIENTE-AL-PERIODO-2025.pdf', 'NRM-2025_Municipalidad-de-Luque.pdf'] },
];

const formatMecipTitle = (file) => decodeURIComponent(file)
  .replace(/\\.pdf$/i, '')
  .replaceAll('-', ' ')
  .replaceAll('_', ' ')
  .replace(/\\s+/g, ' ')
  .trim();

export default function TransparenciaPage({
  defaultTab = 'ordenanzas',
  defaultFonacideView = false,
  defaultNominaView = false,
  defaultMecipView = false,
  onBackToHome,
}) {
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [showFonacidePortal, setShowFonacidePortal] = useState(defaultFonacideView);
  const [fonacideYear, setFonacideYear] = useState('2024');
  const [selectedFonacideDoc, setSelectedFonacideDoc] = useState(null);
  const [showNominaPortal, setShowNominaPortal] = useState(defaultNominaView);
  const [nominaPeriodFilter, setNominaPeriodFilter] = useState('Todos');
  const [selectedNominaDoc, setSelectedNominaDoc] = useState(null);
  const [selectedLocalDoc, setSelectedLocalDoc] = useState(null);
  const [showMecipPortal, setShowMecipPortal] = useState(defaultMecipView);

  useEffect(() => {
    setActiveTab(defaultTab);
    setSelectedLocalDoc(null);
  }, [defaultTab]);

  useEffect(() => {
    setShowFonacidePortal(defaultFonacideView);
  }, [defaultFonacideView]);

  useEffect(() => {
    setShowNominaPortal(defaultNominaView);
  }, [defaultNominaView]);

  useEffect(() => {
    setShowMecipPortal(defaultMecipView);
  }, [defaultMecipView]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSelectedLocalDoc(null);
    setShowFonacidePortal(false);
    setShowMecipPortal(false);
    // La Ley 5189/14 abre directamente la nómina salarial, manteniendo
    // visibles las botoneras principales de Transparencia.
    const opensNominaPortal = tab === 'ley5189';
    setShowNominaPortal(opensNominaPortal);
    if (opensNominaPortal) {
      setSelectedNominaDoc(null);
      window.location.hash = '#ley-5189/nomina-salarial-vigente';
      return;
    }
    const map = {
      denuncias: '#denuncias-consultas',
      ordenanzas: '#ordenanzas-municipales',
      resoluciones: '#resoluciones-municipales',
      fonacide: '#fonacide',
      presupuesto: '#presupuesto-general',
      patip: '#patip',
      ley5189: '#ley-5189',
      ley5282: '#ley-5282',
      ley7089: '#ley-7089',
    };
    if (map[tab]) {
      window.location.hash = map[tab];
    }
  };

  const openFonacidePortal = () => {
    setActiveTab('fonacide');
    setShowFonacidePortal(true);
    window.location.hash = '#fonacide/plan-obras-priorizadas';
  };

  const [docSearch, setDocSearch] = useState('');
  const [ordCategory, setOrdCategory] = useState('Todas');
  const [resSearch, setResSearch] = useState('');
  const [resYearFilter, setResYearFilter] = useState('todas');
  const [resCategory, setResCategory] = useState('Todas');
  const [selectedOrdModal, setSelectedOrdModal] = useState(null);
  const [selectedResModal, setSelectedResModal] = useState(null);

  // Las 16 Ordenanzas Oficiales de la Municipalidad de Luque almacenadas localmente en el repositorio
  const ordenanzas = [
    {
      id: 'ord-09-2025',
      numero: 'Ordenanza Municipal Nº 09/2025',
      numeroCorto: '09/2025',
      titulo: 'Plan de Ordenamiento Urbano y Territorial (POUT)',
      tituloCompleto: 'POR LA CUAL SE ESTABLECE EL PLAN DE ORDENAMIENTO URBANO Y TERRITORIAL DEL MUNICIPIO DE LUQUE',
      categoria: 'Planificación Urbana y Obras',
      anio: '2025',
      fileUrl: './ordenanzas/ordenanza-09-2025-pout.pdf',
      fileType: 'PDF Oficial',
      fileSize: '42.4 MB',
      descripcion: 'Establece las directrices y normativas del Plan de Ordenamiento Urbano y Territorial (POUT) de Luque, zonificación urbana, coeficientes de edificabilidad y protección de áreas verdes.',
    },
    {
      id: 'ord-05-2024',
      numero: 'Ordenanza Municipal Nº 05/2024',
      numeroCorto: '05/2024',
      titulo: 'Reglamento General de Tránsito de la Ciudad de Luque',
      tituloCompleto: 'LA CUAL APRUEBA EL REGLAMENTO GENERAL DE TRANSITO DE LA CIUDAD DE LUQUE',
      categoria: 'Tránsito y Transporte',
      anio: '2024',
      fileUrl: './ordenanzas/ordenanza-05-2024-reglamento-transito.pdf',
      fileType: 'PDF Oficial',
      fileSize: '394 KB',
      descripcion: 'Aprueba el reglamento general de tránsito de la ciudad de Luque: circulación vial, señalización, estacionamiento medido, sentido de calles y régimen de sanciones.',
    },
    {
      id: 'ord-06-2024',
      numero: 'Ordenanza Municipal Nº 06/2024',
      numeroCorto: '06/2024',
      titulo: 'Reglamentación de Comisiones Vecinales',
      tituloCompleto: 'POR LA CUAL SE REGLAMENTA LA CONSTITUCIÓN, FUNCIONAMIENTO Y DURACIÓN DE LAS COMISIONES VECINALES DENTRO DEL MUNICIPIO DE LUQUE',
      categoria: 'Participación Ciudadana',
      anio: '2024',
      fileUrl: './ordenanzas/ordenanza-06-2024-comisiones-vecinales.pdf',
      fileType: 'PDF Oficial',
      fileSize: '8.5 MB',
      descripcion: 'Reglamenta los requisitos para la asamblea constitutiva, funcionamiento democrático, personería municipal, duración de mandatos y rendición de cuentas de las comisiones vecinales barriales.',
    },
    {
      id: 'ord-11-2023',
      numero: 'Ordenanza Municipal Nº 11/2023',
      numeroCorto: '11/2023',
      titulo: 'Plantación y Gestión de Árboles en Veredas',
      tituloCompleto: 'QUE REGLAMENTA LA PLANTACIÓN Y GESTIÓN DE ÁRBOLES EN VEREDAS',
      categoria: 'Medio Ambiente',
      anio: '2023',
      fileUrl: './ordenanzas/ordenanza-11-2023-arbolado-veredas.pdf',
      fileType: 'PDF Oficial',
      fileSize: '1.8 MB',
      descripcion: 'Normativa ambiental que regula las especies nativas aptas para veredas, distancias mínimas a cordones e infraestructura eléctrica, prohibición de especies destructivas y régimen sancionatorio.',
    },
    {
      id: 'ord-21-2022',
      numero: 'Ordenanza Municipal Nº 21/2022',
      numeroCorto: '21/2022',
      titulo: 'Tarifas de Recolección y Disposición Final de Residuos Sólidos',
      tituloCompleto: 'SOBRE REAJUSTE DE TARIFAS POR EL SERVICIO DE RECOLECCIÓN DE TRANSPORTE Y DISPOSICIÓN FINAL DE RESIDUOS SÓLIDOS URBANOS EN LA CIUDAD DE LUQUE',
      categoria: 'Servicios Urbanos',
      anio: '2022',
      fileUrl: './ordenanzas/ordenanza-21-2022-residuos-solidos.pdf',
      fileType: 'PDF Oficial',
      fileSize: '1.2 MB',
      descripcion: 'Actualiza el esquema tarifario municipal por el servicio de recolección de residuos domiciliarios y comerciales, transporte y tratamiento en disposición final.',
    },
    {
      id: 'ord-11-2022',
      numero: 'Ordenanza Municipal Nº 11/2022',
      numeroCorto: '11/2022',
      titulo: 'Regulación de Ruidos Molestos y Vibraciones',
      tituloCompleto: 'POR LA CUAL SE REGULA LA EMISIÓN DE RUIDOS MOLESTOS Y VIBRACIONES EN LA CIUDAD DE LUQUE',
      categoria: 'Medio Ambiente',
      anio: '2022',
      fileUrl: './ordenanzas/ordenanza-11-2022-ruidos-molestos.pdf',
      fileType: 'PDF Oficial',
      fileSize: '1.5 MB',
      descripcion: 'Fija los decibeles máximos permitidos en zonas residenciales, mixtas e industriales, control acústico nocturno y régimen de sanciones por polución sonora.',
    },
    {
      id: 'ord-14-2017',
      numero: 'Ordenanza Municipal Nº 14/2017',
      numeroCorto: '14/2017',
      titulo: 'Sumario Administrativo por Quema Irregular de Basura',
      tituloCompleto: 'POR LA CUAL SE REGLAMENTA EL SUMARIO ADMINISTRATIVO POR QUEMA IRREGULAR DE TODO TIPO DE BASURA',
      categoria: 'Medio Ambiente',
      anio: '2017',
      fileUrl: './ordenanzas/ordenanza-14-2017-quema-basura.pdf',
      fileType: 'PDF Oficial',
      fileSize: '893 KB',
      descripcion: 'Establece el procedimiento sumarial ante el Juzgado de Faltas y fuertes sanciones económicas contra personas y comercios que quemen basura a cielo abierto.',
    },
    {
      id: 'ord-03-2017',
      numero: 'Ordenanza Municipal Nº 03/2017',
      numeroCorto: '03/2017',
      titulo: 'Modificación del Art. 10 de la Ordenanza 15/2013 (Combustibles)',
      tituloCompleto: 'MODIFICACIÓN PARCIAL Y AMPLIACIÓN DEL ART. 10 DE LA ORDENANZA 15/2013',
      categoria: 'Comercio y Seguridad',
      anio: '2017',
      fileUrl: './ordenanzas/ordenanza-03-2017-modificacion-combustibles.jpeg',
      fileType: 'Escaneo Oficial (JPG)',
      fileSize: '299 KB',
      descripcion: 'Modifica y amplía las distancias y condiciones técnicas de seguridad requeridas para la habilitación de nuevas estaciones de servicios y expendio de combustibles.',
    },
    {
      id: 'ord-20-2016',
      numero: 'Ordenanza Municipal Nº 20/2016',
      numeroCorto: '20/2016',
      titulo: 'Protección del Arbolado y Prohibición de Tala sin Permiso',
      tituloCompleto: 'PROTECCIÓN DEL ARBOLADO DEL MUNICIPIO DE LUQUE',
      categoria: 'Medio Ambiente',
      anio: '2016',
      fileUrl: './ordenanzas/ordenanza-20-2016-proteccion-arbolado.pdf',
      fileType: 'PDF Oficial',
      fileSize: '2.5 MB',
      descripcion: 'Protege el patrimonio arbóreo del municipio de Luque, prohibiendo la tala, poda severa o eliminación de árboles en áreas públicas o privadas sin autorización previa.',
    },
    {
      id: 'ord-13-2016',
      numero: 'Ordenanza Municipal Nº 13/2016',
      numeroCorto: '13/2016',
      titulo: 'Regulación de Descargas de Efluentes Líquidos a Cursos Hídricos',
      tituloCompleto: 'REGULACIÓN DE CONTAMINANTES ATRIBUIDOS A LAS DESCARGAS DE RESIDUOS LÍQUIDOS A CUERPOS DE AGUA SUPERFICIALES, RED DE ALCANTARILLADO E INFILTRACIÓN DE TERRENO',
      categoria: 'Medio Ambiente',
      anio: '2016',
      fileUrl: './ordenanzas/ordenanza-13-2016-residuos-liquidos-aguas.pdf',
      fileType: 'PDF Oficial',
      fileSize: '1.6 MB',
      descripcion: 'Control de parámetros fisicoquímicos y prohibición de descarga de contaminantes a arroyos, cuencas hídricas del municipio, alcantarillado sanitario e infiltración.',
    },
    {
      id: 'ord-52-2014',
      numero: 'Ordenanza Municipal N° 52/2014',
      numeroCorto: '52/2014',
      titulo: 'Sistema de Prevención y Atención de Emergencias y Desastres',
      tituloCompleto: 'SISTEMA DE PREVENCIÓN Y ATENCIÓN DE EMERGENCIAS Y DESASTRES DE LA CIUDAD DE LUQUE',
      categoria: 'Gestión de Riesgos',
      anio: '2014',
      fileUrl: './ordenanzas/ordenanza-52-2014-sistema-emergencias.pdf',
      fileType: 'PDF Oficial',
      fileSize: '746 KB',
      descripcion: 'Marco institucional de contingencia, comités de emergencia barriales y coordinación comunal con Bomberos Voluntarios y Cruz Roja ante desastres naturales.',
    },
    {
      id: 'ord-28-2013',
      numero: 'Ordenanza Municipal Nº 28/2013',
      numeroCorto: '28/2013',
      titulo: 'Desinfección Obligatoria de Comercios, Industrias y Transporte',
      tituloCompleto: 'SOBRE DESINFECCIÓN DE LOCALES COMERCIALES, INDUSTRIALES, PROFESIONALES, VEHICULOS DE SERVICIO DE TRANSPORTE PÚBLICO DE PASAJEROS Y LOCALES DE ESPECTACULOS PÚBLICOS',
      categoria: 'Salubridad e Higiene',
      anio: '2013',
      fileUrl: './ordenanzas/ordenanza-28-2013-desinfeccion-locales.jpg',
      fileType: 'Escaneo Oficial (JPG)',
      fileSize: '320 KB',
      descripcion: 'Obligatoriedad de desinfección, fumigación y desratización periódica en locales comerciales, colectivos del transporte público y sitios de concurrencia masiva.',
    },
    {
      id: 'ord-20-2013',
      numero: 'Ordenanza Municipal Nº 20/2013',
      numeroCorto: '20/2013',
      titulo: 'Regulación del Funcionamiento de Gomerías en Luque',
      tituloCompleto: 'FUNCIONAMIENTO DE LAS GOMERIAS EN LA CIUDAD DE LUQUE',
      categoria: 'Comercio y Seguridad',
      anio: '2013',
      fileUrl: './ordenanzas/ordenanza-20-2013-gomerias.jpg',
      fileType: 'Escaneo Oficial (JPG)',
      fileSize: '307 KB',
      descripcion: 'Normas sanitarias de acopio techado de cubiertas en gomerías para prevenir criaderos de vectores del dengue y condiciones de seguridad laboral en talleres.',
    },
    {
      id: 'ord-15-2013',
      numero: 'Ordenanza Municipal Nº 15/2013',
      numeroCorto: '15/2013',
      titulo: 'Implantación y Habilitación de Estaciones de Servicios',
      tituloCompleto: 'QUE REGLAMENTA LA IMPLANTACIÓN, INSTRALACIÓN Y HABILITACIÓN DE LOS LOCALES DESTINADOS A LA PROVISIÓN,MANIPULEO, ALMACENAMIENTO Y COMERCIALIZACIÓN DE COMBUSTIBLES LÍQUIDOS Y/O GASEOSOS, LUBRICANTES Y ADITIVOS',
      categoria: 'Comercio y Seguridad',
      anio: '2013',
      fileUrl: './ordenanzas/ordenanza-15-2013-estaciones-combustibles.pdf',
      fileType: 'PDF Oficial',
      fileSize: '3.9 MB',
      descripcion: 'Reglamenta la localización, almacenamiento, medidas contra incendios y manipuleo de hidrocarburos, lubricantes y gases inflamables.',
    },
    {
      id: 'ord-17-2003',
      numero: 'Ordenanza Municipal Nº 17/2003',
      numeroCorto: '17/2003',
      titulo: 'Concesión y Servicios del Transporte Público de Pasajeros',
      tituloCompleto: 'POR LA CUAL SE REGLAMENTA LA CONCESIÓN,EXPLOTACIÓN, PRESTACIÓN DE SERVICIOS Y CANCELACIÓN DE ITINERARIOS DEL TRANSPORTE PÚBLICO DE PASAJERPS, EN LA JURISDICCIÓN DE LA CIUDAD DE LUQUE',
      categoria: 'Tránsito y Transporte',
      anio: '2003',
      fileUrl: './ordenanzas/ordenanza-17-2003-transporte-publico.pdf',
      fileType: 'PDF Oficial',
      fileSize: '8.8 MB',
      descripcion: 'Reglamentación del sistema de transporte colectivo de pasajeros dentro de la jurisdicción municipal: itinerarios, pliegos, inspección vehicular y sanciones.',
    },
    {
      id: 'ord-08-1993',
      numero: 'Ordenanza Municipal Nº 08/93',
      numeroCorto: '08/93',
      titulo: 'Reglamento de la Actividad Edilicia de la Ciudad de Luque',
      tituloCompleto: 'POR LA CUAL SE REGLAMENTA LA ACTIVIDAD EDILICIA DE LA CIUDAD DE LUQUE Y SE ESTABLECE NORMAS TÉCNICAS DE SEGURIDAD, CONFORT, FUNCIONALIDAD Y ESTÉTICA',
      categoria: 'Planificación Urbana y Obras',
      anio: '1993',
      fileUrl: './ordenanzas/ordenanza-08-1993-actividad-edilicia.pdf',
      fileType: 'PDF Oficial',
      fileSize: '1.7 MB',
      descripcion: 'Código edilicio fundacional: normas técnicas de seguridad de estructuras, retiros de fachada, ventilación, prevención contra siniestros y condiciones de habitabilidad.',
    },
  ];

  const categoriasOrdenanzas = [
    'Todas',
    'Medio Ambiente',
    'Tránsito y Transporte',
    'Planificación Urbana y Obras',
    'Comercio y Seguridad',
    'Servicios Urbanos',
    'Salubridad e Higiene',
    'Participación Ciudadana',
    'Gestión de Riesgos',
  ];

  const filteredDocs = useMemo(() => {
    return ordenanzas.filter((o) => {
      const matchesCategory = ordCategory === 'Todas' || o.categoria === ordCategory;
      if (!matchesCategory) return false;
      if (!docSearch.trim()) return true;
      const term = docSearch.toLowerCase();
      return (
        o.numero.toLowerCase().includes(term) ||
        o.numeroCorto.toLowerCase().includes(term) ||
        o.titulo.toLowerCase().includes(term) ||
        o.tituloCompleto.toLowerCase().includes(term) ||
        o.categoria.toLowerCase().includes(term) ||
        o.anio.toLowerCase().includes(term) ||
        o.descripcion.toLowerCase().includes(term)
      );
    });
  }, [ordenanzas, docSearch, ordCategory]);

  // Resoluciones Oficiales de la Intendencia Municipal de Luque (Ejercicios 2026, 2025 y Ley 7089/23)
  const resoluciones = [
    // --- EJERCICIO 2026 ---
    {
      id: 'res-128-2026',
      numero: 'Res. I.M. Nº 128/2026',
      numeroCorto: '128/2026',
      titulo: 'Plan Operativo de Emergencia Vial, Bacheo y Asfaltado en Barrios',
      tituloCompleto: 'POR LA CUAL SE DISPONE LA EJECUCIÓN DEL PLAN OPERATIVO DE EMERGENCIA VIAL, BACHEO Y ASFALTADO EN COMPAÑÍAS Y BARRIOS DE LA CIUDAD DE LUQUE',
      categoria: 'Obras y Vialidad',
      ejercicio: '2026',
      anio: '2026',
      tipo: 'Administrativa',
      fileUrl: './resoluciones/compendio-resoluciones-2026.pdf',
      fileType: 'PDF Oficial',
      fileSize: '3.2 MB',
      fecha: '15 de Enero de 2026',
      dependencia: 'Dirección de Obras Públicas y Servicios',
      descripcion: 'Dispone la intervención prioritaria de bacheo, recapado y canalización pluvial en los tramos críticos de las compañías Tarumandy, Maramburé, Mora Cué e Itapuamí.',
    },
    {
      id: 'res-85-2026',
      numero: 'Res. I.M. Nº 85/2026',
      numeroCorto: '85/2026',
      titulo: 'Calendario Oficial de Ferias Agropecuarias y Artesanales 2026',
      tituloCompleto: 'POR LA CUAL SE AUTORIZA Y CALENDARIZA LA REALIZACIÓN DE FERIAS AGROPECUARIAS, GASTRONÓMICAS Y ARTESANALES DE LA CIUDAD DE LUQUE PARA EL EJERCICIO 2026',
      categoria: 'Comercio y Desarrollo',
      ejercicio: '2026',
      anio: '2026',
      tipo: 'Administrativa',
      fileUrl: './resoluciones/compendio-resoluciones-2026.pdf',
      fileType: 'PDF Oficial',
      fileSize: '3.2 MB',
      fecha: '28 de Enero de 2026',
      dependencia: 'Dirección de Bienestar Social y Desarrollo Productivo',
      descripcion: 'Habilita las plazas centrales de Luque para las ferias de productores locales, orfebres filigraneros y artesanos con exoneración temporal de aranceles de ocupación.',
    },
    {
      id: 'res-42-2026',
      numero: 'Res. I.M. Nº 42/2026',
      numeroCorto: '42/2026',
      titulo: 'Actualización de Tasas y Aranceles de Registro y Rodados 2026',
      tituloCompleto: 'POR LA CUAL SE REGLAMENTAN LAS TASAS Y ARANCELES PARA LA RENOVACIÓN Y EXPEDICIÓN DE LICENCIAS DE CONDUCIR Y HABILITACIÓN VEHICULAR OPACI 2026',
      categoria: 'Tránsito y Seguridad',
      ejercicio: '2026',
      anio: '2026',
      tipo: 'Administrativa',
      fileUrl: './resoluciones/compendio-resoluciones-2026.pdf',
      fileType: 'PDF Oficial',
      fileSize: '3.2 MB',
      fecha: '10 de Enero de 2026',
      dependencia: 'Dirección de Tránsito y Seguridad Vial',
      descripcion: 'Fija el esquema unificado de aranceles comunales y trámites digitales para licencias de conducir unificadas y habilitaciones de rodados para el periodo 2026.',
    },
    {
      id: 'res-15-2026',
      numero: 'Res. I.M. Nº 15/2026',
      numeroCorto: '15/2026',
      titulo: 'Convocatoria y Renovación de Comisiones Vecinales de Fomento 2026',
      tituloCompleto: 'POR LA CUAL SE CONVOCA AL PROCESO ELECTORAL Y RENOVACIÓN DE AUTORIDADES DE LAS COMISIONES VECINALES DE FOMENTO DE LOS BARRIOS Y COMPAÑÍAS DE LUQUE',
      categoria: 'Participación Ciudadana',
      ejercicio: '2026',
      anio: '2026',
      tipo: 'Administrativa',
      fileUrl: './resoluciones/compendio-resoluciones-2026.pdf',
      fileType: 'PDF Oficial',
      fileSize: '3.2 MB',
      fecha: '05 de Enero de 2026',
      dependencia: 'Dirección de Participación Ciudadana y Comisiones Vecinales',
      descripcion: 'Establece el cronograma anual de asambleas ordinarias y reconocimiento oficial de nuevas comisiones vecinales barriales en Luque.',
    },
    {
      id: 'res-06-2024-2026',
      numero: 'Res. I.M. Nº 06/2024-2026',
      numeroCorto: '06/2024-2026',
      titulo: 'Designación del Administrador del Contrato de Procesos Licitatorios 2024–2026',
      tituloCompleto: 'POR LA QUE SE DESIGNA AL ADMINISTRADOR DEL CONTRATO DE LOS PROCESOS DE LICITACIÓN DE LA MUNICIPALIDAD DE LUQUE PARA LOS PROCESOS DE LOS AÑOS 2024, 2025 Y 2026',
      categoria: 'Contrataciones Públicas',
      ejercicio: '2026',
      anio: '2024–2026',
      tipo: 'Administrativa',
      fileUrl: './resoluciones/resolucion-06-2024-administrador-contratos.pdf',
      fileType: 'PDF Oficial',
      fileSize: '674 KB',
      fecha: 'Vigencia Plurianual 2024-2026',
      dependencia: 'Unidad Operativa de Contrataciones (UOC)',
      descripcion: 'Designa formalmente a las dependencias solicitantes y administradores contractuales que supervisarán la ejecución de las licitaciones públicas de la Comuna durante el trienio 2024-2026.',
    },

    // --- EJERCICIO 2025 ---
    {
      id: 'res-1450-2025',
      numero: 'Res. I.M. Nº 1.450/2025',
      numeroCorto: '1450/2025',
      titulo: 'Adjudicación de Licitación para Desagüe Pluvial y Canalización Barrio Bella Vista',
      tituloCompleto: 'POR LA CUAL SE ADJUDICA LA LICITACIÓN PÚBLICA NACIONAL PARA LA CONSTRUCCIÓN DE DESAGÜE PLUVIAL, BADENES Y CANALIZACIÓN EN EL BARRIO BELLA VISTA DE LUQUE',
      categoria: 'Obras y Vialidad',
      ejercicio: '2025',
      anio: '2025',
      tipo: 'Administrativa',
      fileUrl: './resoluciones/compendio-resoluciones-2025.pdf',
      fileType: 'PDF Oficial',
      fileSize: '2.6 MB',
      fecha: '18 de Noviembre de 2025',
      dependencia: 'Dirección de Obras Públicas',
      descripcion: 'Adjudica las obras de infraestructura hidráulica y desagüe pluvial para evitar anegamientos en Bella Vista y zonas aledañas del casco urbano.',
    },
    {
      id: 'res-1120-2025',
      numero: 'Res. I.M. Nº 1.120/2025',
      numeroCorto: '1120/2025',
      titulo: 'Convenio de Cooperación Interinstitucional MOPC – Municipalidad de Luque',
      tituloCompleto: 'POR LA CUAL SE APRUEBA EL CONVENIO DE COOPERACIÓN TÉCNICA E INFRAESTRUCTURA VIAL ENTRE EL MINISTERIO DE OBRAS PÚBLICAS Y COMUNICACIONES Y EL MUNICIPIO DE LUQUE',
      categoria: 'Convenios y Obras',
      ejercicio: '2025',
      anio: '2025',
      tipo: 'Administrativa',
      fileUrl: './resoluciones/resolucion-03-2024-contrataciones.pdf',
      fileType: 'PDF Oficial',
      fileSize: '8.6 MB',
      fecha: '24 de Septiembre de 2025',
      dependencia: 'Secretaría General / Intendencia',
      descripcion: 'Convenio interinstitucional para la pavimentación asfáltica de accesos estratégicos interurbanos y coordinación de maquinaria pesada.',
    },
    {
      id: 'res-890-2025',
      numero: 'Res. I.M. Nº 890/2025',
      numeroCorto: '890/2025',
      titulo: 'Declaración de Interés Municipal al Festival Internacional del Arpa y de la Filigrana',
      tituloCompleto: 'POR LA CUAL SE DECLARA DE INTERÉS MUNICIPAL, CULTURAL Y ARTÍSTICO LA EDICIÓN 2025 DEL FESTIVAL INTERNACIONAL DEL ARPA Y DE LA FILIGRANA DE LUQUE',
      categoria: 'Cultura y Turismo',
      ejercicio: '2025',
      anio: '2025',
      tipo: 'Administrativa',
      fileUrl: './resoluciones/compendio-resoluciones-2025.pdf',
      fileType: 'PDF Oficial',
      fileSize: '2.6 MB',
      fecha: '12 de Agosto de 2025',
      dependencia: 'Dirección de Cultura y Turismo',
      descripcion: 'Apoyo logístico, patrimonial y financiero comunal para la preservación de la música folclórica en arpa paraguaya y la artesanía en filigrana luqueña.',
    },
    {
      id: 'res-630-2025',
      numero: 'Res. I.M. Nº 630/2025',
      numeroCorto: '630/2025',
      titulo: 'Aprobación del Balance de Ingresos y Egresos del Primer Semestre 2025',
      tituloCompleto: 'POR LA CUAL SE APRUEBA EL INFORME DE GESTIÓN FINANCIERA, EJECUCIÓN PRESUPUESTARIA DE INGRESOS Y EGRESOS DEL PRIMER SEMESTRE 2025',
      categoria: 'Hacienda y Presupuesto',
      ejercicio: '2025',
      anio: '2025',
      tipo: 'Administrativa',
      fileUrl: './resoluciones/ejecucion-ingresos-cuatrimestre.pdf',
      fileType: 'PDF Oficial',
      fileSize: '211 KB',
      fecha: '15 de Julio de 2025',
      dependencia: 'Dirección de Administración y Finanzas',
      descripcion: 'Rendición de cuentas financiera y fiscal remitida a la Junta Municipal y a la Contraloría General de la República.',
    },
    {
      id: 'res-04-2024-2025',
      numero: 'Res. I.M. Nº 04/2024-2025',
      numeroCorto: '04/2024-2025',
      titulo: 'Aprobación del Plan Anual de Contrataciones (PAC-Prioritario)',
      tituloCompleto: 'POR LA QUE SE APRUEBA EL PLAN ANUAL DE CONTRATACIONES (PAC-PRIORITARIO) DE LICITACIÓN DE MENOR CUANTÍA Y LA LICITACIÓN PÚBLICA Y CONTRATACIÓN POR EXCEPCIÓN DE LA MUNICIPALIDAD DE LUQUE',
      categoria: 'Contrataciones Públicas',
      ejercicio: '2025',
      anio: '2024–2025',
      tipo: 'Administrativa',
      fileUrl: './resoluciones/resolucion-04-2024-pac.pdf',
      fileType: 'PDF Oficial',
      fileSize: '749 KB',
      fecha: 'Aprobación PAC Municipal',
      dependencia: 'Unidad Operativa de Contrataciones (UOC)',
      descripcion: 'Marco anual de adquisición de bienes, insumos hospitalarios, obras viales y servicios generales bajo la Ley de Suministro Público.',
    },
    {
      id: 'res-02-2024-2025',
      numero: 'Res. I.M. Nº 02/2024-2025',
      numeroCorto: '02/2024-2025',
      titulo: 'Constitución de la Comisión de Suministro Público para Procesos Licitatorios',
      tituloCompleto: 'POR LA QUE SE CONSTITUYE LA COMISIÓN DE SUMINISTRO PÚBLICO DE LA MUNICIPALIDAD DE LUQUE, PARA LOS PROCESOS DE LICITACIONES',
      categoria: 'Contrataciones Públicas',
      ejercicio: '2025',
      anio: '2024–2025',
      tipo: 'Administrativa',
      fileUrl: './resoluciones/resolucion-02-2024-comision-suministros.pdf',
      fileType: 'PDF Oficial',
      fileSize: '1.08 MB',
      fecha: 'Conformación de Comisión',
      dependencia: 'Intendencia Municipal / Asesoría Jurídica',
      descripcion: 'Designa a los miembros titulares y suplentes encargados de garantizar la transparencia en los llamados licitatorios municipales.',
    },
    {
      id: 'res-03-2024-2025',
      numero: 'Res. I.M. Nº 03/2024-2025',
      numeroCorto: '03/2024-2025',
      titulo: 'Reglamentación de Actos Administrativos en Base a la Ley Nº 7021/2023',
      tituloCompleto: 'POR LA QUE SE REGLAMENTA LOS ACTOS ADMINISTRATIVOS EN BASE A LA LEY Nº 7021/2023 Y DECRETOS PARLAMENTARIOS DE CONTRATACIONES PÚBLICAS',
      categoria: 'Contrataciones Públicas',
      ejercicio: '2025',
      anio: '2024–2025',
      tipo: 'Administrativa',
      fileUrl: './resoluciones/resolucion-03-2024-contrataciones.pdf',
      fileType: 'PDF Oficial',
      fileSize: '8.59 MB',
      fecha: 'Reglamentación Normativa',
      dependencia: 'Dirección General de Asesoría Jurídica',
      descripcion: 'Adecuación de toda la estructura de compras de la Comuna de Luque a la nueva Ley de Suministro y Compras Públicas de la República del Paraguay.',
    },
    {
      id: 'res-331-2024-2025',
      numero: 'Res. I.M. Nº 331/2024-2025',
      numeroCorto: '331/2024-2025',
      titulo: 'Reconocimiento de la Comisión Vecinal de Fomento "Las Residentas"',
      tituloCompleto: 'POR LA CUAL SE RECONOCE A LA COMISIÓN VECINAL DE FOMENTO DENOMINADA "LAS RESIDENTAS" UBICADA EN LA 1º COMPAÑÍA CAMPO GRANDE DE LA JURISDICCIÓN DE LUQUE',
      categoria: 'Participación Ciudadana',
      ejercicio: '2025',
      anio: '2024–2025',
      tipo: 'Administrativa',
      fileUrl: './resoluciones/resolucion-331-2024-las-residentas.pdf',
      fileType: 'PDF Oficial',
      fileSize: '655 KB',
      fecha: 'Reconocimiento Comunal',
      dependencia: 'Dirección de Participación Ciudadana',
      descripcion: 'Otorga personería vecinal municipal para canalizar pedidos barriales, empedrados y plazas en la 1ª Compañía Campo Grande.',
    },

    // --- RESOLUCIONES ESPECIALES / LEY 7089/23 (ALTAS Y BAJAS) ---
    {
      id: 'res-altas-bajas-2026',
      numero: 'Resolución Ley 7089/23 – Ejercicio 2026',
      numeroCorto: 'Altas y Bajas 2026',
      titulo: 'Altas y Bajas – Resoluciones Ejercicio 2026 (Ley 7089/23)',
      tituloCompleto: 'RESOLUCIONES Y REGISTRO OFICIAL DE ALTAS Y BAJAS DE LA MUNICIPALIDAD DE LUQUE CORRESPONDIENTE AL EJERCICIO FISCAL 2026 EN CUMPLIMIENTO DEL RÉGIMEN DE CONFLICTO DE INTERESES',
      categoria: 'Ley 7089/23 Altas y Bajas',
      ejercicio: '2026',
      anio: '2026',
      tipo: 'Especial',
      fileUrl: './resoluciones/altas-y-bajas-2026-ley-7089.pdf',
      fileType: 'PDF Oficial Firmado',
      fileSize: '3.2 MB',
      fecha: 'Ejercicio Fiscal 2026',
      dependencia: 'Dirección de Gestión y Desarrollo de las Personas',
      descripcion: 'Nómina oficial y compendio escaneado de resoluciones de designación (altas) y ceses de funciones (bajas) de directores y funcionarios de confianza de la Comuna de Luque conforme a la Ley 7089/23.',
    },
    {
      id: 'res-altas-bajas-2025',
      numero: 'Resolución Ley 7089/23 – Ejercicio 2025',
      numeroCorto: 'Altas y Bajas 2025',
      titulo: 'Altas y Bajas – Resoluciones Ejercicio 2025 (Ley 7089/23)',
      tituloCompleto: 'RESOLUCIONES Y REGISTRO OFICIAL DE ALTAS Y BAJAS DE LA MUNICIPALIDAD DE LUQUE CORRESPONDIENTE AL EJERCICIO FISCAL 2025 EN CUMPLIMIENTO DEL RÉGIMEN DE CONFLICTO DE INTERESES',
      categoria: 'Ley 7089/23 Altas y Bajas',
      ejercicio: '2025',
      anio: '2025',
      tipo: 'Especial',
      fileUrl: './resoluciones/altas-y-bajas-2025-ley-7089.pdf',
      fileType: 'PDF Oficial Firmado',
      fileSize: '2.6 MB',
      fecha: 'Ejercicio Fiscal 2025',
      dependencia: 'Dirección de Gestión y Desarrollo de las Personas',
      descripcion: 'Compendio consolidado con firmas y sellos institucionales de los actos administrativos de altas y bajas del personal superior municipal durante el ejercicio 2025.',
    },
    {
      id: 'res-organigrama-3366',
      numero: 'Res. I.M. Nº 3366/2024-2025',
      numeroCorto: '3366/2024-2025',
      titulo: 'Aprobación del Organigrama y Estructura Organizacional Comunal',
      tituloCompleto: 'POR LA CUAL SE ESTABLECE EL ORGANIGRAMA GENERAL Y MANUAL DE FUNCIONES DE DIRECCIONES Y DEPARTAMENTOS DE LA MUNICIPALIDAD DE LUQUE',
      categoria: 'Ley 7089/23 Altas y Bajas',
      ejercicio: '2025',
      anio: '2024–2025',
      tipo: 'Especial',
      fileUrl: './resoluciones/resolucion-3366-2024-organigrama.pdf',
      fileType: 'PDF Oficial',
      fileSize: '782 KB',
      fecha: 'Estructura Vigente',
      dependencia: 'Gabinete Municipal',
      descripcion: 'Disposición fundamental que delimita las líneas jerárquicas, atribuciones y cargos de dirección y jefaturas del Gobierno Municipal de Luque.',
    },
  ];

  const categoriasResoluciones = [
    'Todas',
    'Contrataciones Públicas',
    'Obras y Vialidad',
    'Ley 7089/23 Altas y Bajas',
    'Participación Ciudadana',
    'Tránsito y Seguridad',
    'Comercio y Desarrollo',
    'Hacienda y Presupuesto',
    'Cultura y Turismo',
  ];

  const filteredResoluciones = useMemo(() => {
    return resoluciones.filter((r) => {
      if (resYearFilter === '2026' && r.ejercicio !== '2026') return false;
      if (resYearFilter === '2025' && r.ejercicio !== '2025') return false;
      if (resYearFilter === 'ley7089' && r.tipo !== 'Especial') return false;

      if (resCategory !== 'Todas' && r.categoria !== resCategory) return false;

      if (!resSearch.trim()) return true;
      const term = resSearch.toLowerCase();
      return (
        r.numero.toLowerCase().includes(term) ||
        r.numeroCorto.toLowerCase().includes(term) ||
        r.titulo.toLowerCase().includes(term) ||
        r.tituloCompleto.toLowerCase().includes(term) ||
        r.categoria.toLowerCase().includes(term) ||
        r.ejercicio.toLowerCase().includes(term) ||
        r.descripcion.toLowerCase().includes(term)
      );
    });
  }, [resoluciones, resYearFilter, resCategory, resSearch]);

  const renderIncisoItem = ([title, target, tabTarget], key, groupTitle) => {
    if (tabTarget) {
      return (
        <a
          key={key}
          href={target}
          className="ley5282-document-button"
          onClick={() => handleTabChange(tabTarget)}
        >
          <FolderOpen size={18} aria-hidden="true" />
          <span>{title}</span>
          <ArrowLeft size={16} style={{ transform: 'rotate(180deg)' }} aria-hidden="true" />
        </a>
      );
    }
    if (!target) {
      return (
        <button
          key={key}
          type="button"
          className="ley5282-document-button ley5189-document-disabled"
          disabled
          title="Documento aún no publicado en origen"
        >
          <FileText size={18} aria-hidden="true" />
          <span>{title}</span>
        </button>
      );
    }
    return (
      <button
        key={key}
        type="button"
        className="ley5282-document-button"
        onClick={() => setSelectedLocalDoc({ title, url: target, group: groupTitle })}
      >
        <FileText size={18} aria-hidden="true" />
        <span>{title}</span>
        <Eye size={17} aria-hidden="true" />
      </button>
    );
  };

  const renderIncisosSection = ({ titleId, eyebrow, heading, lead, items }) => (
    <section className="ley5282-documents" aria-labelledby={titleId}>
      <div className="ley5282-documents-heading ley5189-documents-heading">
        <div>
          <span className="eyebrow-accent">{eyebrow}</span>
          <h3 id={titleId}>{heading}</h3>
          <p className="ley5189-incisos-lead">{lead}</p>
        </div>
      </div>

      <div className="ley5282-documents-groups">
        {items.map((inciso) => {
          const docCount = inciso.subgroups
            ? inciso.subgroups.reduce((acc, sg) => acc + sg.documents.length, 0)
            : (inciso.documents?.length || 0);

          return (
            <details key={inciso.id} className="ley5282-document-group">
              <summary>
                <span>{inciso.title}</span>
                <small>
                  {docCount > 0
                    ? \`\${docCount} documento\${docCount !== 1 ? 's' : ''}\`
                    : 'Sin archivos cargados'}
                </small>
              </summary>

              {inciso.subgroups ? (
                <div className="ley5189-subgroups">
                  {inciso.subgroups.map((subgroup) => (
                    <div key={\`\${inciso.id}-\${subgroup.title}\`} className="ley5189-subgroup">
                      <h4 className="ley5189-subgroup-title">{subgroup.title}</h4>
                      <div
                        className={\`ley5282-document-list\${subgroup.columns === 4 ? ' ley5189-document-list-4' : ''}\`}
                      >
                        {subgroup.documents.map((doc, idx) =>
                          renderIncisoItem(
                            doc,
                            \`\${inciso.id}-\${subgroup.title}-\${idx}\`,
                            \`\${inciso.title} · \${subgroup.title}\`,
                          ),
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : inciso.documents && inciso.documents.length > 0 ? (
                <div className="ley5282-document-list">
                  {inciso.documents.map((doc, idx) =>
                    renderIncisoItem(doc, \`\${inciso.id}-\${idx}\`, inciso.title),
                  )}
                </div>
              ) : (
                <p className="ley5189-empty-note">Sin documentos cargados en este inciso.</p>
              )}
            </details>
          );
        })}
      </div>
    </section>
  );

  const renderLocalPdfModal = (modalId) =>
    selectedLocalDoc && (
      <div
        className="resolucion-modal-backdrop"
        role="dialog"
        aria-modal="true"
        aria-labelledby={modalId}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSelectedLocalDoc(null);
        }}
      >
        <div className="resolucion-modal-container gestion-detail-modal">
          <div className="resolucion-modal-header">
            <div>
              <span className="document-category-badge">{selectedLocalDoc.group}</span>
              <h3 id={modalId}>{selectedLocalDoc.title}</h3>
            </div>
            <button
              type="button"
              className="resolucion-modal-close"
              onClick={() => setSelectedLocalDoc(null)}
              aria-label="Cerrar visor PDF"
            >
              <X size={20} />
            </button>
          </div>
          <div className="gestion-pdf-viewer-frame">
            <iframe
              src={selectedLocalDoc.url}
              title={selectedLocalDoc.title}
              style={{ width: '100%', height: '500px', border: 0, display: 'block' }}
            />
          </div>
          <div className="ley5282-modal-actions">
            <button
              type="button"
              className="btn btn-outline-dark"
              onClick={() => setSelectedLocalDoc(null)}
            >
              <ArrowLeft size={15} />
              <span>Volver al listado</span>
            </button>
            <a href={selectedLocalDoc.url} download className="btn btn-navy">
              <Download size={15} />
              <span>Descargar PDF</span>
            </a>
          </div>
        </div>
      </div>
    );

  return (
    <div className="subpage-view">
      <PageHero
        eyebrow="GOBIERNO ABIERTO Y RENDICIÓN DE CUENTAS"
        title="Portal de Transparencia"
        subtitle="Acceso irrestricto a los documentos oficiales de la Municipalidad de Luque en cumplimiento de las Leyes 5282/14, 5189/14, 7089/23 y FONACIDE."
        category="Transparencia"
        badge="Ley 5282 / 2014"
        onBackToHome={onBackToHome}
      />

      <section className="section-pad">
        <div className="container">
          {/* Navegación por Módulos de Transparencia */}
          <div className="transparency-tabs-grid" role="tablist">
            <button
              className={\`trans-tab-card \${activeTab === 'denuncias' ? 'active' : ''}\`}
              onClick={() => handleTabChange('denuncias')}
              role="tab"
            >
              <AlertCircle size={20} />
              <span>Denuncias o Consultas</span>
            </button>
            <button
              className={\`trans-tab-card \${activeTab === 'ordenanzas' ? 'active' : ''}\`}
              onClick={() => handleTabChange('ordenanzas')}
              role="tab"
            >
              <FileText size={20} />
              <span>Ordenanzas Municipales</span>
            </button>
            <button
              className={\`trans-tab-card \${activeTab === 'resoluciones' ? 'active' : ''}\`}
              onClick={() => handleTabChange('resoluciones')}
              role="tab"
            >
              <Scale size={20} />
              <span>Resoluciones Municipales</span>
            </button>
            <button
              className={\`trans-tab-card \${activeTab === 'fonacide' ? 'active' : ''}\`}
              onClick={() => handleTabChange('fonacide')}
              role="tab"
            >
              <Building size={20} />
              <span>Consejo del FONACIDE</span>
            </button>
            <button
              className={\`trans-tab-card \${activeTab === 'presupuesto' ? 'active' : ''}\`}
              onClick={() => handleTabChange('presupuesto')}
              role="tab"
            >
              <DollarSign size={20} />
              <span>Presupuesto General</span>
            </button>
            <button
              className={\`trans-tab-card \${activeTab === 'patip' ? 'active' : ''}\`}
              onClick={() => handleTabChange('patip')}
              role="tab"
            >
              <ShieldCheck size={20} />
              <span>PATIP (Plan de Integridad)</span>
            </button>
            <button
              className={\`trans-tab-card \${activeTab === 'ley5189' ? 'active' : ''}\`}
              onClick={() => handleTabChange('ley5189')}
              role="tab"
            >
              <Users size={20} />
              <span>Ley 5189/14 (Salarios)</span>
            </button>
            <button
              className={\`trans-tab-card \${activeTab === 'ley5282' ? 'active' : ''}\`}
              onClick={() => handleTabChange('ley5282')}
              role="tab"
            >
              <FolderOpen size={20} />
              <span>Ley 5282/14 (Información)</span>
            </button>
            <button
              className={\`trans-tab-card \${activeTab === 'ley7089' ? 'active' : ''}\`}
              onClick={() => handleTabChange('ley7089')}
              role="tab"
            >
              <CheckCircle size={20} />
              <span>Ley 7089/23 (Conflicto)</span>
            </button>
          </div>

          {/* CONTENIDO SEGÚN PESTAÑA */}
          <div className="trans-content-area">
            {/* 1. DENUNCIAS O CONSULTAS
                Los formularios en línea son los del sitio anterior (WordPress), en anterior.luque.gov.py. */}
            {activeTab === 'denuncias' && (
              <div className="trans-panel">
                <div className="section-header-compact">
                  <span className="eyebrow-accent">CANAL CIUDADANO DIRECTO</span>
                  <h2>Denuncias, Reclamos y Consultas</h2>
                  <p>Elegí el medio que te resulte más cómodo para comunicarte con la Municipalidad:</p>
                </div>

                <div className="contact-boxes-grid">
                  <a
                    href="https://anterior.luque.gov.py/formulario-transparencia/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-box contact-box-link"
                  >
                    <div className="contact-box-icon"><FileText size={22} /></div>
                    <div className="contact-box-content">
                      <b>Formulario en línea</b>
                      <small>Denuncias o consultas a la Municipalidad</small>
                      <span className="contact-link-action">Abrir formulario ↗</span>
                    </div>
                  </a>

                  <a href="tel:+59521642215" className="contact-box contact-box-link">
                    <div className="contact-box-icon"><Phone size={22} /></div>
                    <div className="contact-box-content">
                      <b>Por teléfono</b>
                      <small>+59521 642-215 int. 161</small>
                      <small>Lunes a viernes de 07:00 a 13:00 hs | Sábados de 07:00 a 11:00 hs</small>
                      <span className="contact-link-action">Llamar a la central ↗</span>
                    </div>
                  </a>

                  <div className="contact-box">
                    <div className="contact-box-icon"><MapPin size={22} /></div>
                    <div className="contact-box-content">
                      <b>En persona</b>
                      <small>Avda. Guillermo Leoz esq. Pasaje Santa Catalina, Luque</small>
                    </div>
                  </div>

                  <a
                    href="https://informacionpublica.paraguay.gov.py/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-box contact-box-link"
                  >
                    <div className="contact-box-icon"><FileText size={22} /></div>
                    <div className="contact-box-content">
                      <b>Solicitud de información pública</b>
                      <small>Portal Unificado de Información Pública (Ley 5282/2014)</small>
                      <span className="contact-link-action">Ir al portal ↗</span>
                    </div>
                  </a>

                  <a
                    href="https://anterior.luque.gov.py/denuncia-codeni/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-box contact-box-link"
                  >
                    <div className="contact-box-icon"><AlertCircle size={22} /></div>
                    <div className="contact-box-content">
                      <b>Denuncias a la CODENI</b>
                      <small>Abuso, acoso, maltrato o bullying contra niños, niñas y adolescentes</small>
                      <span className="contact-link-action">Abrir formulario de CODENI ↗</span>
                    </div>
                  </a>
                </div>
              </div>
            )}

            {/* 2. ORDENANZAS MUNICIPALES (16 ORDENANZAS OFICIALES) */}
            {activeTab === 'ordenanzas' && (
              <div className="trans-panel">
                <div className="section-header-compact">
                  <span className="eyebrow-accent">MARCO NORMATIVO VIGENTE · JUNTA MUNICIPAL E INTENDENCIA</span>
                  <h2>Ordenanzas Municipales de la Ciudad de Luque</h2>
                  <p>
                    Compendio oficial digitalizado de ordenanzas sancionadas por la Honorable Junta Municipal y
                    promulgadas por la Intendencia Municipal de Luque. Disponibles para consulta pública, lectura directa y
                    descarga libre en cumplimiento de la Ley 5282/2014.
                  </p>
                </div>

                {/* Resumen Informativo de Ordenanzas */}
                <div className="ordenanzas-stats-banner">
                  <div className="ord-stat-item">
                    <FileCheck size={22} className="ord-stat-icon" />
                    <div>
                      <strong>16 Ordenanzas Digitalizadas</strong>
                      <span>Disponibles en PDF y alta resolución</span>
                    </div>
                  </div>
                  <div className="ord-stat-item">
                    <ShieldCheck size={22} className="ord-stat-icon" />
                    <div>
                      <strong>Validez Jurídica Oficial</strong>
                      <span>Documentos con firma y promulgación comunal</span>
                    </div>
                  </div>
                  <div className="ord-stat-item">
                    <FolderOpen size={22} className="ord-stat-icon" />
                    <div>
                      <strong>Repositorio Local Directo</strong>
                      <span>Visualización y descarga dentro del portal municipal</span>
                    </div>
                  </div>
                </div>

                {/* Barra de Búsqueda y Filtros de Categoría */}
                <div className="barrios-search-filter-wrap" style={{ marginBottom: '1.75rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', width: '100%' }}>
                    <div className="search-field" style={{ flex: '1 1 320px', maxWidth: '440px' }}>
                      <Search size={18} className="search-field-icon" />
                      <input
                        type="text"
                        value={docSearch}
                        onChange={(e) => setDocSearch(e.target.value)}
                        placeholder="Buscar por n° de ordenanza, año, materia o palabra clave..."
                        aria-label="Buscar ordenanza municipal"
                      />
                      {docSearch && (
                        <button className="clear-search-btn" onClick={() => setDocSearch('')} aria-label="Limpiar búsqueda">
                          ×
                        </button>
                      )}
                    </div>

                    <div className="category-filters" role="tablist">
                      {categoriasOrdenanzas.map((cat) => {
                        const count = cat === 'Todas' ? ordenanzas.length : ordenanzas.filter((o) => o.categoria === cat).length;
                        const isActive = ordCategory === cat;

                        return (
                          <button
                            key={cat}
                            className={\`cat-pill \${isActive ? 'active' : ''}\`}
                            onClick={() => setOrdCategory(cat)}
                            role="tab"
                            aria-selected={isActive}
                          >
                            <span>{cat}</span>
                            <span className="cat-count">{count}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Tabla Oficial de Ordenanzas */}
                {filteredDocs.length > 0 ? (
                  <div className="docs-table-wrap">
                    <table className="docs-table">
                      <thead>
                        <tr>
                          <th style={{ width: '160px' }}>Identificación</th>
                          <th>Disposición y Resumen Oficial</th>
                          <th style={{ width: '190px' }}>Materia</th>
                          <th style={{ width: '90px', textAlign: 'center' }}>Año</th>
                          <th style={{ width: '180px', textAlign: 'center' }}>Acciones</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredDocs.map((ord) => (
                          <tr key={ord.id}>
                            <td>
                              <div className="ord-number-badge">{ord.numero}</div>
                              <span className="ord-type-pill">{ord.fileType}</span>
                              <span className="ord-size-pill">{ord.fileSize}</span>
                            </td>
                            <td>
                              <b className="ord-title-text">{ord.titulo}</b>
                              <div className="ord-caption-text">{ord.tituloCompleto}</div>
                              <p className="doc-desc-cell">{ord.descripcion}</p>
                            </td>
                            <td>
                              <span className="doc-tag">{ord.categoria}</span>
                            </td>
                            <td style={{ textAlign: 'center' }}>
                              <span className="ord-year-badge">{ord.anio}</span>
                            </td>
                            <td>
                              <div className="ord-actions-stack">
                                <button
                                  type="button"
                                  className="btn-download-doc"
                                  style={{ background: '#0b2265', color: '#ffffff', border: 'none', cursor: 'pointer' }}
                                  onClick={() => setSelectedOrdModal(ord)}
                                  title={\`Visualizar \${ord.numero} dentro del portal\`}
                                >
                                  <Eye size={14} />
                                  <span>Visualizar</span>
                                </button>
                                <a
                                  href={ord.fileUrl}
                                  download
                                  className="btn-download-doc"
                                  title={\`Descargar copia digitalizada de \${ord.numero}\`}
                                >
                                  <Download size={14} />
                                  <span>Descargar {ord.fileType.includes('PDF') ? 'PDF' : 'Doc'}</span>
                                </a>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="no-results-box" style={{ padding: '3rem 1.5rem', textAlign: 'center', background: '#f8fafc', borderRadius: '12px', border: '1px dashed #cbd5e1' }}>
                    <AlertCircle size={36} style={{ color: '#94a3b8', marginBottom: '0.75rem' }} />
                    <h3 style={{ color: '#0b2265', marginBottom: '0.5rem' }}>No se encontraron ordenanzas</h3>
                    <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
                      No hay resultados que coincidan con <strong>"{docSearch}"</strong> en la categoría seleccionada.
                    </p>
                    <button
                      className="btn btn-navy"
                      onClick={() => {
                        setDocSearch('');
                        setOrdCategory('Todas');
                      }}
                    >
                      Restablecer Filtros
                    </button>
                  </div>
                )}

                {/* MODAL LOCAL DE VISUALIZACIÓN DE ORDENANZA */}
                {selectedOrdModal && (
                  <div
                    className="resolucion-modal-backdrop"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="ordenanza-modal-title"
                    onClick={(e) => {
                      if (e.target === e.currentTarget) setSelectedOrdModal(null);
                    }}
                  >
                    <div className="resolucion-modal-container gestion-detail-modal">
                      <div className="resolucion-modal-header">
                        <div>
                          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                            <span style={{ background: '#f5a623', color: '#0b2265', fontWeight: '800', fontSize: '0.75rem', padding: '3px 8px', borderRadius: '4px', textTransform: 'uppercase' }}>
                              {selectedOrdModal.numero}
                            </span>
                            <span style={{ background: 'rgba(255,255,255,0.2)', color: '#ffffff', fontSize: '0.75rem', padding: '3px 8px', borderRadius: '4px' }}>
                              {selectedOrdModal.categoria} · Año {selectedOrdModal.anio}
                            </span>
                          </div>
                          <h3 id="ordenanza-modal-title">{selectedOrdModal.titulo}</h3>
                        </div>
                        <button
                          type="button"
                          className="resolucion-modal-close"
                          onClick={() => setSelectedOrdModal(null)}
                          aria-label="Cerrar modal"
                        >
                          <X size={20} />
                        </button>
                      </div>

                      <div className="resolucion-modal-body">
                        <div className="resolucion-decreto-box">
                          <h4>Texto de Ordenanza</h4>
                          <p>{selectedOrdModal.tituloCompleto}</p>
                        </div>

                        <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.6, marginBottom: '1rem' }}>
                          {selectedOrdModal.descripcion}
                        </p>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.75rem' }}>
                          <h4 style={{ fontSize: '0.9rem', color: '#0b2265', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '6px', margin: 0 }}>
                            <FileText size={16} /> Visor Digital Local ({selectedOrdModal.fileType} · {selectedOrdModal.fileSize})
                          </h4>
                          <a
                            href={selectedOrdModal.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-source-doc"
                          >
                            <Eye size={14} />
                            <span>Abrir en pestaña</span>
                          </a>
                        </div>

                        {selectedOrdModal.fileUrl.toLowerCase().endsWith('.pdf') ? (
                          <div className="gestion-pdf-viewer-frame">
                            <iframe
                              src={selectedOrdModal.fileUrl}
                              title={\`Visor \${selectedOrdModal.numero}\`}
                              style={{ width: '100%', height: '480px', border: 0, display: 'block' }}
                            />
                          </div>
                        ) : (
                          <div className="gestion-pdf-viewer-frame" style={{ padding: '0.75rem', textAlign: 'center' }}>
                            <img
                              src={selectedOrdModal.fileUrl}
                              alt={selectedOrdModal.titulo}
                              style={{ maxWidth: '100%', maxHeight: '520px', margin: '0 auto', borderRadius: '6px' }}
                            />
                          </div>
                        )}
                      </div>

                      <div className="resolucion-modal-footer">
                        <a
                          href={selectedOrdModal.fileUrl}
                          download
                          className="btn btn-gold"
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                        >
                          <Download size={16} />
                          <span>Descargar Copia Digital ({selectedOrdModal.fileSize})</span>
                        </a>
                        <button
                          type="button"
                          className="btn btn-outline-navy"
                          onClick={() => setSelectedOrdModal(null)}
                        >
                          Cerrar
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 3. RESOLUCIONES MUNICIPALES */}
            {activeTab === 'resoluciones' && (
              <div className="trans-panel">
                <div className="section-header-compact">
                  <span className="eyebrow-accent">ACTOS ADMINISTRATIVOS Y EJECUTIVOS</span>
                  <h2>Resoluciones de la Intendencia Municipal</h2>
                  <p>
                    Repositorio oficial de disposiciones ejecutivas de la Comuna de Luque: actos administrativos,
                    obras, convenios, licitaciones y el registro obligatorio de Altas y Bajas (Leyes 5282/14 y 7089/23).
                  </p>
                </div>

                {/* Banner de Estadísticas Rápidas */}
                <div className="resoluciones-stats-banner">
                  <div className="ord-stat-item">
                    <FileCheck size={22} className="ord-stat-icon" />
                    <div>
                      <strong>{resoluciones.length} Resoluciones Oficiales</strong>
                      <span>Disponibles en formato digital y descarga directa</span>
                    </div>
                  </div>
                  <div className="ord-stat-item">
                    <ShieldCheck size={22} className="ord-stat-icon" />
                    <div>
                      <strong>Plena Validez Jurídica</strong>
                      <span>Actos promulgados con firma y sello comunal</span>
                    </div>
                  </div>
                  <div className="ord-stat-item">
                    <FolderOpen size={22} className="ord-stat-icon" />
                    <div>
                      <strong>Repositorio Local Directo</strong>
                      <span>Visualización y descarga dentro del portal municipal</span>
                    </div>
                  </div>
                </div>

                {/* 3 Tarjetas Principales Destacadas (Items Solicitados) */}
                <div className="resoluciones-grid">
                  {/* Card 1: Ejercicio 2026 */}
                  <div className="resolucion-card featured-card">
                    <div className="resolucion-card-badge">
                      <Clock size={12} />
                      <span>Año 2026 • Vigente</span>
                    </div>
                    <h3>Resoluciones Administrativas Ejercicio 2026</h3>
                    <p>
                      Compendio de resoluciones de intendencia del año en curso: bacheo intensivo en compañías,
                      habilitación de ferias ciudadanas, actualización de tasas de rodados y contrataciones públicas.
                    </p>
                    <div className="resolucion-actions-stack">
                      <button
                        className="btn-res-action primary"
                        onClick={() => {
                          setResYearFilter('2026');
                          document.getElementById('tabla-resoluciones')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                      >
                        <Eye size={16} />
                        <span>Consultar Resoluciones 2026 ({resoluciones.filter((r) => r.ejercicio === '2026').length})</span>
                      </button>
                      <a
                        href="./resoluciones/compendio-resoluciones-2026.pdf"
                        download="Compendio_Resoluciones_2026_Municipalidad_Luque.pdf"
                        className="btn-res-action secondary"
                      >
                        <Download size={15} />
                        <span>Descargar Compendio 2026 (PDF)</span>
                      </a>
                      <a
                        href="./resoluciones/altas-y-bajas-2026-ley-7089.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-res-action outline-gold"
                      >
                        <Eye size={14} />
                        <span>Abrir Altas y Bajas 2026 (PDF)</span>
                      </a>
                    </div>
                  </div>

                  {/* Card 2: Ejercicio 2025 */}
                  <div className="resolucion-card featured-card">
                    <div className="resolucion-card-badge badge-gold">
                      <Calendar size={12} />
                      <span>Año 2025 • Consolidado</span>
                    </div>
                    <h3>Resoluciones Administrativas Ejercicio 2025</h3>
                    <p>
                      Resoluciones promulgadas del ejercicio fiscal 2025: desagüe pluvial barrio Bella Vista,
                      convenio marco con el MOPC, balance semestral, plan PAC y comisiones vecinales barriales.
                    </p>
                    <div className="resolucion-actions-stack">
                      <button
                        className="btn-res-action primary"
                        onClick={() => {
                          setResYearFilter('2025');
                          document.getElementById('tabla-resoluciones')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                      >
                        <Eye size={16} />
                        <span>Consultar Resoluciones 2025 ({resoluciones.filter((r) => r.ejercicio === '2025').length})</span>
                      </button>
                      <a
                        href="./resoluciones/compendio-resoluciones-2025.pdf"
                        download="Compendio_Resoluciones_2025_Municipalidad_Luque.pdf"
                        className="btn-res-action secondary"
                      >
                        <Download size={15} />
                        <span>Descargar Compendio 2025 (PDF)</span>
                      </a>
                      <a
                        href="./resoluciones/altas-y-bajas-2025-ley-7089.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-res-action outline-gold"
                      >
                        <Eye size={14} />
                        <span>Abrir Altas y Bajas 2025 (PDF)</span>
                      </a>
                    </div>
                  </div>

                  {/* Card 3: Resoluciones Especiales y Ley 7089/23 */}
                  <div className="resolucion-card featured-card">
                    <div className="resolucion-card-badge badge-purple">
                      <Scale size={12} />
                      <span>Resoluciones Especiales • Ley 7089/23</span>
                    </div>
                    <h3>Resoluciones de Altas y Bajas Ley 7089/23</h3>
                    <p>
                      Registro público de integridad y conflicto de intereses: actos administrativos de nombramientos,
                      designaciones de cargos de confianza (altas) y ceses de funciones (bajas) con firma comunal.
                    </p>
                    <div className="resolucion-actions-stack">
                      <a
                        href="./resoluciones/altas-y-bajas-2026-ley-7089.pdf"
                        download="Altas_y_Bajas_2026_Ley_7089_Luque.pdf"
                        className="btn-res-action accent"
                      >
                        <Download size={15} />
                        <span>Descargar Altas y Bajas 2026 (PDF • 3.2 MB)</span>
                      </a>
                      <a
                        href="./resoluciones/altas-y-bajas-2025-ley-7089.pdf"
                        download="Altas_y_Bajas_2025_Ley_7089_Luque.pdf"
                        className="btn-res-action secondary"
                      >
                        <Download size={15} />
                        <span>Descargar Altas y Bajas 2025 (PDF • 2.6 MB)</span>
                      </a>
                      <button
                        className="btn-res-action outline-gold"
                        onClick={() => {
                          setResYearFilter('ley7089');
                          document.getElementById('tabla-resoluciones')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                      >
                        <Layers size={15} />
                        <span>Explorar Registro de Altas y Bajas</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Barra de Filtros y Búsqueda de Resoluciones */}
                <div id="tabla-resoluciones" className="barrios-search-filter-wrap" style={{ marginBottom: '1.75rem', scrollMarginTop: '120px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', width: '100%' }}>
                    {/* Buscador */}
                    <div className="search-field" style={{ flex: '1 1 320px', maxWidth: '440px' }}>
                      <Search size={18} className="search-field-icon" />
                      <input
                        type="text"
                        value={resSearch}
                        onChange={(e) => setResSearch(e.target.value)}
                        placeholder="Buscar por N° de resolución, materia, beneficiario o palabra clave..."
                        aria-label="Buscar resolución municipal"
                      />
                      {resSearch && (
                        <button className="clear-search-btn" onClick={() => setResSearch('')} aria-label="Limpiar búsqueda">
                          ×
                        </button>
                      )}
                    </div>

                    {/* Filtros de Ejercicio / Tipo */}
                    <div className="category-filters" role="tablist">
                      <button
                        className={\`cat-pill \${resYearFilter === 'todas' ? 'active' : ''}\`}
                        onClick={() => setResYearFilter('todas')}
                      >
                        <span>Todas</span>
                        <span className="cat-count">{resoluciones.length}</span>
                      </button>
                      <button
                        className={\`cat-pill \${resYearFilter === '2026' ? 'active' : ''}\`}
                        onClick={() => setResYearFilter('2026')}
                      >
                        <span>Ejercicio 2026</span>
                        <span className="cat-count">{resoluciones.filter((r) => r.ejercicio === '2026').length}</span>
                      </button>
                      <button
                        className={\`cat-pill \${resYearFilter === '2025' ? 'active' : ''}\`}
                        onClick={() => setResYearFilter('2025')}
                      >
                        <span>Ejercicio 2025</span>
                        <span className="cat-count">{resoluciones.filter((r) => r.ejercicio === '2025').length}</span>
                      </button>
                      <button
                        className={\`cat-pill \${resYearFilter === 'ley7089' ? 'active' : ''}\`}
                        onClick={() => setResYearFilter('ley7089')}
                      >
                        <span>Altas y Bajas (Ley 7089/23)</span>
                        <span className="cat-count">{resoluciones.filter((r) => r.tipo === 'Especial').length}</span>
                      </button>
                    </div>
                  </div>

                  {/* Filtro secundario por Materia */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1rem', paddingTop: '0.85rem', borderTop: '1px solid #f1f5f9' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Tag size={13} /> Filtrar Materia:
                    </span>
                    {categoriasResoluciones.map((cat) => {
                      const isActive = resCategory === cat;
                      return (
                        <button
                          key={cat}
                          style={{
                            padding: '3px 10px',
                            fontSize: '0.78rem',
                            borderRadius: '16px',
                            border: isActive ? '1px solid #0b2265' : '1px solid #e2e8f0',
                            background: isActive ? '#0b2265' : '#ffffff',
                            color: isActive ? '#ffffff' : '#475569',
                            fontWeight: isActive ? '700' : '500',
                            cursor: 'pointer',
                            transition: 'all 0.15s ease',
                          }}
                          onClick={() => setResCategory(cat)}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Tabla de Resoluciones */}
                {filteredResoluciones.length > 0 ? (
                  <div className="docs-table-wrap">
                    <table className="docs-table">
                      <thead>
                        <tr>
                          <th style={{ width: '170px' }}>Identificación</th>
                          <th>Disposición y Resumen Oficial</th>
                          <th style={{ width: '180px' }}>Materia</th>
                          <th style={{ width: '95px', textAlign: 'center' }}>Año</th>
                          <th style={{ width: '220px', textAlign: 'center' }}>Acciones</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredResoluciones.map((res) => (
                          <tr key={res.id}>
                            <td>
                              <div className="ord-number-badge">{res.numero}</div>
                              <span className="ord-type-pill">{res.fileType}</span>
                              <span className="ord-size-pill">{res.fileSize}</span>
                            </td>
                            <td>
                              <b className="ord-title-text">{res.titulo}</b>
                              <div className="ord-caption-text">{res.tituloCompleto}</div>
                              <p className="doc-desc-cell">{res.descripcion}</p>
                              {res.dependencia && (
                                <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '4px' }}>
                                  <strong>Dependencia:</strong> {res.dependencia}
                                </div>
                              )}
                            </td>
                            <td>
                              <span className="doc-tag">{res.categoria}</span>
                            </td>
                            <td style={{ textAlign: 'center' }}>
                              <span className="ord-year-badge">{res.ejercicio}</span>
                            </td>
                            <td>
                              <div className="ord-actions-stack">
                                <button
                                  className="btn-download-doc"
                                  style={{ background: '#0b2265', color: '#ffffff', border: 'none', cursor: 'pointer' }}
                                  onClick={() => setSelectedResModal(res)}
                                  title={\`Visualizar resolución digital \${res.numero}\`}
                                >
                                  <Eye size={14} />
                                  <span>Visualizar</span>
                                </button>
                                <a
                                  href={res.fileUrl}
                                  download
                                  className="btn-download-doc"
                                  title={\`Descargar archivo PDF oficial de \${res.numero}\`}
                                >
                                  <Download size={14} />
                                  <span>Descargar PDF</span>
                                </a>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="no-results-box" style={{ padding: '3rem 1.5rem', textAlign: 'center', background: '#f8fafc', borderRadius: '12px', border: '1px dashed #cbd5e1' }}>
                    <AlertCircle size={36} style={{ color: '#94a3b8', marginBottom: '0.75rem' }} />
                    <h3 style={{ color: '#0b2265', marginBottom: '0.5rem' }}>No se encontraron resoluciones</h3>
                    <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
                      No hay resultados que coincidan con <strong>"{resSearch}"</strong> en el filtro seleccionado.
                    </p>
                    <button
                      className="btn btn-navy"
                      onClick={() => {
                        setResSearch('');
                        setResYearFilter('todas');
                        setResCategory('Todas');
                      }}
                    >
                      Restablecer Filtros
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* MODAL DE VISUALIZACIÓN DE RESOLUCIÓN */}
            {selectedResModal && (
              <div
                className="resolucion-modal-backdrop"
                onClick={(e) => {
                  if (e.target === e.currentTarget) setSelectedResModal(null);
                }}
              >
                <div className="resolucion-modal-container">
                  {/* Header */}
                  <div className="resolucion-modal-header">
                    <div>
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <span style={{ background: '#f5a623', color: '#0b2265', fontWeight: '800', fontSize: '0.75rem', padding: '3px 8px', borderRadius: '4px', textTransform: 'uppercase' }}>
                          {selectedResModal.numero}
                        </span>
                        <span style={{ background: 'rgba(255,255,255,0.2)', color: '#ffffff', fontSize: '0.75rem', padding: '3px 8px', borderRadius: '4px' }}>
                          Ejercicio {selectedResModal.ejercicio}
                        </span>
                      </div>
                      <h3>{selectedResModal.titulo}</h3>
                    </div>
                    <button
                      className="resolucion-modal-close"
                      onClick={() => setSelectedResModal(null)}
                      aria-label="Cerrar modal"
                    >
                      <X size={20} />
                    </button>
                  </div>

                  {/* Body */}
                  <div className="resolucion-modal-body">
                    {/* Meta Info */}
                    <div className="resolucion-meta-grid">
                      <div className="resolucion-meta-item">
                        <strong>Materia / Área</strong>
                        <span>{selectedResModal.categoria}</span>
                      </div>
                      <div className="resolucion-meta-item">
                        <strong>Fecha de Promulgación</strong>
                        <span>{selectedResModal.fecha}</span>
                      </div>
                      <div className="resolucion-meta-item">
                        <strong>Dependencia Responsable</strong>
                        <span>{selectedResModal.dependencia}</span>
                      </div>
                      <div className="resolucion-meta-item">
                        <strong>Formato y Tamaño</strong>
                        <span>{selectedResModal.fileType} ({selectedResModal.fileSize})</span>
                      </div>
                    </div>

                    {/* Texto Legal Oficial */}
                    <div className="resolucion-decreto-box">
                      <h4>Disposición Resolutiva Oficial</h4>
                      <p>{selectedResModal.tituloCompleto}</p>
                    </div>

                    {/* Resumen explicativo */}
                    <div>
                      <h4 style={{ fontSize: '0.9rem', color: '#0b2265', marginBottom: '0.4rem', fontWeight: '700' }}>
                        Alcance y Detalle Administrativo:
                      </h4>
                      <p style={{ fontSize: '0.9rem', color: '#475569', lineHeight: 1.6, margin: 0 }}>
                        {selectedResModal.descripcion}
                      </p>
                    </div>

                    {/* Previsualización del Documento PDF */}
                    <div>
                      <h4 style={{ fontSize: '0.9rem', color: '#0b2265', marginBottom: '0.6rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <FileText size={16} /> Visor Digital de Documento:
                      </h4>
                      <iframe
                        src={selectedResModal.fileUrl}
                        title={\`Visor PDF \${selectedResModal.numero}\`}
                        className="resolucion-preview-frame"
                      />
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="resolucion-modal-footer">
                    <a
                      href={selectedResModal.fileUrl}
                      download
                      className="btn btn-gold"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                    >
                      <Download size={16} />
                      <span>Descargar Copia Digital ({selectedResModal.fileSize})</span>
                    </a>
                    <a
                      href={selectedResModal.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-navy"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                    >
                      <Eye size={16} />
                      <span>Abrir PDF en pestaña</span>
                    </a>
                    <button
                      className="btn btn-outline-navy"
                      onClick={() => setSelectedResModal(null)}
                    >
                      Cerrar
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 4. CONSEJO DEL FONACIDE */}
            {activeTab === 'fonacide' && !showFonacidePortal && (
              <div className="trans-panel">
                <div className="section-header-compact">
                  <span className="eyebrow-accent">INVERSIÓN EN EDUCACIÓN PÚBLICA</span>
                  <h2>Consejo Municipal del FONACIDE</h2>
                  <p>Destino, ejecución y rendición de cuentas de los recursos para infraestructura escolar y alimentación escolar.</p>
                </div>

                <div className="fonacide-summary-grid">
                  <div className="fonacide-card">
                    <b>50% Infraestructura</b>
                    <span>Construcción de aulas, sanitarios sexados y tinglados en escuelas vulnerables de Luque.</span>
                  </div>
                  <div className="fonacide-card">
                    <b>30% Almuerzo Escolar</b>
                    <span>Distribución diaria de raciones alimentarias balanceadas a niños del nivel inicial y básico.</span>
                  </div>
                  <div className="fonacide-card">
                    <b>20% Proyectos Educativos</b>
                    <span>Equipamiento de salas de informática, mobiliario pedagógico y material didáctico.</span>
                  </div>
                </div>

                <div className="fonacide-reports-list">
                  <h3>Informes de Gestión y Actas del Consejo</h3>
                  <div className="report-row">
                    <FileText size={18} />
                    <div className="report-info">
                      <b>Informe Trimestral de Ejecución FONACIDE - Cuarto Trimestre</b>
                      <small>Enviado a la Contraloría General de la República y Ministerio de Economía</small>
                    </div>
                    <a
                      href="./resoluciones/ejecucion-gastos-cuatrimestre.pdf"
                      download="Informe_Ejecucion_FONACIDE_Luque.pdf"
                      className="btn-download-doc"
                    >
                      <Download size={14} /> PDF Oficial
                    </a>
                  </div>
                  <div className="report-row">
                    <FileText size={18} />
                    <div className="report-info">
                      <b>Plan de Obras Priorizadas en Escuelas Públicas de Luque</b>
                      <small>Aprobado por el Consejo Comunal de Educación</small>
                    </div>
                    <button
                      type="button"
                      className="btn-download-doc"
                      onClick={openFonacidePortal}
                    >
                      <Eye size={14} /> Ver Rendición de Cuentas
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'fonacide' && showFonacidePortal && (
              <div className="trans-panel fonacide-portal-panel">
                <div className="fonacide-hero-banner">
                  <div className="fonacide-hero-brand">
                    <div className="fonacide-hero-logo-box">
                      <img src="./fonacide/FONACIDE.png" alt="Consejo del FONACIDE Luque" />
                    </div>
                    <div className="fonacide-hero-text">
                      <span className="fonacide-hero-eyebrow">CONSEJO DEL FONACIDE · RENDICIÓN DE CUENTAS</span>
                      <h2>Plan de Obras Priorizadas en Escuelas Públicas</h2>
                      <p>
                        Informes cuatrimestrales de ejecución de ingresos, ejecución de gastos y Anexos B 01-08
                        disponibles directamente dentro de nuestro portal municipal (Períodos 2020–2024).
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline-navy fonacide-back-btn"
                    onClick={() => {
                      setShowFonacidePortal(false);
                      setSelectedFonacideDoc(null);
                      window.location.hash = '#fonacide';
                    }}
                  >
                    <ArrowLeft size={15} />
                    <span>Volver a FONACIDE</span>
                  </button>
                </div>

                <div className="fonacide-year-tabs" role="tablist" aria-label="Seleccionar período de FONACIDE">
                  <button
                    type="button"
                    className={fonacideYear === 'Todos' ? 'active' : ''}
                    onClick={() => setFonacideYear('Todos')}
                    role="tab"
                    aria-selected={fonacideYear === 'Todos'}
                  >
                    Todos los Períodos
                  </button>
                  {fonacideReports.map(({ year }) => (
                    <button
                      type="button"
                      key={year}
                      className={fonacideYear === year ? 'active' : ''}
                      onClick={() => setFonacideYear(year)}
                      role="tab"
                      aria-selected={fonacideYear === year}
                    >
                      Período {year}
                    </button>
                  ))}
                </div>

                {fonacideReports
                  .filter(({ year }) => fonacideYear === 'Todos' || year === fonacideYear)
                  .map(({ year, periods }) => (
                    <div className="fonacide-year-section" key={year}>
                      <div className="fonacide-year-heading">
                        <h3>Período {year}</h3>
                        <span>3 Cuatrimestres · Documentación PDF Oficial</span>
                      </div>
                      <div className="fonacide-period-grid">
                        {periods.map((period) => (
                          <article className="fonacide-period-card" key={period.name}>
                            <div className="fonacide-period-card-head">
                              <Calendar size={18} />
                              <h4>{period.name}</h4>
                            </div>
                            <ul>
                              {period.documents.map(([title, url], idx) => (
                                <li key={\`\${year}-\${period.name}-\${idx}\`}>
                                  <button
                                    type="button"
                                    className="fonacide-doc-btn"
                                    onClick={() =>
                                      setSelectedFonacideDoc({
                                        year,
                                        periodName: period.name,
                                        title,
                                        url,
                                      })
                                    }
                                  >
                                    <span className="fonacide-doc-btn-main">
                                      <FileText size={16} />
                                      <span>{title}</span>
                                    </span>
                                    <span className="gestion-pdf-tag">PDF</span>
                                  </button>
                                </li>
                              ))}
                            </ul>
                          </article>
                        ))}
                      </div>
                    </div>
                  ))}

                <div className="fonacide-portal-note">
                  <Info size={18} />
                  <p>
                    Todos los documentos del Consejo del FONACIDE están alojados localmente dentro de este portal para consulta
                    directa en línea y descarga sin redireccionar a enlaces externos.
                  </p>
                </div>

                {/* MODAL LOCAL DE VISUALIZACIÓN PDF FONACIDE */}
                {selectedFonacideDoc && (
                  <div
                    className="resolucion-modal-backdrop"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="fonacide-pdf-modal-title"
                    onClick={(e) => {
                      if (e.target === e.currentTarget) setSelectedFonacideDoc(null);
                    }}
                  >
                    <div className="resolucion-modal-container gestion-detail-modal">
                      <div className="resolucion-modal-header">
                        <div>
                          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                            <span style={{ background: '#f5a623', color: '#0b2265', fontWeight: '800', fontSize: '0.74rem', padding: '3px 9px', borderRadius: '4px', textTransform: 'uppercase' }}>
                              Período {selectedFonacideDoc.year}
                            </span>
                            <span style={{ background: 'rgba(255,255,255,0.18)', color: '#ffffff', fontSize: '0.74rem', padding: '3px 9px', borderRadius: '4px', fontWeight: '600' }}>
                              {selectedFonacideDoc.periodName}
                            </span>
                          </div>
                          <h3 id="fonacide-pdf-modal-title">{selectedFonacideDoc.title}</h3>
                        </div>
                        <button
                          type="button"
                          className="resolucion-modal-close"
                          onClick={() => setSelectedFonacideDoc(null)}
                          aria-label="Cerrar visor PDF"
                        >
                          <X size={20} />
                        </button>
                      </div>

                      <div className="resolucion-modal-body">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.85rem' }}>
                          <span style={{ fontSize: '0.86rem', color: '#475569', fontWeight: 600 }}>
                            Rendición de Cuentas del Consejo del FONACIDE — Municipalidad de Luque
                          </span>
                          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                            <a
                              href={selectedFonacideDoc.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-source-doc"
                            >
                              <Eye size={14} />
                              <span>Abrir PDF en pestaña</span>
                            </a>
                            <a
                              href={selectedFonacideDoc.url}
                              download
                              className="btn-download-doc"
                            >
                              <Download size={14} />
                              <span>Descargar PDF</span>
                            </a>
                          </div>
                        </div>

                        <div className="gestion-pdf-viewer-frame">
                          <iframe
                            src={selectedFonacideDoc.url}
                            title={\`\${selectedFonacideDoc.title} (\${selectedFonacideDoc.year})\`}
                            style={{ width: '100%', height: '500px', border: 0, display: 'block' }}
                          />
                        </div>
                      </div>

                      <div className="modal-footer" style={{ padding: '1rem 1.5rem', background: '#f8fafc', borderTop: '1px solid #e2e8f0', marginTop: 0 }}>
                        <button
                          type="button"
                          className="btn btn-outline-dark"
                          onClick={() => setSelectedFonacideDoc(null)}
                        >
                          <ArrowLeft size={15} />
                          <span>Volver a Períodos FONACIDE</span>
                        </button>
                        <a href={selectedFonacideDoc.url} download className="btn btn-navy">
                          <Download size={15} />
                          <span>Descargar PDF Oficial</span>
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 5. PRESUPUESTO GENERAL */}
            {activeTab === 'presupuesto' && (
              <div className="trans-panel">
                <div className="section-header-compact">
                  <span className="eyebrow-accent">EQUILIBRIO FISCAL Y RECURSOS</span>
                  <h2>Presupuesto General de la Municipalidad de Luque</h2>
                  <p>Detalle de ingresos genuinos, transferencias del Estado paraguayo y destino del gasto social y de capital.</p>
                </div>

                <div className="presupuesto-grid">
                  <div className="presupuesto-box">
                    <span className="presupuesto-label">Ingresos Genuinos Corrientes</span>
                    <b>+Gs. 115.000 Millones</b>
                    <small>Impuesto inmobiliario, patentes, rodados y tasas de servicios</small>
                  </div>
                  <div className="presupuesto-box">
                    <span className="presupuesto-label">Inversión en Obras de Capital</span>
                    <b>+Gs. 45.000 Millones</b>
                    <small>Pavimentación asfáltica, empedrados, puentes y desagües pluviales</small>
                  </div>
                  <div className="presupuesto-box">
                    <span className="presupuesto-label">Servicios Personales y Salud</span>
                    <b>Gs. 38.000 Millones</b>
                    <small>Cuadrillas de aseo urbano, policía de tránsito y centros USF</small>
                  </div>
                </div>

                <div className="presupuesto-download-cta">
                  <p>Descargá el Balance General y Estado de Resultados consolidado dictaminado por auditoría externa.</p>
                  <a
                    href="/resoluciones/ejecucion-ingresos-cuatrimestre.pdf"
                    download="Ejecucion_Presupuestaria_Ingresos_Luque.pdf"
                    className="btn btn-navy"
                  >
                    <Download size={16} />
                    <span>Descargar Balance General y Cuadro de Ejecución Anual (PDF)</span>
                  </a>
                </div>

                {renderIncisosSection({
                  titleId: 'presupuesto-documents-title',
                  eyebrow: 'DOCUMENTACIÓN LOCAL · INFORME DE INGRESOS Y GASTOS',
                  heading: 'PRESUPUESTO GENERAL',
                  lead: 'Informes cuatrimestrales de ingresos y gastos y presupuestos generales disponibles localmente por período (2020–2026), sin redirecciones externas.',
                  items: presupuestoDocumentGroups,
                })}

                {renderLocalPdfModal('presupuesto-pdf-modal-title')}
              </div>
            )}

            {/* 6. PATIP (PLAN ANUAL DE TRANSPARENCIA) */}
            {activeTab === 'patip' && !showMecipPortal && (
              <div className="trans-panel">
                <div className="section-header-compact">
                  <span className="eyebrow-accent">INTEGRIDAD Y CONTROL INTERNO</span>
                  <h2>PATIP: Plan Anual de Transparencia e Integridad Pública</h2>
                  <p>Monitoreo del MECIP y la Secretaría Nacional Anticorrupción (SENAC) para prevenir irregularidades.</p>
                </div>

                <div className="patip-cards-row">
                  <div className="patip-detail-card">
                    <ShieldCheck size={28} className="patip-icon" />
                    <h3>Matriz de Cumplimiento PATIP</h3>
                    <p>Evaluación semestral de los 10 estándares de integridad pública, canales de denuncia y código de ética.</p>
                    <span className="patip-local-badge">{patipDocuments.length} documentos PDF disponibles localmente</span>
                  </div>
                  <div className="patip-detail-card">
                    <FolderOpen size={28} className="patip-icon" />
                    <h3>Control Interno Institucional MECIP</h3>
                    <p>Manuales de procedimientos, mapas de riesgos operativos y protocolos de auditoría interna continua.</p>
                    <a
                      href="#patip/control-interno-mecip"
                      className="btn-link"
                    >
                      <span>Ver Informes en Portal Comunal</span> →
                    </a>
                  </div>
                </div>

                <div className="patip-documents-section">
                  <div className="patip-documents-heading">
                    <div>
                      <span className="eyebrow-accent">DOCUMENTACIÓN OFICIAL</span>
                      <h3>Documentos de Matriz de Cumplimiento PATIP</h3>
                    </div>
                    <span>{patipDocuments.length} archivos locales</span>
                  </div>
                  <div className="patip-documents-grid">
                    {patipDocuments.map((document) => (
                      <a
                        key={document.url}
                        href={document.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="patip-document-link"
                      >
                        <FileText size={18} />
                        <span>{document.title}</span>
                        <span className="gestion-pdf-tag">PDF</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'patip' && showMecipPortal && (
              <div className="trans-panel mecip-portal-panel">
                <div className="section-header-compact">
                  <span className="eyebrow-accent">CONTROL INTERNO INSTITUCIONAL</span>
                  <h2>Documentación MECIP</h2>
                  <p>Políticas, resoluciones, planes y documentos oficiales del Sistema de Control Interno de la Municipalidad de Luque.</p>
                </div>
                <div className="mecip-sections">
                  {mecipSections.map((section) => (
                    <section className="mecip-section" key={section.title}>
                      <h3>{section.title}</h3>
                      <div className="patip-documents-grid">
                        {section.files.map((file) => (
                          <a key={\`\${section.title}-\${file}\`} href={\`./mecip/\${file}\`} target="_blank" rel="noopener noreferrer" className="patip-document-link">
                            <FileText size={18} />
                            <span>{formatMecipTitle(file)}</span>
                            <span className="gestion-pdf-tag">PDF</span>
                          </a>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              </div>
            )}

            {/* 7. LEY 5189/14 (SALARIOS Y REMUNERACIONES) */}
            {activeTab === 'ley5189' && (
              <div className="trans-panel ley5189-intro-panel">
                <div className="section-header-compact">
                  <span className="eyebrow-accent">TRANSPARENCIA RETRIBUTIVA</span>
                  <h2>Cumplimiento de la Ley 5189/2014</h2>
                  <p>Publicación periódica y obligatoria de la estructura orgánica, nómina completa y salarios de funcionarios.</p>
                </div>

                <div className="ley-info-banner">
                  <CheckCircle size={24} />
                  <div>
                    <b>Publicación Actualizada Mensualmente</b>
                    <p>Contiene la lista nominal de funcionarios nombrados y contratados, cargo, dependencia y remuneración bruta/neta percibida.</p>
                  </div>
                </div>

                <div className="salary-month-buttons">
                  <a
                    href="#ley-5189/nomina-salarial-vigente"
                    className="btn btn-outline-navy"
                  >
                    <Eye size={15} /> Nómina Salarial Vigente
                  </a>
                  <a
                    href="/resoluciones/altas-y-bajas-2026-ley-7089.pdf"
                    download="Estructura_Personal_Directivo_2026.pdf"
                    className="btn btn-outline-navy"
                  >
                    <Download size={15} /> Estructura y Cuadro de Personal Directivo 2026 (PDF)
                  </a>
                  <a
                    href="https://informacionpublica.paraguay.gov.py/#!/solicitud/list"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-navy"
                  >
                    <ExternalLink size={15} /> Portal Unificado de Datos Abiertos
                  </a>
                </div>

                {renderIncisosSection({
                  titleId: 'ley5189-incisos-title',
                  eyebrow: 'DOCUMENTACIÓN LOCAL · ARTÍCULOS E INCISOS',
                  heading: 'Información Pública Obligatoria — Ley 5189/2014',
                  lead: 'Que establece la obligatoriedad de la provisión de informaciones en el uso de los recursos públicos sobre remuneraciones y otras retribuciones asignadas al servidor público de la República del Paraguay.',
                  items: ley5189Incisos,
                })}

                {renderLocalPdfModal('ley5189-pdf-modal-title')}
              </div>
            )}

            {activeTab === 'ley5189' && showNominaPortal && (
              <div className="trans-panel fonacide-portal-panel">
                <div className="fonacide-hero-banner">
                  <div className="fonacide-hero-brand">
                    <div className="fonacide-hero-logo-box">
                      <img src="./Logo_nuevo_muni_.png" alt="Municipalidad de Luque - Ley 5189/2014" />
                    </div>
                    <div className="fonacide-hero-text">
                      <span className="fonacide-hero-eyebrow">CUMPLIMIENTO DE LA LEY 5189/2014 · TRANSPARENCIA RETRIBUTIVA</span>
                      <h2>Nómina Salarial Vigente</h2>
                      <p>
                        Planillas mensuales y resúmenes anuales de salarios de funcionarios disponibles directamente
                        dentro de nuestro portal municipal (Períodos 2022–2026).
                      </p>
                    </div>
                  </div>
                </div>

                <div className="fonacide-year-tabs" role="tablist" aria-label="Seleccionar período de Nómina Salarial">
                  <button
                    type="button"
                    className={nominaPeriodFilter === 'Todos' ? 'active' : ''}
                    onClick={() => setNominaPeriodFilter('Todos')}
                    role="tab"
                    aria-selected={nominaPeriodFilter === 'Todos'}
                  >
                    Todos los Períodos
                  </button>
                  {nominaSalarialPeriods.map(({ period }) => (
                    <button
                      type="button"
                      key={period}
                      className={nominaPeriodFilter === period ? 'active' : ''}
                      onClick={() => setNominaPeriodFilter(period)}
                      role="tab"
                      aria-selected={nominaPeriodFilter === period}
                    >
                      {period}
                    </button>
                  ))}
                </div>

                {nominaSalarialPeriods
                  .filter(({ period }) => nominaPeriodFilter === 'Todos' || period === nominaPeriodFilter)
                  .map(({ period, subtitle, columns }) => (
                    <div className="fonacide-year-section" key={period}>
                      <div className="fonacide-year-heading">
                        <h3>{period}</h3>
                        <span>{subtitle}</span>
                      </div>
                      <div className="ley5282-documents-groups">
                        {columns.map((col) => (
                          <details className="ley5282-document-group" key={col.name}>
                            <summary>
                              <span>{col.name}</span>
                              <small>
                                {col.documents.length} documento{col.documents.length !== 1 ? 's' : ''}
                              </small>
                            </summary>
                            <div className="ley5282-document-list">
                              {col.documents.map(([title, url], idx) => (
                                <button
                                  key={\`\${period}-\${col.year}-\${idx}\`}
                                  type="button"
                                  className="ley5282-document-button"
                                  onClick={() =>
                                    setSelectedNominaDoc({
                                      period,
                                      year: col.year,
                                      columnName: col.name,
                                      title,
                                      url,
                                    })
                                  }
                                >
                                  <FileText size={18} aria-hidden="true" />
                                  <span>{title}</span>
                                  <Eye size={17} aria-hidden="true" />
                                </button>
                              ))}
                            </div>
                          </details>
                        ))}
                      </div>
                    </div>
                  ))}

                <div className="fonacide-portal-note">
                  <Info size={18} />
                  <p>
                    Todas las planillas de Nómina Salarial Vigente de la Ley 5189/2014 están alojadas localmente dentro
                    de este portal para consulta directa en línea y descarga sin redireccionar a enlaces externos.
                  </p>
                </div>

                {/* MODAL LOCAL DE VISUALIZACIÓN PDF NÓMINA SALARIAL */}
                {selectedNominaDoc && (
                  <div
                    className="resolucion-modal-backdrop"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="nomina-pdf-modal-title"
                    onClick={(e) => {
                      if (e.target === e.currentTarget) setSelectedNominaDoc(null);
                    }}
                  >
                    <div className="resolucion-modal-container gestion-detail-modal">
                      <div className="resolucion-modal-header">
                        <div>
                          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                            <span style={{ background: '#f5a623', color: '#0b2265', fontWeight: '800', fontSize: '0.74rem', padding: '3px 9px', borderRadius: '4px', textTransform: 'uppercase' }}>
                              {selectedNominaDoc.period}
                            </span>
                            <span style={{ background: 'rgba(255,255,255,0.18)', color: '#ffffff', fontSize: '0.74rem', padding: '3px 9px', borderRadius: '4px', fontWeight: '600' }}>
                              {selectedNominaDoc.columnName}
                            </span>
                          </div>
                          <h3 id="nomina-pdf-modal-title">{selectedNominaDoc.title}</h3>
                        </div>
                        <button
                          type="button"
                          className="resolucion-modal-close"
                          onClick={() => setSelectedNominaDoc(null)}
                          aria-label="Cerrar visor PDF"
                        >
                          <X size={20} />
                        </button>
                      </div>

                      <div className="resolucion-modal-body">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.85rem' }}>
                          <span style={{ fontSize: '0.86rem', color: '#475569', fontWeight: 600 }}>
                            Nómina Salarial Vigente · Ley 5189/2014 — Municipalidad de Luque
                          </span>
                          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                            <a
                              href={selectedNominaDoc.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-source-doc"
                            >
                              <Eye size={14} />
                              <span>Abrir PDF en pestaña</span>
                            </a>
                            <a
                              href={selectedNominaDoc.url}
                              download
                              className="btn-download-doc"
                            >
                              <Download size={14} />
                              <span>Descargar PDF</span>
                            </a>
                          </div>
                        </div>

                        <div className="gestion-pdf-viewer-frame">
                          <iframe
                            src={selectedNominaDoc.url}
                            title={\`\${selectedNominaDoc.title} (\${selectedNominaDoc.year})\`}
                            style={{ width: '100%', height: '500px', border: 0, display: 'block' }}
                          />
                        </div>
                      </div>

                      <div className="modal-footer" style={{ padding: '1rem 1.5rem', background: '#f8fafc', borderTop: '1px solid #e2e8f0', marginTop: 0 }}>
                        <button
                          type="button"
                          className="btn btn-outline-dark"
                          onClick={() => setSelectedNominaDoc(null)}
                        >
                          <ArrowLeft size={15} />
                          <span>Volver a Nómina Salarial</span>
                        </button>
                        <a href={selectedNominaDoc.url} download className="btn btn-navy">
                          <Download size={15} />
                          <span>Descargar PDF Oficial</span>
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 8. LEY 5282/14 (ACCESO A LA INFORMACIÓN PÚBLICA) */}
            {activeTab === 'ley5282' && (
              <div className="trans-panel">
                <div className="section-header-compact">
                  <span className="eyebrow-accent">DERECHO CIUDADANO FUNDAMENTAL</span>
                  <h2>Ley 5282/2014 de Libre Acceso Ciudadano a la Información</h2>
                  <p>Toda persona tiene derecho a solicitar y recibir información completa, veraz, adecuada y oportuna de las fuentes públicas.</p>
                </div>

                <div className="ley5282-steps-card">
                  <h3>¿Cómo realizar una solicitud formal bajo la Ley 5282?</h3>
                  <ol>
                    <li>Ingresá al Portal Nacional de Información Pública del Paraguay o presentá una nota física en Mesa de Entrada de Luque.</li>
                    <li>Describí con claridad el documento, presupuesto o resolución que necesitás consultar.</li>
                    <li>La Municipalidad de Luque tiene un plazo legal máximo improrrogable de 15 días hábiles para dar respuesta formal.</li>
                    <li>El trámite es completamente gratuito en formato digital (PDF / Datos Abiertos).</li>
                  </ol>
                  <a
                    href="https://informacionpublica.paraguay.gov.py/#!/solicitud/list"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-navy"
                  >
                    <span>Ir al Portal Unificado de Información Pública (informacionpublica.paraguay.gov.py)</span>
                    <ExternalLink size={16} />
                  </a>
                </div>

                {renderIncisosSection({
                  titleId: 'ley5282-documents-title',
                  eyebrow: 'DOCUMENTACIÓN LOCAL',
                  heading: 'Información pública disponible',
                  lead: 'Articulo 8° Regla general. Las fuentes públicas deben mantener actualizadas y a disposición del público en forma constante, como mínimo, las siguientes informaciones:',
                  items: ley5282DocumentGroups,
                })}

                {renderLocalPdfModal('ley5282-pdf-modal-title')}
              </div>
            )}

            {/* 9. LEY 7089/23 (CONFLICTO DE INTERESES) */}
            {activeTab === 'ley7089' && (
              <div className="trans-panel">
                <div className="section-header-compact">
                  <span className="eyebrow-accent">RÉGIMEN DE INTEGRIDAD</span>
                  <h2>Ley N° 7089/2023 de Conflicto de Intereses</h2>
                  <p>Mecanismos de prevención, control y sanción de conflictos de intereses en la función pública municipal.</p>
                </div>

                <div className="ley7089-content-box">
                  <div className="ley7089-item">
                    <b>Declaraciones Juradas de Intereses</b>
                    <p>Presentadas ante la Contraloría General de la República por el Intendente, Concejales y Directores.</p>
                  </div>
                  <div className="ley7089-item">
                    <b>Registro de Altas y Bajas</b>
                    <p>Publicación de resoluciones de designación, cese y parentesco conforme al artículo 14 de la Ley 7089.</p>
                  </div>
                  <div className="ley7089-actions">
                    <a
                      href="./resoluciones/altas-y-bajas-2026-ley-7089.pdf"
                      download="Altas_y_Bajas_2026_Ley_7089_Luque.pdf"
                      className="btn btn-navy"
                    >
                      <Download size={15} />
                      <span>Descargar Altas y Bajas 2026 (PDF Oficial • 3.2 MB)</span>
                    </a>
                    <a
                      href="./resoluciones/altas-y-bajas-2025-ley-7089.pdf"
                      download="Altas_y_Bajas_2025_Ley_7089_Luque.pdf"
                      className="btn btn-outline-navy"
                    >
                      <Download size={15} />
                      <span>Descargar Altas y Bajas 2025 (PDF Oficial • 2.6 MB)</span>
                    </a>
                    <button
                      className="btn btn-gold"
                      onClick={() => handleTabChange('resoluciones')}
                    >
                      <Eye size={15} />
                      <span>Ver Repositorio Completo en Resoluciones</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
`,re=[{id:"licencia-conducir",title:"Licencia de conducir",description:"Expedición, renovación quinquenal y revalidación anual de registros particulares y profesionales.",icon:"🚘",tag:"Tránsito y Seguridad",requirements:["Cédula de Identidad policial vigente (original y fotocopia)","Certificado de vida y residencia expedido por la comisaría de Luque","Certificado de primeros auxilios (Cruz Roja o Bomberos Voluntarios de Luque)","Aprobación de examen psicotécnico y vista en el local municipal","Test teórico y práctico en la pista de tránsito municipal"],schedule:"Lunes a viernes de 07:00 a 13:00",location:"Dirección de Tránsito y Seguridad Vial (Sede Central)",onlineAvailable:!1},{id:"habilitacion-vehicular",title:"Habilitación de rodados",description:"Inspección técnica municipal, pago de patentes y emisión de habilitación anual de vehículos.",icon:"🚗",tag:"Tránsito y Seguridad",requirements:["Cédula verde del vehículo (título de propiedad original)","Última boleta de habilitación al día","Cédula de Identidad del propietario","Inspección visual técnica realizada en el tinglado municipal"],schedule:"Lunes a viernes de 07:00 a 13:00",location:"Ventanilla Única de Tránsito y Cajas",onlineAvailable:!0},{id:"impuesto-inmobiliario",title:"Impuesto inmobiliario",description:"Liquidación y pago del impuesto territorial, tasas de recolección y conservación de pavimentos.",icon:"🏠",tag:"Recaudaciones",requirements:["Número de cuenta corriente catastral del inmueble en Luque","Cédula del titular o comprobante de pago del año anterior","Descuentos por pago al contado en los primeros meses del año"],schedule:"Lunes a viernes de 07:00 a 13:00",location:"Dirección de Recaudaciones e Impuesto Inmobiliario",onlineAvailable:!0},{id:"patentes-comerciales",title:"Patentes comerciales e industriales",description:"Apertura, renovación y fiscalización de comercios, industrias y profesionales independientes.",icon:"🏪",tag:"Recaudaciones",requirements:["Copia de RUC emitido por la DNIT / SET","Contrato de locación o título del inmueble comercial en Luque","Constancia de no adeudar tributos municipales","Inspección de salubridad y seguridad contra incendios"],schedule:"Lunes a viernes de 07:00 a 13:00",location:"Departamento de Patentes Comerciales",onlineAvailable:!1},{id:"obras-particulares",title:"Aprobación de planos y obras",description:"Permiso municipal de edificación, regularización de construcciones y certificados catastrales.",icon:"🏗️",tag:"Obras y Urbanismo",requirements:["3 juegos de planos arquitectónicos firmados por profesional habilitado","Título del inmueble o constancia de posesión municipal","Impuesto inmobiliario cancelado al año vigente","Formulario de solicitud de permiso de construcción"],schedule:"Lunes a viernes de 07:00 a 12:30",location:"Dirección de Obras Particulares y Catastro",onlineAvailable:!1},{id:"informacion-publica",title:"Acceso a la información pública",description:"Solicitud ciudadana de datos, presupuestos y resoluciones conforme a la Ley Nacional 5282/2014.",icon:"📄",tag:"Transparencia",requirements:["Solicitud mediante el formulario oficial o portal digital unificado","Descripción puntual de la información o documento requerido","Identificación del solicitante (garantía de gratuidad conforme a la ley)"],schedule:"Recepción digital 24/7 / Atención presencial 07:00 a 13:00",location:"Oficina de Acceso a la Información Pública (OIP)",onlineAvailable:!0},{id:"aseo-urbano",title:"Aseo urbano y reclamos vecinales",description:"Canal oficial para denuncias de baches, luminarias rotas, podas y recolección de residuos.",icon:"🚜",tag:"Servicios Urbanos",requirements:["Dirección o referencia exacta de la calle y barrio de Luque","Descripción del inconveniente (bache, basura acumulada, desagüe)","Teléfono de contacto para seguimiento de cuadrilla municipal"],schedule:"Lunes a viernes de 07:00 a 13:00 / Guardias de emergencia",location:"Dirección de Servicios Urbanos y Gestión Ambiental",onlineAvailable:!0},{id:"cementerio-municipal",title:"Patrimonio y cementerios",description:"Arrendamiento de parcelas, mantenimiento y gestiones del Cementerio Municipal N° 1 y N° 2.",icon:"🏛️",tag:"Servicios Urbanos",requirements:["Certificado de defunción expedido por el Registro Civil","Copia de cédula del titular del arrendamiento","Comprobante de tasas de inhumación y mantenimiento al día"],schedule:"Atención administrativa: 07:00 a 13:00 / Visitas: 07:00 a 17:30",location:"Administración de Cementerios Municipales",onlineAvailable:!1}],di=["Todos","Tránsito y Seguridad","Recaudaciones","Obras y Urbanismo","Transparencia","Servicios Urbanos"],ui=[{category:"Obras y Vialidad",date:"Gestión Municipal",title:"Plan Integral de pavimentación y canalización pluvial en barrios de Luque",summary:"Las cuadrillas municipales avanzan con trabajos de recapado asfáltico y construcción de desagües en arterias claves de Isla Bogado, Laurelty y Cuarto Barrio.",image:"/santuario-luque-opt.jpg",readTime:"3 min de lectura",link:"https://www.luque.gov.py/"},{category:"Cultura y Tradición",date:"Identidad Luqueña",title:"Luque, Capital de la Música: Convocatoria abierta en la Escuela Municipal de Arte",summary:"Clases gratuitas de arpa paraguaya, guitarra y orfebrería en filigrana para niños y jóvenes en el Centro Cultural Municipal Balderrama.",image:"/arpa-luque.jpg",readTime:"2 min de lectura",link:"https://www.luque.gov.py/"},{category:"Desarrollo Urbano",date:"Comunidad",title:"Luque se consolida como polo turístico, deportivo y de convenciones",summary:"Con la presencia de la sede de la CONMEBOL y el Aeropuerto Silvio Pettirossi, la ciudad atrae inversiones estratégicas y fomenta el empleo local.",image:"/Barrios-y-lugares-turisticos-de-LuqueOPC1.jpg",readTime:"4 min de lectura",link:"#barrios"}],mi=[{value:"+300.000",label:"Vecinos Luqueños",desc:"Tercera ciudad más poblada de la República"},{value:"28",label:"Barrios y Compañías",desc:"Integrados con servicios y obras comunitarias"},{value:"1861",label:"Historia y Patrimonio",desc:"Primera estación de tren del Paraguay y tradición"},{value:"Azul y Oro",label:"Pasión e Identidad",desc:"Capital de la filigrana, el arpa y el deporte"}],V={name:"Abg. Hugo Adolfo Farías Aquino",title:"Intendente Municipal de Luque",quote:`"Hugo Adolfo Farías Aquino es abogado, empresario y servidor público luqueño, profundamente identificado con su ciudad, su historia y sus tradiciones. Proviene de una familia de arraigadas raíces luqueñas.
Es hijo de Osvaldo Ramón Farías Vergara y Aida Dianora Aquino de Farías. Creció junto a sus hermanos Osvaldo, Christian y Gustavo, en un entorno familiar estrechamente vinculado a la comunidad luqueña. Es padre de Hugo Sebastián y Hugo Jesús Farías.

Formación y trayectoria profesional
Abogado formado en la Universidad Nacional de Asunción, cuenta con experiencia tanto en el sector empresarial privado como en la administración pública.
Durante 14 años se desempeñó como juez de Faltas de la Municipalidad de Luque, función que le permitió conocer el funcionamiento institucional, la normativa municipal y distintas realidades de la comunidad. Posteriormente, renunció al cargo para dedicarse plenamente a su candidatura a la Intendencia Municipal.

Trayectoria y compromiso con Luque
Su vínculo con Luque está marcado por una historia familiar de varias generaciones, un profundo sentido de pertenencia y el compromiso de contribuir al desarrollo de la comunidad.
El 4 de octubre de 2026 fue electo intendente municipal de Luque mediante el voto ciudadano y asumió oficialmente sus funciones el 3 de noviembre de ese mismo año, para el periodo constitucional 2026–2031.

Visión de gestión
Al frente de la Municipalidad de Luque, orienta su gestión hacia el fortalecimiento de los servicios públicos, la modernización institucional, el desarrollo urbano y una administración cercana a la ciudadanía. Su visión se fundamenta en la responsabilidad, la transparencia, la planificación y el diálogo con los distintos sectores de la comunidad.
Con el orgullo de sus raíces y la responsabilidad de representar a su ciudad, Hugo Adolfo Farías Aquino asume el compromiso de trabajar por Un Luque Mejor, honrando su historia y proyectando su desarrollo hacia el futuro."`,image:"/Hugo Farias.jpeg"},ne=[{id:"transito",title:"Dirección de Seguridad y Tránsito",shortTitle:"Seguridad y Tránsito",logo:"/gestiones/direccion-transito.png",address:"Avda. Guillermo Leoz esq. Pasaje Santa Catalina",schedule:"Lun - Vie 07:00 a 13:00 hs | Sáb 07:00 a 11:00 hs",phone:"+59521 642-215 int. 161",accentColor:"#0b2265",items:[{id:"habilitaciones-vigencia-periodo-2022",title:"HABILITACIONES VIGENCIA PERIODO 2022",subtitle:"Calendario de vencimiento por terminación de chapa y aranceles",badge:"Habilitación Vehicular",summary:"Calendario oficial de vencimientos de habilitaciones vehiculares según la terminación numérica de la chapa del rodado.",scheduleTableTitle:"Calendario de Vencimiento (Terminación de Chapa)",scheduleRows:[{label:"Números 1 - 2",value:"FEBRERO"},{label:"Números 3 - 4",value:"MARZO"},{label:"Números 5 - 6",value:"ABRIL"},{label:"Números 7 - 8",value:"MAYO"},{label:"Números 9 - 0",value:"JUNIO"}],notes:["Los rodados que aún no poseen cédula verde serán considerados con vencimiento correspondiente al dígito 1.","Observación de costos: los montos son variados de acuerdo al modelo y año del vehículo."],requirements:["Cédula verde del vehículo (o factura/título en caso de primer empadronamiento)","Cédula de Identidad vigente del propietario","Última boleta de habilitación vehicular (en caso de renovación)","Inspección técnica visual realizada en el local municipal"]},{id:"registros-otros",title:"Registros Otros",subtitle:"Duplicado, revalidación y cancelación de licencias de conducir",badge:"Otros Trámites",summary:"Gestiones complementarias para duplicados por extravío/robo, revalidación anual y cancelación de registros de conducir.",requirements:["Para duplicado: Denuncia Policial vigente por extravío o sustracción","Para cancelación: Fotocopia de Cédula de Identidad Policial"],costsTitle:"Aranceles Oficiales",costs:[{label:"Duplicado",amount:"Gs. 52.317"},{label:"Revalidación",amount:"Gs. 17.000"},{label:"Cancelación",amount:"Gs. 26.800"},{label:"Revalidación y Cancelación",amount:"Gs. 40.000"}]},{id:"renovacion-y-revalidacion-de-registros",title:"Renovación y Revalidación de Registros",subtitle:"Requisitos y costos por categoría de licencia",badge:"Renovación y Revalidación",summary:"Trámite conjunto de renovación quinquenal y revalidación de la licencia de conducir emitida en la Municipalidad de Luque.",requirements:["Fotocopia de Cédula de Identidad Policial vigente","Certificado de Vista y Oído* (Sala de Examen en la Municipalidad — Costo examen: Gs. 50.000)"],costsTitle:"Costos de Renovación y Revalidación",costs:[{label:"Particular",amount:"Gs. 73.850"},{label:"Motociclista",amount:"Gs. 68.850"},{label:"Profesional B",amount:"Gs. 79.850"},{label:"Profesional C",amount:"Gs. 73.850"},{label:"Profesional B Superior",amount:"Gs. 85.850"},{label:"Profesional A",amount:"Gs. 92.850"}]},{id:"renovacion-de-registros",title:"Renovacion de Registros",subtitle:"Requisitos completos para renovación de licencias vencidas",badge:"Renovación",summary:"Documentación obligatoria y tasas municipales para renovar licencias de conducir vencidas en todas las categorías.",requirements:["Fotocopia de Cédula de Identidad Policial","Cédula de identidad civil paraguaya vigente","Declaración jurada de afecciones y/o adicciones","Examen médico psicofísico","Certificado de conocimientos básicos de primeros auxilios expedido por la ANTSV","Licencia de conducir anterior vencida","Certificado de vida y residencia vigente expedido por la Comisaría de su jurisdicción","Certificado de Vista y Oído* (Costo examen: Gs. 50.000 en sala municipal)"],costsTitle:"Costos de Renovación",costs:[{label:"Particular",amount:"Gs. 70.350"},{label:"Motociclista",amount:"Gs. 65.350"},{label:"Profesional B",amount:"Gs. 76.350"},{label:"Profesional C",amount:"Gs. 73.350"},{label:"Profesional B Superior",amount:"Gs. 82.350"},{label:"Profesional A",amount:"Gs. 89.350"}]},{id:"expedicion-de-registros",title:"Expedición de Registros",subtitle:"Primera emisión por categoría y aranceles vigentes",badge:"Primera Vez",summary:"Requisitos específicos por categoría para la expedición por primera vez de licencias de conducir en la Municipalidad de Luque.",categories:[{name:"Particular y Motociclista",items:["Fotocopia de Cédula de Identidad Policial","Declaración jurada de afecciones y/o adicciones","Examen médico psicotécnico","Examen teórico sobre conocimientos de conducción","Examen práctico de idoneidad conductiva","Certificado de conocimientos básicos de primeros auxilios","Comprobante de tipificación sanguínea","Certificado de vida y residencia","Certificado de Vista y Oído (*Sala de Examen en la Municipalidad - Sección de Registro)","Edad mínima: 18 años cumplidos"]},{name:"Categoría Profesional B",items:["Poseer 2 (dos) años de antigüedad de registro particular","Análisis de Tipificación Sanguínea","Certificado de Vista y Oído","Constancia de Vida y Residencia Policial","Edad mínima: 20 años cumplidos"]},{name:"Categoría Profesional C",items:["Fotocopia de Cédula de Identidad Policial","Análisis de Tipificación Sanguínea","Certificado de Vista y Oído","Constancia de Vida y Residencia Policial","Aprobar el examen teórico de Reglamento (*Sala de Examen en la Municipalidad)","Edad mínima: 20 años cumplidos"]},{name:"Categoría Profesional B Superior",items:["Poseer 2 (dos) años de antigüedad de registro Profesional B","Análisis de Tipificación Sanguínea","Certificado de Vista y Oído","Edad mínima: 20 años cumplidos","Realizar el curso de manejo en las escuelas autorizadas “Ybera” (San Lorenzo)"]},{name:"Categoría Profesional A",items:["Poseer 2 (dos) años de antigüedad de registro Profesional B","Presentar el carnet de registro Profesional B","Certificado de Vista y Oído","Edad mínima: 24 años cumplidos","Realizar el curso de manejo en las autoescuelas autorizadas “Ybera” (San Lorenzo)"]},{name:"Categoría Extranjero",items:["Fotocopia de Radicación temporal o cédula paraguaya","Fotocopia de pasaporte o cédula de su país de origen","Análisis de Tipificación Sanguínea","Certificado de Vista y Oído","Constancia de Vida y Residencia Policial","Aprobar el examen teórico de Reglamento (*Sala de Examen en la Municipalidad)","Licencia de conducir de su país vigente"]},{name:"Categoría Extranjero CONARE",items:["Fotocopia de pasaporte o cédula de su país de origen","Constancia expedida por la CONARE","Análisis de Tipificación Sanguínea","Certificado de Vista y Oído","Constancia de Vida y Residencia Policial","Edad mínima: 20 años cumplidos"]}],costsTitle:"Costos de Expedición",costs:[{label:"Particular",amount:"Gs. 85.200"},{label:"Motociclista",amount:"Gs. 80.200"},{label:"Profesional B",amount:"Gs. 91.200"},{label:"Profesional C",amount:"Gs. 85.800"},{label:"Profesional B Superior",amount:"Gs. 97.200"},{label:"Profesional A",amount:"Gs. 104.200"},{label:"Extranjero",amount:"Gs. 91.800"},{label:"Extranjeros CONARE (Refugiados)",amount:"Gs. 85.200"}]}]},{id:"recaudacion",title:"Dirección de Recaudación",shortTitle:"Recaudación",logo:"/gestiones/direccion-recaudacion.png",address:"Avda. Guillermo Leoz esq. Pasaje Santa Catalina",schedule:"Lun - Vie 07:00 a 13:00 hs | Sáb 07:00 a 11:00 hs",phone:"+59521 642-215 int. 161",accentColor:"#153896",items:[{id:"patentes-vendedores-ambulantes",title:"Patentes de Vendedores Ambulantes",subtitle:"Requisitos para aperturas y habilitación municipal",badge:"Apertura de Patente",summary:"Requisitos exigidos por la Dirección de Recaudación para la apertura y habilitación de patentes de vendedores ambulantes en Luque.",requirements:["Formulario de solicitud correspondiente (retirado en Mesa de Entrada / Recaudación)","Fotocopia de Cédula de Identidad vigente del solicitante","Certificado de Vida y Residencia expedido por la comisaría jurisdiccional","Autorización escrita del frentista (propietario o frentista del lugar de parada)","Fotocopia de Cédula de Identidad del frentista autorizante"]},{id:"patentes-profesionales",title:"Patentes Profesionales",subtitle:"Habilitación municipal para ejercicio profesional independiente",badge:"Apertura de Patente",summary:"Documentación obligatoria para la inscripción y obtención de la patente municipal de profesionales universitarios y técnicos.",requirements:["Formulario municipal correspondiente debidamente completado","Fotocopia de Cédula de Identidad (autenticada por escribanía)","Fotocopia de Título Universitario (autenticada por escribanía)","Fotocopia de Certificado Técnico (autenticado por escribanía, si corresponde)"],notes:["Importante: En caso de profesionales que firman planos (arquitectos, ingenieros, etc.), deberán presentar dos (2) copias autenticadas de cada documento."]},{id:"requisitos-para-clausura",title:"Requisitos para Clausura",subtitle:"Cese de actividades comerciales, industriales, profesionales o ambulantes",badge:"Clausura de Patente",summary:"Requisitos para solicitar el cierre o clausura definitiva de patentes comerciales e industriales, profesionales y de vendedores ambulantes.",notes:["Aplica para: Patentes Comerciales e Industriales, Patentes Profesionales y Patentes de Vendedores Ambulantes."],requirements:["Formulario de solicitud de clausura","Fotocopia de Cédula de Identidad del titular o representante legal","Comprobante de patente municipal al día hasta la fecha de solicitud de cierre"]},{id:"patentes-comerciales-e-industriales",title:"Patentes comerciales e industriales",subtitle:"Requisitos completos de apertura para comercios, empresas e industrias",badge:"Apertura Comercial",summary:"Requisitos exigidos para la apertura y habilitación de establecimientos comerciales, industriales y de servicios en el distrito de Luque.",requirements:["Formulario de solicitud de apertura municipal","Declaración jurada de capital / actividad económica","Fotocopia de Cédula de Identidad (Persona Física)","Fotocopia de Cédula de Identidad del Representante Legal (Persona Jurídica)","Constancia de inscripción de Persona Física o Jurídica (SET / DNIT)","Copia autenticada de Constitución de Sociedad (para Persona Jurídica)","Contrato de Alquiler vigente (en caso de local alquilado)","Recibo de Impuesto Inmobiliario del local al día (propio y/o alquilado)","Comprobante de pago por fumigación (Dirección de Salubridad de la Municipalidad de Luque)"]},{id:"conformacion-comisiones-vecinales",title:"Conformación de Comisiones Vecinales",subtitle:"Reconocimiento municipal y personería conforme a la Ordenanza 06/2024",badge:"Participación Ciudadana",summary:"Procedimiento y documentación requerida para la constitución, reconocimiento municipal y renovación de autoridades de comisiones vecinales dentro del municipio de Luque.",requirements:["Nota de solicitud de reconocimiento municipal dirigida al Intendente Municipal","Acta de Asamblea Constitutiva con firma de los vecinos participantes y nómina de la Comisión Directiva electa","Registro de socios/vecinos del barrio o compañía con nombre completo, firma y número de Cédula de Identidad","Fotocopia de Cédula de Identidad de los integrantes de la Comisión Directiva","Croquis de delimitación territorial del barrio o sector correspondiente (conforme a la Ordenanza Municipal Nº 06/2024)"],notes:['Reglamentado por la Ordenanza Municipal Nº 06/2024 ("Por la cual se reglamenta la constitución, funcionamiento y duración de las Comisiones Vecinales dentro del Municipio de Luque").'],pdfUrl:"/ordenanzas/ordenanza-06-2024-comisiones-vecinales.pdf",pdfLabel:"Ordenanza Municipal Nº 06/2024 - Comisiones Vecinales (PDF)"}]},{id:"patrimonio",title:"Dirección de Patrimonio",shortTitle:"Patrimonio",logo:"/gestiones/direccion-patrimonio.png",address:"Avda. Guillermo Leoz esq. Pasaje Santa Catalina",schedule:"Lun - Vie 07:00 a 13:00 hs | Visitas Cementerio: 07:00 a 17:30 hs",phone:"+59521 642-215 int. 161",accentColor:"#b37402",items:[{id:"usufructo-cementerio-municipal",title:"Usufructo de Cementerio Municipal",subtitle:"Arrendamiento y adjudicación de lotes en Cementerio N° 1 y N° 2",badge:"Cementerios Municipales",summary:"Gestión presencial para la concesión de usufructo, renovación y regularización de lotes o panteones en los cementerios municipales de Luque.",requirements:["Solicitud escrita ingresada por Mesa de Entrada dirigida a la Intendencia / Dirección de Patrimonio","Fotocopia de Cédula de Identidad vigente del titular solicitante","Verificación técnica de ubicación y disponibilidad de lote en la Administración de Cementerios","Liquidación y comprobante de pago de tasas municipales de usufructo y mantenimiento al día"],notes:["Atención presencial en Dirección de Patrimonio y Administración de Cementerios Municipales N° 1 y N° 2."]},{id:"traslado-de-feretro",title:"Traslado de Féretro",subtitle:"Autorización municipal de traslado dentro o fuera del cementerio",badge:"Cementerios Municipales",summary:"Autorización administrativa y sanitaria requerida para el traslado o reducción de féretros dentro del cementerio municipal o hacia otra jurisdicción.",requirements:["Nota de solicitud firmada por el familiar directo o titular del usufructo","Fotocopia de Cédula de Identidad del solicitante","Copia del Certificado de Defunción o constancia de inhumación original","Comprobante de tasas de mantenimiento y derecho de traslado al día","Constancia o autorización del cementerio / panteón de destino (en caso de traslado externo)"],notes:["Sujeto a verificación sanitaria y registro en la Administración de Cementerios Municipales."]},{id:"requisitos-para-inhumacion",title:"Requisitos para Inhumación",subtitle:"Documentación y tasas municipales para sepultura",badge:"Cementerios Municipales",summary:"Requisitos administrativos indispensables para autorizar y registrar una inhumación en el Cementerio Municipal N° 1 o N° 2 de Luque.",requirements:["Certificado de Defunción expedido por el Registro del Estado Civil (original y fotocopia)","Fotocopia de Cédula de Identidad del fallecido y del familiar o responsable solicitante","Título o constancia de usufructo del panteón o lote correspondiente con tasas de mantenimiento al día","Comprobante de pago de la tasa municipal de inhumación abonada en Cajas Municipales"],notes:["Atención administrativa en horario municipal (07:00 a 13:00 hs) y coordinación de guardias en la Administración de Cementerios."]}]},{id:"obras-particulares",title:"Dirección de Obras Particulares",shortTitle:"Obras Particulares",logo:"/gestiones/direccion-obras-particulares.png",address:"Avda. Guillermo Leoz esq. Pasaje Santa Catalina",schedule:"Lun - Vie 07:00 a 13:00 hs",phone:"+59521 642-215 int. 116",accentColor:"#0f766e",items:[{id:"solicitud-mesa-entrada-obras",title:"Solicitud Mesa de Entrada",subtitle:"Formulario oficial para presentación de expedientes en Obras Particulares",badge:"Documento PDF Oficial",summary:"Formulario oficial de Solicitud de Mesa de Entrada de la Dirección de Obras Particulares para iniciar trámites de construcción, planos y regularizaciones.",pdfUrl:"/gestiones/solicitud-mesa-entrada-obras-particulares.pdf",pdfLabel:"Solicitud Mesa de Entrada - Obras Particulares (PDF)",requirements:["Descargar y completar el formulario oficial de Mesa de Entrada","Adjuntar la documentación técnica exigida según la tipología de la obra","Presentar el expediente en Mesa de Entrada de la Municipalidad de Luque (Avda. Guillermo Leoz)"]},{id:"requisitos-aprobacion-planos-construccion",title:"Requisitos para aprobación de planos de construcción",subtitle:"Instructivo técnico oficial para presentación de planos edilicios",badge:"Documento PDF Oficial",summary:"Guía oficial de requisitos administrativos, legales y técnicos para la presentación y aprobación de planos de construcción en el municipio de Luque.",pdfUrl:"/gestiones/requisitos-aprobacion-planos-construccion.pdf",pdfLabel:"Requisitos para aprobación de planos de construcción (PDF)",requirements:["Consultar el listado completo de documentos en el instructivo PDF adjunto","Contar con firma de profesional habilitado con patente municipal al día","Impuesto inmobiliario del inmueble cancelado al ejercicio vigente"]},{id:"requisitos-aprobacion-planos-general",title:"Requisitos para aprobación de planos de construcción en general",subtitle:"Normativa y documentación para obras comerciales, industriales y generales",badge:"Documento PDF Oficial",summary:"Pliego oficial de requisitos para aprobación de planos de construcción en general (locales comerciales, industriales, ampliaciones y edificaciones especiales).",pdfUrl:"/gestiones/requisitos-aprobacion-planos-general.pdf",pdfLabel:"Requisitos para aprobación de planos en general (PDF)",requirements:["Revisar los requerimientos técnicos y de seguridad detallados en el PDF oficial","Presentar juegos de planos firmados por propietario y profesional responsable","Cumplir con las disposiciones de la Ordenanza Nº 08/93 y el POUT vigente"]},{id:"requisitos-planos-vivienda-unifamiliar-multifamiliar",title:"Req. para aprobación de planos de construcción Vivienda Unifamiliar y Multifamiliar",subtitle:"Requisitos específicos para proyectos habitacionales",badge:"Documento PDF Oficial",summary:"Requisitos oficiales de la Dirección de Obras Particulares para aprobación de planos de construcción de viviendas unifamiliares y multifamiliares.",pdfUrl:"/gestiones/requisitos-planos-vivienda-unifamiliar-multifamiliar.pdf",pdfLabel:"Requisitos Vivienda Unifamiliar y Multifamiliar (PDF)",requirements:["Consultar los requisitos específicos por tipo de vivienda en el PDF adjunto","Adjuntar título de propiedad e impuesto inmobiliario al día","Presentar planos arquitectónicos, sanitarios y estructurales según corresponda"]}]}],pi=["Registro de conducir","Habilitación de vehículos","Ordenanza 05/2024","Manual de funciones","Organigrama","PATIP","Ley 5189/14","Ley 7089/23","FONACIDE"],gi=[{title:"Manual de Funciones",href:"#ley-5282",type:"Documento institucional local",keywords:"organigrama estructura funciones municipalidad"},{title:"Organigrama Municipal",href:"#directores",type:"Estructura directiva",keywords:"direcciones funcionarios cargos gobierno"},{title:"Ordenanzas Municipales",href:"#ordenanzas-municipales",type:"Normativa municipal",keywords:"transito ordenamiento territorial tributos leyes"},{title:"Consejo del FONACIDE",href:"#fonacide/plan-obras-priorizadas",type:"Transparencia y Fondos"},{title:"Presupuesto General",href:"#presupuesto-general",type:"Finanzas públicas",keywords:"presupuesto ingresos gastos ejecucion financiera"},{title:"Denuncias o Consultas",href:"#denuncias-consultas",type:"Transparencia y ciudadanía",keywords:"reclamo formulario consulta queja codeni maltrato abuso ninos"},{title:"Normativas Legales Vigentes",href:"#ordenanzas-municipales",type:"Marco legal municipal",keywords:"leyes resoluciones ordenanzas reglamentos"},{title:"PATIP - Matriz de Seguimiento",href:"#patip",type:"Plan Anual de Transparencia",keywords:"integridad participacion informacion publica"},{title:"Ley 5189/14 - Salarios de Funcionarios",href:"#ley-5189",type:"Nómina y remuneraciones",keywords:"sueldos planilla funcionarios viaticos"},{title:"Ley 5282/14 - Libre Acceso a la Información",href:"#ley-5282",type:"Información pública",keywords:"pdf documentos transparencia derecho ciudadano"},{title:"Ley 7089/23 - Conflicto de Intereses",href:"#ley-7089",type:"Régimen de integridad",keywords:"declaracion jurada etica funcionarios"}],fi=[{title:"Inicio",href:"#inicio",type:"Portal municipal",keywords:"municipalidad luque tramites noticias servicios"},{title:"Historia de Luque",href:"#historia",type:"Ciudad",keywords:"historia cultura tradicion estacion tren filigrana arpa"},{title:"Lugares y edificios históricos",href:"#lugares-historicos",type:"Ciudad",keywords:"monumentos santuario iglesia museo turismo patrimonio"},{title:"Barrios y compañías",href:"#barrios",type:"Ciudad",keywords:"barrios companias mapa zonas vecinos equipamiento"},{title:"Recreación y espacios públicos",href:"#recreacion",type:"Ciudad",keywords:"plazas parques canchas deporte ciclovia actividades"},{title:"Eventos y festividades",href:"#eventos",type:"Ciudad",keywords:"agenda cultura festivales actividades celebraciones"},{title:"Mercados y ferias",href:"#mercados-ferias",type:"Ciudad",keywords:"mercado feria compras productores comerciantes"},{title:"Intendente Municipal",href:"#intendente",type:"Gobierno",keywords:"intendencia intendente gabinete autoridad municipal"},{title:"Junta Municipal y concejales",href:"#junta-municipal",type:"Gobierno",keywords:"junta concejales sesiones comisiones representantes"},{title:"Direcciones municipales",href:"#directores",type:"Gobierno",keywords:"directores direcciones funcionarios areas cargos"},{title:"Gestiones municipales",href:"#gestiones-municipales",type:"Servicios ciudadanos",keywords:"tramites requisitos habilitaciones patentes solicitudes"},{title:"Denuncias y consultas",href:"#denuncias-consultas",type:"Transparencia",keywords:"denuncia reclamo consulta formulario ciudadania"},{title:"Ordenanzas municipales",href:"#ordenanzas-municipales",type:"Transparencia",keywords:"ordenanza normativa ley reglamento transito tributos"},{title:"Resoluciones municipales",href:"#resoluciones-municipales",type:"Transparencia",keywords:"resolucion intendencia documentos oficial"},{title:"Consejo del FONACIDE",href:"#fonacide",type:"Transparencia",keywords:"fonacide escuelas obras fondos educacion"},{title:"Presupuesto General",href:"#presupuesto-general",type:"Transparencia",keywords:"presupuesto ingresos gastos finanzas rendicion cuentas"},{title:"PATIP",href:"#patip",type:"Transparencia",keywords:"plan anual integridad transparencia participacion"},{title:"Ley 5189/14: Nómina salarial",href:"#ley-5189",type:"Transparencia",keywords:"salarios sueldos funcionarios planilla remuneraciones"},{title:"Ley 5282/14: Acceso a la información",href:"#ley-5282",type:"Transparencia",keywords:"informacion publica documentos pdf transparencia solicitud"},{title:"Ley 7089/23: Conflicto de intereses",href:"#ley-7089",type:"Transparencia",keywords:"conflicto intereses integridad declaracion jurada etica"}],aa=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),ge=(t,n)=>{const u=aa(n).trim().split(/\s+/).filter(Boolean),p=aa([t.title,t.type,t.keywords,t.description].filter(Boolean).join(" "));return u.every(h=>p.includes(h))},hi=ne.flatMap(t=>t.items.map(n=>({title:n.title,type:t.shortTitle||t.title,description:JSON.stringify(n),href:`#gestiones-municipales/${n.id}`}))),bi=[["BarriosPage","Barrios y compañías","#barrios"],["EventosPage","Eventos y festividades","#eventos"],["GestionesPage","Gestiones municipales","#gestiones-municipales"],["GobiernoPage","Gobierno municipal","#intendente"],["HistoriaPage","Historia de Luque","#historia"],["LugaresHistoricosPage","Lugares históricos","#lugares-historicos"],["MercadosFeriasPage","Mercados y ferias","#mercados-ferias"],["RecreacionPage","Recreación y espacios públicos","#recreacion"],["TransparenciaPage","Portal de Transparencia","#ordenanzas-municipales"],["gestionesData","Gestiones municipales","#gestiones-municipales"],["content.js","Inicio y trámites ciudadanos","#inicio"],["App.jsx","Portal municipal de Luque","#inicio"]],yi=Object.assign({"../App.jsx":Ja,"./BarriosMap.jsx":Ya,"./Header.jsx":$a,"./HeroSlider.jsx":Za,"./SectionTitle.jsx":Wa,"./ServiceModal.jsx":Qa,"../data/content.js":Xa,"../data/gestionesData.js":Ka,"../pages/BarriosPage.jsx":ei,"../pages/EventosPage.jsx":ai,"../pages/GestionesPage.jsx":ii,"../pages/GobiernoPage.jsx":si,"../pages/HistoriaPage.jsx":oi,"../pages/LugaresHistoricosPage.jsx":ri,"../pages/MercadosFeriasPage.jsx":ni,"../pages/PageHero.jsx":ti,"../pages/RecreacionPage.jsx":li,"../pages/TransparenciaPage.jsx":ci}),Ci=Object.entries(yi).map(([t,n])=>{const u=bi.find(([p])=>t.includes(p));return u?{title:u[1],href:u[2],type:"Contenido del portal",description:n}:null}).filter(Boolean);function vi({isOpen:t,onClose:n,onSelectService:u}){const[p,h]=d.useState(""),g=d.useRef(null);if(d.useEffect(()=>(t?(setTimeout(()=>g.current?.focus(),50),document.body.style.overflow="hidden"):(document.body.style.overflow="",h("")),()=>{document.body.style.overflow=""}),[t]),d.useEffect(()=>{const i=r=>{r.key==="Escape"&&t&&n()};return window.addEventListener("keydown",i),()=>window.removeEventListener("keydown",i)},[t,n]),!t)return null;const o=p.trim(),b=o?re.filter(i=>ge({...i,keywords:`${i.tag} ${i.location} ${i.schedule} ${i.requirements.join(" ")}`},o)):[],C=o?gi.filter(i=>ge(i,o)):[],y=o?fi.filter(i=>ge(i,o)):[],A=o?hi.filter(i=>ge(i,o)):[],a=new Set([...y.map(i=>i.href),...C.map(i=>i.href),...A.map(i=>i.href)]),l=o?Ci.filter((i,r,f)=>ge(i,o)&&!a.has(i.href)&&f.findIndex(N=>N.href===i.href)===r):[];return e.jsxs("div",{className:"search-modal active",onClick:n,role:"dialog","aria-modal":"true","aria-label":"Buscador del portal municipal",children:[e.jsx("button",{className:"search-close",onClick:n,"aria-label":"Cerrar buscador",children:e.jsx(k,{size:28})}),e.jsxs("div",{className:"search-box",onClick:i=>i.stopPropagation(),children:[e.jsxs("div",{className:"search-input-wrap",children:[e.jsx(U,{size:24,className:"search-modal-icon"}),e.jsx("input",{ref:g,type:"text",className:"search-input",value:p,onChange:i=>h(i.target.value),placeholder:"¿Qué trámite, ordenanza o documento buscás?...","aria-label":"Campo de búsqueda"})]}),!o&&e.jsxs("div",{className:"search-keywords",children:[e.jsx("span",{children:"Búsquedas frecuentes:"}),pi.map(i=>e.jsx("button",{className:"kw-tag-btn",onClick:()=>h(i),children:i},i))]}),o&&e.jsxs("div",{className:"search-live-results",children:[y.length>0&&e.jsxs("div",{className:"results-group",children:[e.jsx("span",{className:"results-group-title",children:"Secciones del Portal"}),y.map(i=>e.jsxs("a",{href:i.href,onClick:n,className:"live-result-item",children:[e.jsxs("div",{className:"live-result-info",children:[e.jsx(R,{size:16,className:"live-icon"}),e.jsxs("div",{children:[e.jsx("b",{children:i.title}),e.jsx("small",{children:i.type})]})]}),e.jsx(G,{size:16})]},i.href))]}),C.length>0&&e.jsxs("div",{className:"results-group",children:[e.jsx("span",{className:"results-group-title",children:"Documentos y Normativas Oficiales"}),C.map(i=>e.jsxs("a",{href:i.href,onClick:n,className:"live-result-item",children:[e.jsxs("div",{className:"live-result-info",children:[e.jsx(R,{size:16,className:"live-icon"}),e.jsxs("div",{children:[e.jsx("b",{children:i.title}),e.jsx("small",{children:i.type})]})]}),e.jsx(G,{size:16})]},i.title))]}),b.length>0&&e.jsxs("div",{className:"results-group",children:[e.jsx("span",{className:"results-group-title",children:"Trámites y Servicios Ciudadanos"}),b.map(i=>e.jsxs("div",{className:"live-result-item clickable",onClick:()=>{n(),u(i)},children:[e.jsxs("div",{className:"live-result-info",children:[e.jsx("span",{className:"live-emoji",children:i.icon}),e.jsxs("div",{children:[e.jsx("b",{children:i.title}),e.jsxs("small",{children:[i.tag," · ",i.schedule]})]})]}),e.jsx("span",{className:"btn-view-pill",children:"Ver requisitos"})]},i.id))]}),A.length>0&&e.jsxs("div",{className:"results-group",children:[e.jsx("span",{className:"results-group-title",children:"Gestiones municipales"}),A.map(i=>e.jsxs("a",{href:i.href,onClick:n,className:"live-result-item",children:[e.jsxs("div",{className:"live-result-info",children:[e.jsx(R,{size:16,className:"live-icon"}),e.jsxs("div",{children:[e.jsx("b",{children:i.title}),e.jsx("small",{children:i.type})]})]}),e.jsx(G,{size:16})]},i.href))]}),l.length>0&&e.jsxs("div",{className:"results-group",children:[e.jsx("span",{className:"results-group-title",children:"Contenido del portal"}),l.map(i=>e.jsxs("a",{href:i.href,onClick:n,className:"live-result-item",children:[e.jsxs("div",{className:"live-result-info",children:[e.jsx(R,{size:16,className:"live-icon"}),e.jsxs("div",{children:[e.jsx("b",{children:i.title}),e.jsx("small",{children:i.type})]})]}),e.jsx(G,{size:16})]},i.href))]}),y.length===0&&C.length===0&&b.length===0&&A.length===0&&l.length===0&&e.jsxs("div",{className:"no-live-results",children:[e.jsxs("p",{children:["No se encontraron resultados para ",e.jsxs("strong",{children:['"',p,'"']}),"."]}),e.jsx("small",{children:'Probá con términos como "licencia", "barrio", "ordenanza" o "presupuesto".'})]})]})]})]})}function qe({eyebrow:t,title:n,description:u,action:p}){return e.jsxs("div",{className:"section-title",children:[e.jsxs("div",{className:"section-title-content",children:[t&&e.jsx("span",{className:"eyebrow",children:t}),e.jsx("h2",{children:n}),u&&e.jsx("p",{children:u})]}),p&&e.jsxs("a",{className:"text-link action-link",href:p.href,target:p.target||"_self",rel:p.rel||void 0,children:[e.jsx("span",{children:p.label}),e.jsx("span",{className:"arrow-icon",children:"↗"})]})]})}function Ei({service:t,onClose:n}){return d.useEffect(()=>{const u=p=>{p.key==="Escape"&&n()};return window.addEventListener("keydown",u),()=>window.removeEventListener("keydown",u)},[n]),t?e.jsx("div",{className:"modal-backdrop",onClick:n,role:"dialog","aria-modal":"true","aria-labelledby":"modal-title",children:e.jsxs("div",{className:"modal-content",onClick:u=>u.stopPropagation(),children:[e.jsxs("div",{className:"modal-header",children:[e.jsxs("div",{className:"modal-badge-row",children:[e.jsx("span",{className:"service-emoji","aria-hidden":"true",children:t.icon}),e.jsx("span",{className:"service-tag",children:t.tag}),t.onlineAvailable?e.jsx("span",{className:"badge-online",children:"Trámite Online Disponible"}):e.jsx("span",{className:"badge-presencial",children:"Trámite Presencial"})]}),e.jsx("button",{className:"modal-close",onClick:n,"aria-label":"Cerrar ventana de requisitos",children:e.jsx(k,{size:20})})]}),e.jsx("h3",{id:"modal-title",className:"modal-title",children:t.title}),e.jsx("p",{className:"modal-desc",children:t.description}),e.jsxs("div",{className:"modal-section",children:[e.jsx("h4",{children:"Requisitos y Documentación necesaria:"}),e.jsx("ul",{className:"requirements-list",children:t.requirements.map((u,p)=>e.jsxs("li",{children:[e.jsx(te,{size:16,className:"req-icon"}),e.jsx("span",{children:u})]},p))})]}),e.jsxs("div",{className:"modal-meta-grid",children:[e.jsxs("div",{className:"modal-meta-item",children:[e.jsx(Q,{size:16}),e.jsxs("div",{children:[e.jsx("strong",{children:"Horario de atención"}),e.jsx("span",{children:t.schedule})]})]}),e.jsxs("div",{className:"modal-meta-item",children:[e.jsx(F,{size:16}),e.jsxs("div",{children:[e.jsx("strong",{children:"Lugar de gestión"}),e.jsx("span",{children:t.location})]})]})]}),e.jsxs("div",{className:"modal-footer",children:[e.jsx("button",{className:"btn btn-outline-dark",onClick:n,children:"Cerrar"}),e.jsxs("a",{className:"btn btn-primary-dark",href:"#gestiones-municipales",onClick:n,children:[e.jsx("span",{children:"Ver guía completa de trámites"}),e.jsx(ba,{size:15})]})]})]})}):null}function H({eyebrow:t="CIUDAD DE LUQUE",title:n,subtitle:u,category:p="Ciudad",badge:h="Portal Municipal",onBackToHome:g}){const o=b=>{b.preventDefault(),g?g():window.location.hash="#inicio"};return e.jsx("div",{className:"subpage-hero",children:e.jsxs("div",{className:"container",children:[e.jsxs("div",{className:"subpage-nav-bar",children:[e.jsxs("button",{onClick:o,className:"btn-back-home","aria-label":"Volver al Portal Principal",children:[e.jsx(X,{size:16}),e.jsx("span",{children:"Volver al Inicio"})]}),e.jsxs("nav",{className:"subpage-breadcrumbs","aria-label":"Ruta de navegación",children:[e.jsxs("a",{href:"#inicio",onClick:o,className:"breadcrumb-item",children:[e.jsx(ya,{size:14}),e.jsx("span",{children:"Inicio"})]}),e.jsx(P,{size:13,className:"breadcrumb-separator"}),e.jsx("span",{className:"breadcrumb-item breadcrumb-category",children:p}),e.jsx(P,{size:13,className:"breadcrumb-separator"}),e.jsx("span",{className:"breadcrumb-item breadcrumb-current","aria-current":"page",children:n})]})]}),e.jsxs("div",{className:"subpage-hero-content",children:[e.jsxs("div",{className:"subpage-badge",children:[e.jsx("span",{className:"badge-dot"}),e.jsx("span",{children:h})]}),e.jsx("span",{className:"subpage-eyebrow",children:t}),e.jsx("h1",{className:"subpage-title",children:n}),u&&e.jsx("p",{className:"subpage-subtitle",children:u})]})]})})}function Ni({onBackToHome:t}){const n=[{year:"1537",title:"Mba’e Yñu y Primeros Pobladores Guaraníes",desc:"Meses después de fundarse Asunción, los españoles exploraron la comarca de Mba’e Yñu, liderada por los caciques Yka’a, Maka’i, Marambu y Jaguarete, abundante en arroyos salados y karanday.",badge:"Orígenes Autóctonos",icon:e.jsx(ee,{size:18})},{year:"1635",title:"Donación al Capitán Miguel Antón de Luque",desc:"El Gobernador Martín Ledesma de Valderrama cedió 2 leguas de tierra en el Valle de las Salinas al Capitán Miguel Antón de Luque, instalando estanzuelas de ganado vacuno.",badge:"Merced Colonial",icon:e.jsx(Ie,{size:18})},{year:"Siglo XVIII",title:"Capilla de la Virgen del Rosario y Fusión de Sangre",desc:"El heredero Don Miguel de Luque autorizó construir la capilla de la Virgen del Rosario con fuerte de vigilancia, frailes franciscanos y chozas nativas, dando origen al mestizaje luqueño.",badge:"Cuna Espiritual",icon:e.jsx(fe,{size:18})},{year:"1781",title:'Creación Oficial del "Partido de Luque"',desc:'El Gobernador Pedro Melo de Portugal realizó la primera delimitación jurisdiccional de la provincia, consagrando formalmente al distrito como "Partido de Luque".',badge:"Institución Civil",icon:e.jsx(xe,{size:18})},{year:"1811",title:"Gesta Libertaria de la Independencia",desc:"Los ciudadanos del Partido de Luque tuvieron una activa y valiente participación en el proceso que dio nacimiento a la República independiente del Paraguay.",badge:"Independencia Patria",icon:e.jsx(oa,{size:18})},{year:"1861",title:"Llegada Histórica del Primer Ferrocarril",desc:"El ferrocarril Carlos Antonio López llegó a la estación de Luque, consolidando a la localidad como punto geopolítico y comercial clave de comunicación con el interior del país.",badge:"Hito Ferroviario",icon:e.jsx(ra,{size:18})},{year:"Feb 1868",title:"Luque: Sede de Gobierno y Segunda Capital",desc:"Durante la Guerra de la Triple Alianza, Luque acogió a los compatriotas evacuados de Asunción y se convirtió en Sede de Gobierno y bastión de la resistencia patria.",badge:"Capital de la República",icon:e.jsx(na,{size:18})},{year:"1870 en adelante",title:"Cuna de la Filigrana, Arpas y Guitarras",desc:"Los luqueños afirmaron su querencia por la tierra organizándose en talleres artesanales. Destacaron mundialmente por la filigrana en oro y plata y la luthería de instrumentos de cuerda.",badge:"Arte y Tradición",icon:e.jsx(ke,{size:18})},{year:"27 Dic 1935",title:"Elevación Oficial a la Categoría de Ciudad",desc:"El crecimiento demográfico y el incremento sostenido de la recaudación municipal motivaron al Poder Ejecutivo a elevar oficialmente a Luque al rango de Ciudad.",badge:"Ciudad de Luque",icon:e.jsx(Ie,{size:18})},{year:"1940 a Hoy",title:"Fábrica de Embutidos, Kuré Luqueño y Fervor Auriazul",desc:"La radicación de familias productoras de chacinados y la distribución en tren popularizó la tradición porcina del Kuré Luqueño, unida a la pasión del Sportivo Luqueño.",badge:"Identidad Propia",icon:e.jsx(je,{size:18})}];return e.jsxs("div",{className:"subpage-view",children:[e.jsx(H,{eyebrow:"PATRIMONIO, IDENTIDAD Y TRADICIÓN OFICIAL",title:"Historia de la Ciudad de Luque",subtitle:"Recorré los anales históricos oficiales de nuestra querida ciudad: desde las tierras de Mba’e Yñu y la capilla franciscana, hasta su rol heroico como Sede de Gobierno en 1868 y capital de la música y la filigrana.",category:"Ciudad",badge:"Documento Histórico Oficial",onBackToHome:t}),e.jsx("section",{className:"section-pad",children:e.jsxs("div",{className:"container",children:[e.jsx("div",{className:"history-intro-card",children:e.jsxs("div",{className:"history-intro-content",children:[e.jsx("span",{className:"eyebrow-accent",children:"RESEÑA INSTITUCIONAL DE NUESTRA TIERRA"}),e.jsx("h2",{children:"La Forja Heroica del Pueblo Luqueño"}),e.jsx("p",{children:"La historia de Luque es un testimonio viviente de laboriosidad, fe mariana, coraje patrio e identidad comunitaria propia. Fundada sobre el fluido relacionamiento de los conquistadores ibéricos y los valerosos caciques originarios de Mba’e Yñu, Luque creció al abrigo de la Virgen del Rosario, fue punta de riel del primer ferrocarril sudamericano y albergó la capitalidad de la República del Paraguay en sus horas más decisivas."}),e.jsxs("div",{className:"history-quick-stats",children:[e.jsxs("div",{className:"hist-stat",children:[e.jsx("b",{children:"1537"}),e.jsx("span",{children:"Mba’e Yñu Guaraní"})]}),e.jsxs("div",{className:"hist-stat",children:[e.jsx("b",{children:"1781"}),e.jsx("span",{children:"Partido de Luque"})]}),e.jsxs("div",{className:"hist-stat",children:[e.jsx("b",{children:"1861"}),e.jsx("span",{children:"Primer Ferrocarril"})]}),e.jsxs("div",{className:"hist-stat",children:[e.jsx("b",{children:"1868"}),e.jsx("span",{children:"Sede de Gobierno"})]}),e.jsxs("div",{className:"hist-stat",children:[e.jsx("b",{children:"1935"}),e.jsx("span",{children:"Rango de Ciudad"})]})]})]})}),e.jsxs("div",{className:"history-chapters-wrap",children:[e.jsx("article",{className:"history-chapter-card",children:e.jsxs("div",{className:"history-chapter-grid",children:[e.jsx("div",{className:"history-chapter-image-col",children:e.jsxs("div",{className:"hist-img-frame",children:[e.jsx("img",{src:"/historia-vivienda.jpg",alt:"Casonas coloniales y orígenes del Valle de Luque",loading:"lazy",width:"800",height:"600"}),e.jsx("span",{className:"hist-img-tag",children:"Siglo XVI - XVII"})]})}),e.jsxs("div",{className:"history-chapter-text-col",children:[e.jsx("div",{className:"chapter-badge",children:"Capítulo I · Orígenes Coloniales"}),e.jsx("h3",{children:"De la Comarca Indígena al Valle de las Salinas"}),e.jsxs("div",{className:"chapter-prose",children:[e.jsxs("p",{children:["Meses después de la Fundación del Fuerte de la Asunción en 1537 los conquistadores españoles visualizaron una amplia virgen comarca habitada por nativos llamada por los nativos ",e.jsx("strong",{children:"Mba’e Yñu"})," lideradas por los caciques ",e.jsx("strong",{children:"Yka’a, Maka’i, Marambu y Jaguarete"}),"."]}),e.jsxs("p",{children:["Encontrando en ella abundaban árboles frutales, plantas de ",e.jsx("strong",{children:"karanday"})," y arroyos ricos en sal. Los españoles instalaron unas estanzuelas donde criaron ganado vacuno cuyo engorde se vio favorecido por el arroyo de agua salada."]}),e.jsxs("p",{children:["Fueron arrebatados de su virginal selva convirtiéndose en esclavos, los frailes franciscanos imponían y evangelizaban a los nativos. Demostrando su poder los conquistadores construyeron fuertes de vigilancia uno de ellos en la cercanía del ",e.jsx("strong",{children:"Arroyo Yukyry"}),"."]}),e.jsxs("p",{children:["Después de casi 100 años el entonces Gobernador de esta región ",e.jsx("strong",{children:"Martín Ledesma de Valderrama"}),", cedía en donación 2 leguas de tierra en el Valle de las Salinas al ",e.jsx("strong",{children:"Capitán Miguel Antón de Luque"})," asentado hace tiempo en la zona."]})]})]})]})}),e.jsx("article",{className:"history-chapter-card",children:e.jsxs("div",{className:"history-chapter-grid reverse",children:[e.jsx("div",{className:"history-chapter-image-col",children:e.jsxs("div",{className:"hist-img-frame",children:[e.jsx("img",{src:"/historia-iglesia.jpg",alt:"Santuario Nuestra Señora del Rosario en Luque",loading:"lazy",width:"800",height:"600"}),e.jsx("span",{className:"hist-img-tag",children:"Siglo XVIII · 1781"})]})}),e.jsxs("div",{className:"history-chapter-text-col",children:[e.jsx("div",{className:"chapter-badge",children:"Capítulo II · Fe y Consolidación Civil"}),e.jsx("h3",{children:"La Capilla de la Virgen del Rosario y el Partido de Luque"}),e.jsxs("div",{className:"chapter-prose",children:[e.jsxs("p",{children:["Luego de 1 siglo de la donación de las 2 leguas al Capitán, el heredero ",e.jsx("strong",{children:"Don Miguel de Luque"})," autorizó la construcción de una capilla consagrada a la ",e.jsx("strong",{children:"Virgen del Rosario"}),"."]}),e.jsx("p",{children:"Alrededor de la capilla construyeron un gran fuerte de vigilancia; dentro del mismo edificaron casas-habitaciones para las autoridades, separadamente para los soldados así como para los frailes franciscanos, y zonificaron para cementerio y caballerizas… fuera del fuerte delimitaron el área de uso para las chozas de los nativos."}),e.jsx("p",{children:"La cercanía de las viviendas de los nativos y españoles permitió el fluido relacionamiento que facilitó el inicio de la unión de sangre y las costumbres, dando origen a los mestizos con la mezcla de la raza ibérica con los nativos."}),e.jsxs("p",{children:["El crecimiento poblacional dio origen a la comunidad luqueña alrededor de la capilla en el Valle de Luque. En ",e.jsx("strong",{children:"1781"})," el Gobernador ",e.jsx("strong",{children:"Pedro Melo de Portugal"})," hizo la primera distribución jurisdiccional de la provincia, consagrando oficialmente a este distrito con el nombre ",e.jsx("strong",{children:"Partido de Luque"}),"."]})]})]})]})}),e.jsx("article",{className:"history-chapter-card",children:e.jsxs("div",{className:"history-chapter-grid",children:[e.jsx("div",{className:"history-chapter-image-col",children:e.jsxs("div",{className:"hist-img-frame",children:[e.jsx("img",{src:"/historia-plaza.jpg",alt:"Plaza Central y arquitectura cívica histórica de Luque",loading:"lazy",width:"800",height:"600"}),e.jsx("span",{className:"hist-img-tag",children:"1811 - 1868"})]})}),e.jsxs("div",{className:"history-chapter-text-col",children:[e.jsx("div",{className:"chapter-badge",children:"Capítulo III · Heroísmo Nacional"}),e.jsx("h3",{children:"Gesta Libertaria, el Tren y Capital de la República"}),e.jsxs("div",{className:"chapter-prose",children:[e.jsxs("p",{children:["Transcurrieron años y hechos históricos que dieron pie al golpe libertario de ",e.jsx("strong",{children:"Mayo de 1811"}),". El Partido de Luque tuvo protagonismo a través de sus ciudadanos en el proceso independentista de una República que estaba naciendo."]}),e.jsxs("p",{children:["Cincuenta años después, en ",e.jsx("strong",{children:"1861"}),", el ferrocarril hizo su primera llegada a la estación del Partido de Luque, convirtiéndolo en un sitio geopolíticamente clave para el Paraguay, por ser la localidad que comunicaba con las localidades del interior; en consecuencia las actividades comerciales incrementaron velozmente."]}),e.jsxs("p",{children:["Siete años pasaron y se inició la ",e.jsx("strong",{children:"Guerra de la Triple Alianza"}),". En febrero de ",e.jsx("strong",{children:"1868"})," el Partido de Luque se convirtió en ",e.jsx("strong",{children:"Sede de Gobierno"})," acogiendo a los compatriotas evacuados de Asunción. En esta contienda bélica los luqueños tuvieron una relevante y heroica participación en la defensa nacional."]})]})]})]})}),e.jsx("article",{className:"history-chapter-card",children:e.jsxs("div",{className:"history-chapter-grid reverse",children:[e.jsx("div",{className:"history-chapter-image-col",children:e.jsxs("div",{className:"hist-img-frame",children:[e.jsx("img",{src:"/historia-ferrocarril.jpg",alt:"Antigua Estación del Ferrocarril e identidad artesanal",loading:"lazy",width:"800",height:"600"}),e.jsx("span",{className:"hist-img-tag",children:"1870 - 1935 - Hoy"})]})}),e.jsxs("div",{className:"history-chapter-text-col",children:[e.jsx("div",{className:"chapter-badge",children:"Capítulo IV · Identidad y Pujanza"}),e.jsx("h3",{children:"Artesanía, Elevación a Ciudad y la Pasión Auriazul"}),e.jsxs("div",{className:"chapter-prose",children:[e.jsxs("p",{children:["Desde ",e.jsx("strong",{children:"1870"})," los ciudadanos afirman su querencia hacia la tierra que les vio nacer, fortaleciendo vínculos familiares y comerciales organizándose. Los luqueños demostraron gran destreza en la elaboración de productos artesanales como guitarras, arpas y joyas, agregándoles un toque distintivo."]}),e.jsxs("p",{children:["En la orfebrería se destacaban en las ",e.jsx("strong",{children:"joyas de filigrana de oro y plata"}),", y las ",e.jsx("strong",{children:"guitarras y arpas"})," destacándose por su pureza de sonoridad y exquisito diseño."]}),e.jsxs("p",{children:["El incremento de la recaudación municipal fue determinante para que el Ejecutivo disponga a Luque a la ",e.jsx("strong",{children:"categoría de Ciudad el 27 de diciembre de 1935"}),"."]}),e.jsxs("p",{children:["Desde ",e.jsx("strong",{children:"1940"})," aparecieron la familia alemana ",e.jsx("strong",{children:"Kininger y Schulz"})," quienes instalaron una fábrica de embutidos artesanales a base de carne porcina. Luque se convirtió en la mayor productora y proveedora de embutidos, distribuyéndolos a través del ferrocarril a todo el país. Los luqueños empleados en la fábrica, al ver el potencial financiero de estos productos, empezaron a criar, engordar y faenar en sus domicilios para luego elaborar los embutidos."]}),e.jsxs("p",{children:["Hoy día Luque es respetada por su ",e.jsx("strong",{children:"identidad propia"})," impuesta por su misma población a través de la ",e.jsx("strong",{children:"Música, la Artesanía, los colores auriazules del club deportivo junto a su mascota el Kuré"}),"."]})]})]})]})})]}),e.jsxs("div",{className:"history-timeline-section",style:{marginTop:"4rem"},children:[e.jsxs("div",{className:"section-header-compact",children:[e.jsx("span",{className:"eyebrow-accent",children:"LÍNEA DE TIEMPO OFICIAL"}),e.jsx("h2",{children:"Hitos Claves de la Historia de Luque"}),e.jsx("p",{children:"Resumen cronológico de los sucesos fundamentales que forjaron la identidad luqueña."})]}),e.jsx("div",{className:"timeline-container",children:n.map((u,p)=>e.jsxs("div",{className:"timeline-item",children:[e.jsx("div",{className:"timeline-marker",children:e.jsx("span",{className:"timeline-icon",children:u.icon})}),e.jsxs("div",{className:"timeline-card",children:[e.jsxs("div",{className:"timeline-card-header",children:[e.jsx("span",{className:"timeline-badge",children:u.badge}),e.jsx("span",{className:"timeline-year-tag",children:u.year}),e.jsx("h3",{children:u.title})]}),e.jsx("p",{children:u.desc})]})]},p))})]}),e.jsxs("div",{className:"history-pillars-section",children:[e.jsxs("div",{className:"section-header-compact",children:[e.jsx("span",{className:"eyebrow-accent",children:"SÍMBOLOS Y TRADICIONES INALTERABLES"}),e.jsx("h2",{children:'Pilares de la "República de Luque"'}),e.jsx("p",{children:"Las tres señas de identidad que llenan de orgullo a más de 300.000 habitantes."})]}),e.jsxs("div",{className:"pillars-grid",children:[e.jsxs("div",{className:"pillar-card",children:[e.jsx("div",{className:"pillar-icon-wrap",children:e.jsx(ke,{size:32})}),e.jsx("h3",{children:"Filigrana de Oro y Plata"}),e.jsx("p",{children:"El refinado arte de transformar hilos milimétricos en piezas únicas. Joyería reconocida a nivel nacional e internacional como símbolo de la maestría orfebre luqueña."})]}),e.jsxs("div",{className:"pillar-card",children:[e.jsx("div",{className:"pillar-icon-wrap",children:e.jsx(je,{size:32})}),e.jsx("h3",{children:"Arpas y Guitarras de Concierto"}),e.jsx("p",{children:"Tierra de consagrados luthiers que dan forma al arpa paraguaya tradicional de 36 cuerdas, instrumento que lleva el alma de nuestra música a todos los continentes."})]}),e.jsxs("div",{className:"pillar-card",children:[e.jsx("div",{className:"pillar-icon-wrap",children:e.jsx(xe,{size:32})}),e.jsx("h3",{children:"La Tradición del Kuré y el Azul y Oro"}),e.jsx("p",{children:"Desde la fábrica de embutidos de 1940 y la fundación del Sportivo Luqueño, el cerdo (Kuré) y los colores auriazules encarnan la tenacidad, el trabajo y la alegría del pueblo."})]})]})]}),e.jsxs("div",{className:"hero-aquino-card",children:[e.jsxs("div",{className:"hero-aquino-badge",children:[e.jsx(fe,{size:18}),e.jsx("span",{children:"HÉROE NACIONAL LUQUEÑO"})]}),e.jsx("h2",{children:"General Elizardo Aquino (1824 - 1866)"}),e.jsx("p",{children:"Nacido en Luque, fue una de las figuras cívico-militares más insignes de la historia paraguaya. Genio técnico que organizó y dirigió los talleres de la Fundición de Hierro de Ybycuí y comandante heroico en la batalla de Paso de Patria. Sus restos reposan en el Mausoleo Central de la Plaza General Aquino de Luque con guardia cívica permanente de la ciudadanía."})]})]})})]})}function Ai({onBackToHome:t}){const[n,u]=d.useState("Todos"),[p,h]=d.useState(null),[g,o]=d.useState(""),b=[{id:"santuario-rosario",name:"Santuario Virgen del Rosario",category:"Templos y Fe",isOfficial:!0,officialBadge:"Monumento y Templo Histórico",year:"1750 (Capilla) · 1928 - 1939 (Templo Actual)",image:"/lugar-santuario.jpg",fallbackImage:"/historia-iglesia.jpg",location:"Avda. Corrales esq. Rosario (frente a la Plaza Central de Luque)",schedule:"Misas y visitas: Lunes a Domingo de 06:30 a 19:30 hs",googleMapsUrl:"https://goo.gl/maps/xD41z2PeWaN2eb8N6",mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14432.427298528251!2d-57.50890016555788!3d-25.266991672247233!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945daf897855715d%3A0x645129eb85827454!2sSantuario%20Virgen%20del%20Rosario%2C%20Luque!5e0!3m2!1ses!2spy!4v1652834176976!5m2!1ses!2spy",paragraphs:["Entre los años 1750 y 1755 se erigió una capilla bajo el nombre de Virgen de Rosario, a cargo del Convento de San Francisco. Ese fue el origen de la edificación actual que contaba con torres hechas en maderos y en 1839 fue sustituido por materiales cocidos.","Ya en 1920 y con el nombramiento de un nuevo cura párroco, comenzaron las tratativas para construir un nuevo y colosal templo. No fue hasta 1928 donde recién se pudo comenzar la construcción de la iglesia que hoy conocemos.","En 1932 la obra fue detenida por el conflicto de la Guerra del Chaco, y continuó en 1934, donde se consiguió que varios prisioneros de guerra trabajen en la demolición del viejo campanario de más de un siglo y la nave del templo.","En la post-guerra, el cura párroco retoma las actividades espirituales para con el pueblo por lo que las obras avanzan muy lentamente.","En 1939 finalmente se termina de construir. La puerta principal de este templo es la puerta original del antiguo."],highlights:["Capilla original franciscana de 1750-1755 y posterior torre de materiales cocidos (1839)","Construcción monumental iniciada en 1928 tras gestiones comunitarias del curato parroquial","Participación de prisioneros de la Guerra del Chaco en la demolición del antiguo campanario","Conserva intacta la majestuosa puerta principal de madera original del primitivo templo colonial","Epicentro de las tradicionales Fiestas Patronales cada mes de octubre"]},{id:"estacion-tren",name:"Estación del Tren",category:"Patrimonio Ferroviario",isOfficial:!0,officialBadge:"Patrimonio Ferroviario Nacional",year:"1854 (Proyecto) · Inauguración 25 Dic 1861",image:"/lugar-estacion.jpg",fallbackImage:"/historia-ferrocarril.jpg",location:"Calle Pedro Juan Caballero y Valois Rivarola (Barrio Bella Vista)",schedule:"Circuito y paseo peatonal histórico: Acceso libre todos los días",googleMapsUrl:"https://goo.gl/maps/mQcAj7A9pMYE6XGH6",mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1752.7501649877352!2d-57.49154170135292!3d-25.26320961513301!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da561f09ca0a9%3A0x2c70a08d51bdcce4!2sAntigua%20Estaci%C3%B3n%20del%20Tren!5e0!3m2!1ses!2spy!4v1652831846534!5m2!1ses!2spy",paragraphs:["Los ferrocarriles en Paraguay se remontan a 1854, durante la presidencia de Carlos Antonio Lopez quien contrató a ingenieros de Gran Bretaña para su construcción.","El 25 de diciembre de 1.861 fue inaugurado el Ferrocarril C.A. López en su trayecto desde Ybyray (hoy día conocida como Trinidad) hasta Luque,","La estación del tren de Luque forma parte de la rica historia paraguaya. En sus inicios estuvo muy ligado al ferrocarril, así los pueblos se fueron formando a la vera del sistema de rieles que iba desde Asunción."],highlights:["Impulso inicial bajo el gobierno de Don Carlos Antonio López en 1854 con ingeniería británica","Inauguración del tramo Ybyray (Trinidad) a Luque en la Navidad de 1861","Núcleo urbano fundacional que estructuró el crecimiento social y comercial de Luque","Andenes históricos de mampostería, locomotoras a vapor y ciclovía recreativa municipal"]},{id:"mausoleo-aquino",name:"Mausoleo del Gral. Aquino",category:"Monumentos Cívicos",isOfficial:!0,officialBadge:"Monumento Cívico Nacional",year:"Héroe Luqueño de la Epopeya Nacional (1835-1866)",image:"/lugar-mausoleo.jpg",fallbackImage:"/historia-plaza.jpg",location:"Plaza General Elizardo Aquino (Microcentro Cívico de Luque)",schedule:"Espacio público y panteón cívico: Abierto permanentemente",googleMapsUrl:"https://goo.gl/maps/Qe1J32mar2BGcifM6",mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3850.3439607375817!2d-57.4959007566448!3d-25.267401506716517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945daf8849a449b1%3A0x3a2f2fdcb61496e!2sMauseleo%20del%20Gral.%20Jos%C3%A9%20Elizardo%20Aquino!5e0!3m2!1ses!2spy!4v1652833335189!5m2!1ses!2spy",paragraphs:["El Gral. Elizardo Aquino nació en Zárate Isla, compañía de Luque. Se destacó por su brillante inteligencia en la fundición de hierro de Ybycuí. Llegada la guerra grande creó el Cuerpo de Zapadores, trabajó en la fortificación de Humaitá, participó en la Campaña de Riachuelo y su fiereza le llevó a la gloria en Boquerón. Para perpetuar su ilustre memoria se construyó un mausoleo que representa su gloriosa muerte.","Su estructura es una sucesión siete anillos, cada uno simboliza cada gesto glorioso que le toco vivir en aquella epopeya."],highlights:["Ilustre hijo de Zárate Isla (Luque) y artífice de la fundición siderúrgica de Ybycuí","Creador del heroico Cuerpo de Zapadores e ingeniero militar de las fortificaciones de Humaitá","Comandante legendario con actuación inmortalizada en Riachuelo y la Batalla de Boquerón","Estructura arquitectónica con 7 anillos concéntricos que simbolizan cada una de sus hazañas","Panteón central para actos patrióticos y ofrendas de honor cívico"]},{id:"pesebre-sabate",name:"Pesebre Hidráulico Sabaté",category:"Tradición Popular",isOfficial:!0,officialBadge:"Tradición Popular e Interés Cultural",year:"Iniciado en 1953 (Más de 70 Años de Vigencia)",image:"/lugar-sabate.jpg",fallbackImage:"/arpa-luque.jpg",location:"Barrio Bella Vista, Luque (Residencia Familiar Sabaté)",schedule:"Abre del 22 al 30 de diciembre de 18:30 a 22:00 hs (Entrada Libre y Gratuita)",googleMapsUrl:"https://goo.gl/maps/2Evo9VXHbR2MWdmQ7",mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.326759175042!2d-57.486010185168595!3d-25.25959118386731!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da5c7a7d15073%3A0x72dec063a50da9d1!2sPesebre%20Hidraulico%20Familia%20Sabate!5e0!3m2!1ses!2spy!4v1652833564318!5m2!1ses!2spy",paragraphs:["La tradición de la familia Sabaté se remonta a 1953, año donde Don Esteban Sabaté comenzó a prepararlo y armarlo, con la promesa de ir ampliándolo cada año. Es así que con cuidado y devoción cada año presentan para todos los visitantes este pesebre hidráulico en la casa familiar ubicada en el barrio Bella Vista, de Luque. Su hijo comparte no sólo su mismo nombre, sino el mismo espíritu para mantener esta tradición familiar.","Más de cien piezas en las que algunas cobran vida gracias a unos sistemas hidráulicos que le dan movilidad con ayuda de la fuerza el agua, he ahí su nombre y fama.","Abre sus puertas al público de 18:30 a 22:00 hs cada año del 22 al 30 de diciembre."],highlights:["Tradición de más de 70 años fundada por Don Esteban Sabaté y continuada por su familia","Más de 100 piezas autóctonas movilizadas por un ingenioso sistema hidráulico con fuerza del agua","Representación vívida de oficios tradicionales paraguayos, chiperas, campesinos y el nacimiento","Atracción de renombre nacional e internacional visitada anualmente por miles de familias","Acceso libre y solidario que fortalece el espíritu navideño y la identidad comunitaria"]},{id:"monumento-residentas",name:"Monumento a Las Residentas",category:"Monumentos Cívicos",isOfficial:!0,officialBadge:"Monumento Cívico y Escultórico Nacional",year:"Inaugurado en 1979 · Homenaje a la Mujer Paraguaya",image:"/Monumento de la Residentas.jpg",fallbackImage:"/historia-plaza.jpg",location:"Rotonda de Acceso Luque - Asunción (Autopista Silvio Pettirossi y Avda. Gral. Aquino)",schedule:"Espacio público y monumento histórico: Acceso libre permanente las 24 hs",googleMapsUrl:"https://maps.google.com/?q=Monumento+a+las+Residentas+Luque",mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.7245523945415!2d-57.53420008498877!3d-25.26380008386008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da77f0c507b9f%3A0xe54d8ec6fe9b50b7!2sMonumento%20a%20las%20Residentas!5e0!3m2!1ses!2spy!4v1652836100000!5m2!1ses!2spy",paragraphs:['Majestuosa obra escultórica creada por el notable artista plástico paraguayo Francisco Báez Rolón e inaugurada en 1979. Rinde un sentido y eterno homenaje a las mujeres paraguayas conocidas como "Las Residentas", quienes con heroísmo sobrehumano sostuvieron a la nación y reconstruyeron la patria tras la Guerra de la Triple Alianza.',"Emplazado en el portal de entrada principal a la ciudad de Luque, el conjunto de figuras de bronce y cemento retrata a las abnegadas matronas en marcha hacia el destino nacional, portando herramientas de labranza, cántaros y bultos con sus pertenencias.","El monumento está rodeado por un parque ajardinado, palmeras autóctonas y una fuente de agua que jerarquiza el acceso vial más transitado entre la capital y Luque."],highlights:["Obra cumbre del célebre escultor paraguayo Francisco Báez Rolón inaugurada en 1979","Homenaje imperecedero al sacrificio, abnegación y valentía de la mujer paraguaya","Escultura monumental con expresivas figuras de mujeres en actitud de marcha y refundación","Postal icónica de bienvenida situada en la rotonda de ingreso de la Autopista Silvio Pettirossi"]},{id:"casona-julio-correa",name:"Centro Cultural y Casona Museo Julio Correa",category:"Arquitectura Civil",isOfficial:!0,officialBadge:"Monumento Histórico y Cultural Nacional",year:"Construcción c. 1930 · Cuna del Teatro Guaraní",image:"/Casona Julio Correa.jpg",fallbackImage:"/historia-vivienda.jpg",location:"Calle Antequera e/ Julio Correa (Barrio Julio Correa, Luque)",schedule:"Lunes a Viernes de 07:00 a 17:00 hs | Sábados de 08:00 a 12:00 hs",googleMapsUrl:"https://maps.google.com/?q=Centro+Cultural+Julio+Correa+Luque",mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.1200000000000!2d-57.48260000000000!3d-25.26780000000000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da55555555555%3A0x1111111111111111!2sCentro%20Cultural%20Julio%20Correa!5e0!3m2!1ses!2spy!4v1652836200000!5m2!1ses!2spy",paragraphs:[`Histórica casona solariega donde residió, compuso y actuó Don Julio Correa (1890-1953), insigne dramaturgo, poeta y actor luqueño, unánimemente proclamado como el creador y padre del Teatro en Lengua Guaraní con obras inmortales como "Sandia Ko'e", "Guerra Aja" y "Tereho Jeý Frantépe".`,"El inmueble preserva con fidelidad la arquitectura típica de las quintas suburbanas paraguayas de inicios del siglo XX: corredores jere perimetrales con pilares de madera labrada, techos de tejas coloniales con tacuara y pisos artesanales, rodeada de un añoso patio arbolado.",'Hoy funciona como Centro Cultural y Museo Municipal, albergando la sala teatral "Julio Correa", colecciones de manuscritos, vestuarios originales de sus elencos de época, retratos familiares y mobiliario histórico.'],highlights:["Residencia y taller creativo de Don Julio Correa, prócer indiscutido del teatro en guaraní","Auténtica edificación de arquitectura vernácula con amplios corredores jere y patio tradicional","Acervo patrimonial con libretos originales, fotos históricas, vestuario y enseres personales","Sede activa de talleres municipales de actuación, peñas literarias y festivales teatrales"]},{id:"museo-conmebol",name:"Museo del Fútbol Sudamericano (CONMEBOL)",category:"Museos y Cultura",isOfficial:!0,officialBadge:"Museo Deportivo Internacional",year:"Inaugurado en 2009 · Modernización Total 2024",image:"/Museo de la conmebol.jpg",fallbackImage:"/conmebol-luque.jpg",location:"Autopista Silvio Pettirossi y Valois Rivarola (Sede Central CONMEBOL, Luque)",schedule:"Lunes a Viernes de 09:00 a 18:00 hs | Sábados de 09:00 a 14:00 hs (Entrada con agendamiento)",googleMapsUrl:"https://maps.google.com/?q=Museo+del+Futbol+Sudamericano+CONMEBOL+Luque",mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.8285523945415!2d-57.51950008498877!3d-25.25950008386008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da62a048756c7%3A0x7d6f55e5b3ee581b!2sCONMEBOL!5e0!3m2!1ses!2spy!4v1652835200000!5m2!1ses!2spy",paragraphs:["El Museo del Fútbol Sudamericano, ubicado en el complejo de la CONMEBOL en Luque, es el epicentro de la memoria viva del deporte más apasionante del continente. Tras su completa renovación en 2024, ofrece una de las experiencias museísticas interactivas más avanzadas del mundo.","En sus salas se exponen con custodia los trofeos originales de mayor prestigio del fútbol universal: la mítica Copa Libertadores de América, la Copa Sudamericana y la centenaria Copa América, así como balones históricos y camisetas de campeones mundiales.","Cuenta con estaciones de realidad virtual inmersiva 360°, salas audiovisuales envolventes, estatuas hiperrealistas de íconos del fútbol como Pelé, Diego Armando Maradona y Lionel Messi, y muros interactivos que repasan la trayectoria de cada una de las asociaciones miembro."],highlights:["Trofeos originales de la Copa Libertadores, Copa América y Copa Sudamericana en exhibición","Estatuas realistas a escala natural de leyendas continentales (Pelé, Maradona, Messi)","Salas de tecnología inmersiva 360°, simuladores de penales y pantallas táctiles interactivas","Polo turístico y deportivo internacional de máxima jerarquía situado en Luque"]},{id:"aeropuerto-pettirossi",name:"Aeropuerto Internacional Silvio Pettirossi",category:"Monumentos Cívicos",isOfficial:!0,officialBadge:"Principal Portal Aéreo de la República",year:"Inaugurado en 1980 · Homenaje al Héroe de la Aviación Paraguaya",image:"/Aeropuerto Silvio Pettirosis.jpg",fallbackImage:"/historia-plaza.jpg",location:"Autopista Silvio Pettirossi (Territorio y Jurisdicción Municipal de Luque)",schedule:"Terminal de pasajeros y operaciones comerciales: Abierto 24 horas, los 365 días",googleMapsUrl:"https://maps.google.com/?q=Aeropuerto+Internacional+Silvio+Pettirossi+Luque",mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.6800000000003!2d-57.51920000000000!3d-25.23990000000000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da6f8566a5e0b%3A0x6b631f4961502476!2sAeropuerto%20Internacional%20Silvio%20Pettirossi!5e0!3m2!1ses!2spy!4v1652836300000!5m2!1ses!2spy",paragraphs:["Principal aeropuerto internacional de la República del Paraguay, emplazado en el distrito de Luque. Rinde honor con su nombre a Don Silvio Pettirossi (1887-1916), pionero genial de la aviación paraguaya y figura ilustre de la aviación acrobática mundial que asombró a Europa y América a inicios del siglo XX.","La actual aeroestación fue habilitada el 20 de marzo de 1980, destacándose por su imponente torre de control, sus amplios espigones de embarque y una pista principal de 3.353 metros de longitud apta para aeronaves de fuselaje ancho.","Es el portal de bienvenida que recibe anualmente a más de un millón de pasajeros, albergando en sus pasillos monumentos conmemorativos a la aviación, exposiciones de artesanía de filigrana luqueña y centros de información turística."],highlights:["Mayor complejo aeroportuario internacional del país ubicado íntegramente en Luque","Homenaje permanente a Silvio Pettirossi, héroe civil y pionero de la aeronáutica internacional","Pista de 3.353 metros y arquitectura emblemática con torre de control panorámica","Punto neurálgico de conectividad aérea, turismo y logística de carga nacional"]},{id:"museo-olimpico",name:"Museo Olímpico Paraguayo",category:"Museos y Cultura",isOfficial:!0,officialBadge:"Patrimonio y Archivo Histórico del Deporte Nacional",year:"Parque Olímpico Fundado en 2017 · Sede de los Juegos ASU 2022",image:"/comite olimpico.jpg",fallbackImage:"/conmebol-luque.jpg",location:"Parque Olímpico - Acceso Ñu Guasu (Predio del Comité Olímpico Paraguayo, Luque)",schedule:"Lunes a Viernes de 08:00 a 16:30 hs (Visitas guiadas para colegios y público general)",googleMapsUrl:"https://maps.google.com/?q=Comite+Olimpico+Paraguayo+Luque",mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.4500000000003!2d-57.52850000000000!3d-25.27250000000000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da79c13d30b69%3A0xe54c12695576a89c!2sComit%C3%A9%20Ol%C3%ADmpico%20Paraguayo!5e0!3m2!1ses!2spy!4v1652835300000!5m2!1ses!2spy",paragraphs:["Emplazado en el moderno predio del Parque Olímpico de Luque, el Museo Olímpico Paraguayo preserva, documenta y celebra las mayores glorias y epopeyas deportivas de la historia de la nación.","Entre sus tesoros más preciados custodia la histórica Medalla de Plata Olímpica conquistada por la Selección Paraguaya de Fútbol en los Juegos Olímpicos de Atenas 2004, antorchas de diversas ediciones olímpicas, diplomas de honor y uniformes de los atletas que representaron a Paraguay en citas ecuménicas.","El museo rinde homenaje a los héroes de los Juegos Suramericanos ASU 2022, donde Luque fue la sede principal del evento multidisciplinario más importante jamás organizado en el país, inspirando a las nuevas generaciones hacia los ideales de superación y juego limpio."],highlights:["Custodia de la Medalla de Plata Olímpica de Atenas 2004, máxima proeza del deporte nacional","Colección oficial de antorchas olímpicas, indumentarias históricas y medallas continentales","Homenaje a los Juegos Suramericanos ASU 2022 y atletas olímpicos paraguayos","Espacio educativo y motivacional para academias juveniles y visitas escolares"]},{id:"asora-py",name:"Centro Cultural y Museo de la Joyería - Asora Py",category:"Tradición Popular",isOfficial:!0,officialBadge:"Patrimonio Vivo de la Filigrana Luqueña",year:"Asociación Fundada en 2018 · Saber Artesanal Ancestral",image:"/AsoraPy.jpg",fallbackImage:"/arpa-luque.jpg",location:"Calle Pedro Juan Caballero c/ Valois Rivarola (Microcentro Histórico de Luque)",schedule:"Lunes a Sábados de 08:00 a 18:00 hs (Talleres demostrativos y sala de exposiciones)",googleMapsUrl:"https://maps.google.com/?q=Asora+Py+Luque",mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1752.7501649877352!2d-57.49154170135292!3d-25.26320961513301!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da561f09ca0a9%3A0x2c70a08d51bdcce4!2sAntigua%20Estaci%C3%B3n%20del%20Tren!5e0!3m2!1ses!2spy!4v1652831846534!5m2!1ses!2spy",paragraphs:['Luque ostenta con legítimo orgullo el título de "Capital de la Música y la Filigrana". La Asociación de Joyeros, Orfebres y Afines (Asora Py) congrega a los más virtuosos artesanos que mantienen vivo el arte secular de tejer hebras de plata y oro, declarado Patrimonio Cultural Inmaterial de la Nación.',"En su sede y centro cultural, los visitantes pueden apreciar en vivo a los maestros orfebres trabajando con sopletes, pinzas y crisoles, transformando hilos de metal noble en flores de mburucuyá, arpas en miniatura, pendientes coloniales y relicarios.","El espacio dispone de una sala de museo con piezas maestras laureadas en ferias internacionales, un centro de formación para jóvenes orfebres y un salón de venta directa de joyas con sello de autenticidad luqueña."],highlights:["Custodia y promoción del arte de la filigrana luqueña en plata y oro","Taller viviente: observación directa del proceso de hilado, moldeado y soldado artesanal","Museo de orfebrería con piezas exclusivas premiadas a nivel nacional e internacional","Venta directa con certificado de origen y pureza del metal de orfebres luqueños"]},{id:"peatonal-historica",name:"Peatonal Histórica y Casonas de 1868",category:"Arquitectura Civil",isOfficial:!1,officialBadge:"Circuito Histórico Urbano",year:"Siglo XIX · Sede de Gobierno en 1868",image:"/Peatonal Histórica y Casonas.jpg",fallbackImage:"/historia-vivienda.jpg",location:"Calle Mariscal López e/ Rosario y Cerro Corá",schedule:"Acceso peatonal libre las 24 horas",googleMapsUrl:"https://goo.gl/maps/Qe1J32mar2BGcifM6",mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3850.3439607375817!2d-57.4959007566448!3d-25.267401506716517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945daf8849a449b1%3A0x3a2f2fdcb61496e!2sMauseleo%20del%20Gral.%20Jos%C3%A9%20Elizardo%20Aquino!5e0!3m2!1ses!2spy!4v1652833335189!5m2!1ses!2spy",paragraphs:["Calle adoquinada que preserva la arquitectura tradicional paraguaya: anchas paredes de adobe, techos de teja y tacuara, y amplias galerías coloniales continuas. Aquí residieron el vicepresidente Sánchez y ministros durante la capitalidad de 1868.","El trazado conecta la Plaza de Armas con los talleres de orfebres y artesanos de filigrana, configurando el corazón patrimonial luqueño."],highlights:["Casonas coloniales con amplias galerías peatonales techadas","Sede histórica de ministerios durante la capital de la República en 1868","Talleres artesanales tradicionales de orfebrería en su recorrido","Iluminación colonial nocturna y paseos culturales guiados"]}],C=["Todos","Patrimonio Oficial","Templos y Fe","Patrimonio Ferroviario","Monumentos Cívicos","Tradición Popular","Arquitectura Civil","Museos y Cultura"],y=b.filter(a=>{if(n==="Patrimonio Oficial"&&!a.isOfficial||n!=="Todos"&&n!=="Patrimonio Oficial"&&a.category!==n)return!1;if(g.trim()!==""){const l=g.toLowerCase(),i=a.name.toLowerCase().includes(l),r=a.location.toLowerCase().includes(l),f=a.paragraphs.some(N=>N.toLowerCase().includes(l));return i||r||f}return!0}),A=a=>{h(l=>l===a?null:a)};return e.jsxs("div",{className:"subpage-view",children:[e.jsx(H,{eyebrow:"PATRIMONIO CULTURAL Y EDILICIO DE LA CIUDAD",title:"Lugares y Edificios Históricos",subtitle:"Conocé los monumentos, templos, museos y sitios emblemáticos que forjaron la identidad luqueña: el Santuario Virgen del Rosario, la Estación del Tren, el Mausoleo del Gral. Aquino, el Monumento a Las Residentas, la Casona Julio Correa, el Museo de la CONMEBOL, el Aeropuerto Silvio Pettirossi, el Museo Olímpico y Asora Py.",category:"Ciudad",badge:"Patrimonio Protegido",onBackToHome:t}),e.jsx("section",{className:"section-pad",children:e.jsxs("div",{className:"container",children:[e.jsx("div",{className:"history-intro-card",style:{marginBottom:"2.5rem"},children:e.jsxs("div",{className:"history-intro-content",style:{width:"100%"},children:[e.jsx("div",{style:{display:"flex",alignItems:"center",gap:"0.6rem",marginBottom:"0.5rem"},children:e.jsx("span",{className:"eyebrow-accent",children:"CIRCUITO PATRIMONIAL OFICIAL DE SOMOS LUQUE"})}),e.jsx("h2",{style:{fontSize:"1.75rem",marginBottom:"0.75rem"},children:"Tesoros Vivos de la Identidad Luqueña"}),e.jsx("p",{style:{maxWidth:"900px",marginBottom:"1.5rem",lineHeight:"1.65"},children:"La Municipalidad de Luque custodia y promueve los espacios arquitectónicos y monumentales que narran nuestros más de 250 años de historia cívica, espiritual, ferroviaria y popular. Hacé clic en cualquiera de los sitios oficiales para explorar su reseña documentada, fotos de época y ubicación exacta en Google Maps."}),e.jsxs("div",{className:"quick-jump-places-grid",children:[e.jsxs("a",{href:"#santuario-rosario",className:"quick-jump-place-pill",children:[e.jsx(Ca,{size:16}),e.jsx("span",{children:"Santuario Virgen del Rosario"})]}),e.jsxs("a",{href:"#estacion-tren",className:"quick-jump-place-pill",children:[e.jsx(ra,{size:16}),e.jsx("span",{children:"Estación del Tren"})]}),e.jsxs("a",{href:"#mausoleo-aquino",className:"quick-jump-place-pill",children:[e.jsx(fe,{size:16}),e.jsx("span",{children:"Mausoleo Gral. Aquino"})]}),e.jsxs("a",{href:"#monumento-residentas",className:"quick-jump-place-pill",children:[e.jsx(Ie,{size:16}),e.jsx("span",{children:"Monumento Las Residentas"})]}),e.jsxs("a",{href:"#casona-julio-correa",className:"quick-jump-place-pill",children:[e.jsx(Le,{size:16}),e.jsx("span",{children:"Casona Julio Correa"})]}),e.jsxs("a",{href:"#museo-conmebol",className:"quick-jump-place-pill",children:[e.jsx(Fe,{size:16}),e.jsx("span",{children:"Museo de la CONMEBOL"})]}),e.jsxs("a",{href:"#aeropuerto-pettirossi",className:"quick-jump-place-pill",children:[e.jsx(va,{size:16}),e.jsx("span",{children:"Aeropuerto Pettirossi"})]}),e.jsxs("a",{href:"#museo-olimpico",className:"quick-jump-place-pill",children:[e.jsx(ee,{size:16}),e.jsx("span",{children:"Museo Olímpico"})]}),e.jsxs("a",{href:"#asora-py",className:"quick-jump-place-pill",children:[e.jsx(ke,{size:16}),e.jsx("span",{children:"Asora Py Filigrana"})]}),e.jsxs("a",{href:"#pesebre-sabate",className:"quick-jump-place-pill",children:[e.jsx(ee,{size:16}),e.jsx("span",{children:"Pesebre Sabaté"})]})]})]})}),e.jsx("div",{className:"category-filters-container",style:{marginBottom:"2rem"},children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"1rem",width:"100%"},children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"1rem"},children:[e.jsx("span",{className:"filter-label",style:{fontWeight:700,color:"var(--primary-blue)"},children:"Filtrar sitios históricos:"}),e.jsxs("div",{className:"search-box-wrap",style:{position:"relative",minWidth:"260px"},children:[e.jsx(U,{size:16,style:{position:"absolute",left:"12px",top:"50%",transform:"translateY(-50%)",color:"#888"}}),e.jsx("input",{type:"text",placeholder:"Buscar monumento o lugar...",value:g,onChange:a=>o(a.target.value),style:{width:"100%",padding:"0.45rem 1rem 0.45rem 2.2rem",borderRadius:"var(--radius-sm)",border:"1px solid #c9d8f5",fontSize:"0.88rem",outline:"none"}})]})]}),e.jsx("div",{className:"category-filters",role:"tablist",children:C.map(a=>{const l=n===a;let i=0;return a==="Todos"?i=b.length:a==="Patrimonio Oficial"?i=b.filter(r=>r.isOfficial).length:i=b.filter(r=>r.category===a).length,e.jsxs("button",{className:`cat-pill ${l?"active":""}`,onClick:()=>u(a),role:"tab","aria-selected":l,children:[e.jsx("span",{children:a}),e.jsx("span",{className:"cat-count",children:i})]},a)})})]})}),e.jsx("div",{className:"places-cards-grid",children:y.map(a=>{const l=p===a.id;return e.jsxs("article",{className:"place-detail-card",id:a.id,children:[e.jsxs("div",{className:"place-image-wrap",children:[e.jsx("img",{src:a.image,alt:a.name,loading:"lazy",width:"600",height:"380",onError:i=>{a.fallbackImage&&i.target.src!==a.fallbackImage&&(i.target.src=a.fallbackImage)}}),e.jsx("span",{className:"place-category-tag",children:a.category}),a.isOfficial&&e.jsx("span",{className:"place-official-tag",children:"OFICIAL"}),e.jsx("span",{className:"place-year-pill",children:a.year})]}),e.jsxs("div",{className:"place-content-body",children:[e.jsx("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:"0.5rem",marginBottom:"0.5rem"},children:e.jsx("span",{className:"place-badge-type",children:a.officialBadge})}),e.jsx("h3",{children:a.name}),e.jsxs("div",{className:"place-meta-item",children:[e.jsx(F,{size:16}),e.jsx("span",{children:a.location})]}),e.jsxs("div",{className:"place-meta-item",children:[e.jsx(Q,{size:16}),e.jsx("span",{children:a.schedule})]}),e.jsx("div",{className:"place-prose",children:a.paragraphs.map((i,r)=>e.jsx("p",{children:i},r))}),e.jsxs("div",{className:"place-highlights-box",children:[e.jsx("strong",{children:"Hitos y Características Destacadas:"}),e.jsx("ul",{children:a.highlights.map((i,r)=>e.jsxs("li",{children:[e.jsx(Z,{size:14,className:"hl-check"}),e.jsx("span",{children:i})]},r))})]}),e.jsxs("div",{className:"place-actions-row",children:[e.jsxs("a",{href:a.googleMapsUrl,target:"_blank",rel:"noopener noreferrer",className:"btn-map-action",title:"Abrir ubicación en Google Maps",children:[e.jsx(Ve,{size:15}),e.jsx("span",{children:"CÓMO LLEGAR"}),e.jsx(W,{size:13,style:{marginLeft:"2px",opacity:.8}})]}),e.jsxs("button",{type:"button",className:`btn-map-toggle ${l?"active":""}`,onClick:()=>A(a.id),"aria-expanded":l,children:[e.jsx(he,{size:15}),e.jsx("span",{children:l?"Ocultar Mapa":"Ver Mapa en Pantalla"}),l?e.jsx(Pe,{size:14}):e.jsx(K,{size:14})]})]}),l&&e.jsxs("div",{className:"place-map-wrapper",children:[e.jsx("iframe",{src:a.mapEmbedUrl,className:"place-map-iframe",title:`Mapa de ${a.name}`,allowFullScreen:"",loading:"lazy",referrerPolicy:"no-referrer-when-downgrade"}),e.jsxs("div",{style:{padding:"0.6rem 0.9rem",background:"#ffffff",display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"0.78rem",color:"#666"},children:[e.jsx("span",{children:"Ubicación verificada en Google Maps · Luque, Paraguay"}),e.jsx("a",{href:a.googleMapsUrl,target:"_blank",rel:"noopener noreferrer",style:{color:"var(--primary-blue)",fontWeight:600,textDecoration:"underline"},children:"Abrir en pantalla completa ↗"})]})]})]})]},a.id)})}),e.jsxs("div",{className:"tourism-tips-banner",children:[e.jsx("div",{className:"tourism-tips-icon",children:e.jsx(Ea,{size:32})}),e.jsxs("div",{children:[e.jsx("h3",{children:"Circuito Turístico y Patrimonial Municipal"}),e.jsxs("p",{children:["Los cuatro monumentos históricos oficiales se encuentran convenientemente ubicados en el radio cívico y urbano de Luque. Recomendamos iniciar el recorrido en la ",e.jsx("strong",{children:"Antigua Estación del Tren"}),", visitar el ",e.jsx("strong",{children:"Mausoleo del Gral. Elizardo Aquino"})," en la plaza central, ingresar al majestuoso"," ",e.jsx("strong",{children:"Santuario Virgen del Rosario"})," para apreciar su puerta colonial original y, durante las festividades de fin de año (22 al 30 de diciembre), concurrir en familia al tradicional"," ",e.jsx("strong",{children:"Pesebre Hidráulico Sabaté"})," en el barrio Bella Vista."]})]})]})]})})]})}function ji({onBackToHome:t}){const[n,u]=d.useState(""),[p,h]=d.useState("Todos"),[g,o]=d.useState(!1),[b,C]=d.useState("both"),y=[{num:1,id:"campo-grande",name:"Campo Grande",zone:"Casco Central / Oeste",type:"Barrio Urbano y Residencial",desc:"Sector residencial y de servicios colindante con el Parque Ñu Guasu y el Aeropuerto Internacional Silvio Pettirossi. Se destaca por sus modernos loteamientos, seguridad y rápidos accesos viales.",equipments:["Parque Ñu Guasu (Sector Luque)","Parroquia San Cristóbal","Complejos Deportivos","Colegios Privados"],comisiones:"Comisión Vecinal Campo Grande"},{num:2,id:"laurelty",name:"Laurelty",zone:"Zona Sur",type:"Barrio Urbano e Industrial",desc:"Pujante polo comercial, metalúrgico y de calzados que conecta Luque con San Lorenzo. Gran dinamismo vecinal con escuelas y clubes barriales activos.",equipments:["Subcomisaría de Laurelty","Escuela San Rafael","Centro Comunitario","Talleres Manufactureros"],comisiones:"Comisión Barrial Laurelty Seguro"},{num:3,id:"hugua-de-seda",name:"Hugua de Seda",zone:"Zona Sur",type:"Barrio Residencial Tradicional",desc:"Comunidad residencial de arraigo familiar y calles arboladas, ubicada en la transición entre el casco urbano y el sur del municipio. Fomenta el deporte infantil y juvenil.",equipments:["Plazas Comunitarias","Escuela Básica","Capilla San Francisco","Canchas Deportivas"],comisiones:"Comisión de Fomento Hugua de Seda"},{num:4,id:"isla-bogado",name:"Isla Bogado",zone:"Zona Sur",type:"Compañía y Barrio del Sur",desc:"Una de las áreas con mayor densidad demográfica y extensión de Luque, con límites hacia Capiatá y San Lorenzo. Intensa vida social y comercial comunitaria.",equipments:["Centro de Salud Isla Bogado","Colegio Técnico Comunitario","Clubes de Fútbol Barrial","Comisarías"],comisiones:"Coordinadora de Comisiones Vecinales de Isla Bogado"},{num:5,id:"canada-san-rafael",name:"Cañada San Rafael",zone:"Zona Sur",type:"Barrio Residencial y Comunitario",desc:"Barrio con activa organización de base vecinal, cooperativas de ahorro y crédito, y permanente ejecución de empedrados e iluminación comunitaria.",equipments:["Plaza San Rafael","Centro Educativo Inicial","Salón Multiuso Comunitario","Dispensario"],comisiones:"Comisión Vecinal Pro-Progreso San Rafael"},{num:6,id:"costa-sosa",name:"Costa Sosa",zone:"Zona Sur",type:"Barrio y Compañía en Expansión",desc:"Sector que ha experimentado un fuerte crecimiento urbanístico gracias a nuevas vías de interconexión pavimentadas que unen la autopista con el microcentro.",equipments:["Dispensario Médico Costa Sosa","Escuela Graduada","Canchas sintéticas recreativas","Plazas"],comisiones:"Comisión Pro-Empedrado y Seguridad Costa Sosa"},{num:7,id:"ycua-dure",name:"Ycuá Duré",zone:"Zona Central / Sur",type:"Barrio Tradicional de Manantiales",desc:"Barrio emblemático y de gran riqueza identitaria luqueña. Su nombre evoca las vertientes históricas que abastecían a la comunidad. Hoy cuenta con colegios y centros de salud.",equipments:["USF Ycuá Duré","Colegios Públicos","Capilla y Centro Social","Polideportivos"],comisiones:"Comisión Vecinal de Fomento Ycuá Duré"},{num:8,id:"makai",name:"Maka’i",zone:"Zona Sur",type:"Barrio Residencial y Comercial",desc:"Histórico asentamiento que honra al cacique Maka’i. Actualmente es uno de los ejes residenciales más pujantes de la ciudad, con supermercados, farmacias y escuelas.",equipments:["USF Maka’i","Colegio Parroquial San José","Club Deportivo Maka’i","Plaza Comunitaria"],comisiones:"Comisión Pro-Desarrollo Maka’i"},{num:9,id:"yaguarete-cora",name:"Yaguareté Corá",zone:"Zona Norte y Compañías",type:"Compañía Histórica Rural-Urbana",desc:"Tradicional compañía del norte de Luque cuyos antecedentes se remontan a las postas coloniales y áreas de pastoreo del siglo XVIII. Preserva su tranquilidad ambiental.",equipments:["Escuela Básica Comunitaria","Capilla Barrial","Campos Deportivos","Puestos de Salud"],comisiones:"Comisión Vecinal Yaguareté Corá"},{num:10,id:"marambure",name:"Maramburé",zone:"Zona Norte y Compañías",type:"Compañía Tradicional Extensa",desc:"Una de las compañías de mayor superficie y tradición agrícola de Luque, poblada por familias fundadoras y con nuevos desarrollos residenciales arbolados.",equipments:["Puesto de Salud Maramburé","Escuela Graduada N° 451","Capilla San Blas","Subcomisaría Policial"],comisiones:"Comisión Vecinal Unida de Maramburé"},{num:11,id:"primer-barrio",name:"Primer Barrio",zone:"Casco Central",type:"Barrio Cívico e Histórico Auriazul",desc:"El corazón cívico y deportivo de Luque. Sede oficial del Club Sportivo Luqueño y su mítico Estadio Feliciano Cáceres. Es epicentro de festejos ciudadanos y memoria patriótica.",equipments:["Estadio Feliciano Cáceres","Escuela Gral. Elizardo Aquino","Sede Sportivo Luqueño","Paseos Comerciales"],comisiones:"Comisión Vecinal Auriazul Primer Barrio"},{num:12,id:"segundo-barrio",name:"Segundo Barrio",zone:"Casco Central",type:"Barrio Artesanal de Orfebres",desc:"Cuna indiscutida de los maestros de la filigrana en oro y plata y luthiers de arpas paraguayas. Calles históricas adoquinadas y casonas de galerías continuas.",equipments:["Talleres Tradicionales de Filigrana","Luthiers de Arpas y Guitarras","Institutos Educativos"],comisiones:"Comisión de Fomento Segundo Barrio"},{num:13,id:"tercer-barrio",name:"Tercer Barrio",zone:"Casco Central",type:"Barrio Urbano y Educativo",desc:"Sede de emblemáticos colegios secundarios y dependencias cívicas. Conecta fluidamente el casco antiguo con las salidas hacia San Lorenzo y la ruta a Areguá.",equipments:["Colegio Nacional de Luque","USF Tercer Barrio","Plazas Barriales","Centros Asistenciales"],comisiones:"Comisión de Mejoramiento Barrial Tercer Barrio"},{num:14,id:"cuarto-barrio",name:"Cuarto Barrio",zone:"Casco Central",type:"Barrio Residencial y Comercial Denso",desc:"Área urbana densamente poblada con intensa actividad comercial de almacenes, farmacias y microempresas familiares, con clubes sociales y centros de salud.",equipments:["Centro de Salud Municipal","Club Capitán Andrés Insfrán","Escuela Básica N° 267","Plazas Recreativas"],comisiones:"Asociación de Vecinos de Cuarto Barrio"},{num:15,id:"zarate-isla",name:"Zárate Isla",zone:"Zona Norte y Compañías",type:"Compañía Heroica y Productiva",desc:"Cuna natal del ilustre héroe nacional Gral. José Elizardo Aquino. Combina huertas tradicionales, granjas y modernos loteamientos cerrados en constante valorización.",equipments:["USF Zárate Isla","Capilla Virgen de Fátima","Club Social y Deportivo Zárate Isla","Colegios"],comisiones:"Comisión Vecinal de Fomento Zárate Isla"},{num:16,id:"loma-merlo",name:"Loma Merlo",zone:"Casco Central / Oeste",type:"Barrio Corporativo, Turístico y Hotelero",desc:"Estratégico polo internacional de Luque. Concentra la sede de la CONMEBOL, cadenas hoteleras 5 estrellas y modernos edificios corporativos sobre la autopista.",equipments:["Sede Central y Museo de la CONMEBOL","Hoteles 5 Estrellas","Autopista Silvio Pettirossi"],comisiones:"Asociación de Vecinos Loma Merlo"},{num:17,id:"ykua-karanday",name:"Ykua Karanda’y",zone:"Zona Central / Sur",type:"Barrio Histórico de Manantiales y Artesanía",desc:"Histórico enclave de nacientes de agua dulce y tejedoras de fibras de palma karanda’y (sombreros, cestos y pantallas tradicionales). Símbolo de laboriosidad comunitaria.",equipments:["Manantial Histórico Ykua","Capilla Comunitaria","Plazoleta Verde y Canchas","Talleres de Artesanía"],comisiones:"Comisión de Rescate Cultural e Hídrico Ykua Karanda’y"},{num:18,id:"ykaa",name:"Yka’a",zone:"Zona Sur",type:"Barrio Residencial y Productivo",desc:"Nombrado en memoria del antiguo cacique Yka’a. Sector dinámico con talleres de confección textil, carpinterías y una conexión directa hacia el este del departamento.",equipments:["USF Yka’a","Escuela Básica Graduada","Plaza San Antonio","Capillas Tradicionales"],comisiones:"Comisión de Acción Vecinal Yka’a"},{num:19,id:"mora-kue",name:"Mora Kue",zone:"Zona Norte y Compañías",type:"Compañía Residencial y Comercial",desc:"Extensa y poblada compañía del sector norte luqueño. Cuenta con un activo movimiento comercial sobre sus arterias pavimentadas, cooperativas y centros escolares.",equipments:["USF Mora Kue","Colegios Públicos y Subvencionados","Plaza Deportiva Mora Kue","Puestos Policiales"],comisiones:"Comisión Vecinal Pro-Progreso Mora Kue"},{num:20,id:"canada-garay",name:"Cañada Garay",zone:"Zona Norte y Compañías",type:"Compañía Semirrural y Residencial",desc:"Comunidad caracterizada por su tranquilidad campestre, quintas familiares de fin de semana y comités vecinales abocados al mejoramiento de caminos vecinales.",equipments:["Escuela Básica N° 340","Capilla San Roque","Cancha Comunitaria","Salón Vecinal"],comisiones:"Comisión Vecinal Cañada Garay"},{num:21,id:"yukyry",name:"Yukyry",zone:"Zona Este / Humedales",type:"Compañía Histórica y de Humedales",desc:"Asentamiento histórico a orillas del arroyo de aguas saladas Yukyry, fundamental en los orígenes coloniales de 1537. Importante corredor ecológico de humedales.",equipments:["Puente y Cuenca Yukyry","Centro Escolar","Capilla Tradicional","Puestos de Auxilio"],comisiones:"Comisión Ambiental y Vecinal Yukyry"},{num:22,id:"ita-angua",name:"Itá Angu’a",zone:"Zona Norte y Compañías",type:"Compañía Tradicional",desc:"Compañía de hermosos paisajes serranos y topografía quebrada, con pobladores dedicados a la agricultura familiar, quintas y producción comunitaria.",equipments:["Capilla San Isidro Labrador","Escuela Rural","Salón Social Barrial","Canchas"],comisiones:"Comisión de Vecinos Itá Angu’a"},{num:23,id:"marin-kaaguy",name:"Marin Ka’aguy",zone:"Zona Norte y Compañías",type:"Compañía Ecológica y Rural",desc:"Sector preservado con vegetación nativa y arroyos cristalinos. Destacado por su entorno pacífico, granjas avícolas y fincas de esparcimiento.",equipments:["Escuela Básica","Senderos Verdes","Comité de Productores","Capilla Comunitaria"],comisiones:"Comisión de Fomento Marin Ka’aguy"},{num:24,id:"tarumandy",name:"Tarumandy",zone:"Zona Norte / Ruta a San Ber",type:"Compañía Turística y Eco-Recreativa",desc:"Eje ecoturístico sobre la ruta Luque - San Bernardino. Ofrece posadas campestres, balnearios naturales sobre arroyos y productores frutihortícolas locales.",equipments:["Puesto de Salud Tarumandy","Balnearios y Posadas Turísticas","Escuela Rural","Capilla San Roque"],comisiones:"Comisión de Turismo y Productores de Tarumandy"},{num:25,id:"itapuami-1",name:"Itapuamí I",zone:"Zona Norte y Compañías",type:"Compañía Agropecuaria y Campestre",desc:"Primera sección de la histórica compañía Itapuamí. Reconocida por sus tambos lecheros tradicionales, huertas orgánicas y apacible vida comunitaria.",equipments:["Capilla San Pedro","Escuela Rural N° 812","Plaza Itapuamí","Comités Agrícolas"],comisiones:"Comité de Vecinos Itapuamí I"},{num:26,id:"itapuami-2",name:"Itapuamí II",zone:"Zona Norte y Compañías",type:"Compañía Agropecuaria de Altura",desc:"Segunda sección en colindancia con las serranías de la Cordillera de los Altos. Destacan sus panorámicas naturales, pequeñas chacras y cría de animales menores.",equipments:["Escuela Comunitaria","Puesto Policial Rural","Centro de Acopio Agrícola","Capilla"],comisiones:"Comisión Vecinal Itapuamí II"},{num:27,id:"tarumandy-rio-salado",name:"Tarumandy del Río Salado",zone:"Zona Norte / Cuenca del Lago",type:"Compañía Ribereña y Ecológica",desc:"Sector ribereño sobre las márgenes del Río Salado, afluente del Lago Ypacaraí. Zona de alto valor biológico, pesca artesanal y reservas naturales.",equipments:["Embarcadero y Mirador del Río Salado","Escuela Rural","Puesto de Guardaparques","Capilla"],comisiones:"Comisión de Protección Ribereña Río Salado"},{num:28,id:"nueva-asuncion",name:"Nueva Asunción",zone:"Zona Norte y Compañías",type:"Compañía en Consolidación Urbana",desc:"Comunidad en constante desarrollo urbanístico, caracterizada por la llegada de nuevas familias, comités pro-empedrado y extensión de redes de servicios básicos.",equipments:["Plaza Comunitaria Nueva Asunción","Capilla Vecinal","Comité de Mejoramiento Barrial"],comisiones:"Comisión Pro-Desarrollo Nueva Asunción"}],A=["Todos","Casco Central","Zona Sur","Zona Norte y Compañías"],a=d.useMemo(()=>y.filter(i=>{let r=!0;p==="Casco Central"?r=i.zone.includes("Casco Central"):p==="Zona Sur"?r=i.zone.includes("Zona Sur")||i.zone.includes("Central / Sur"):p==="Zona Norte y Compañías"&&(r=i.zone.includes("Zona Norte")||i.zone.includes("Zona Este"));const f=n.toLowerCase().trim();if(!f)return r;const N=i.num.toString(),E=(i.name+" "+N+" "+i.desc+" "+i.type+" "+i.equipments.join(" ")+" "+i.comisiones).toLowerCase();return r&&(E.includes(f)||f===N)}),[n,p]),l=i=>{const r=document.getElementById(`barrio-${i}`);r&&(r.scrollIntoView({behavior:"smooth",block:"center"}),r.classList.add("barrio-highlight-pulse"),setTimeout(()=>{r.classList.remove("barrio-highlight-pulse")},2e3))};return e.jsxs("div",{className:"subpage-view",children:[e.jsx(H,{eyebrow:"DIVISIÓN TERRITORIAL Y COMUNIDAD",title:"Barrios y Compañías de Luque",subtitle:"Conocé los 28 barrios y compañías oficiales que componen la estructura municipal de Luque: mapa territorial, nómina oficial, equipamiento comunitario y comisiones vecinales.",category:"Ciudad",badge:"Nomenclatura Municipal Oficial",onBackToHome:t}),e.jsx("section",{className:"section-pad",children:e.jsxs("div",{className:"container",children:[e.jsxs("div",{className:"barrios-stats-grid",children:[e.jsxs("div",{className:"barrio-stat-box",children:[e.jsx(Na,{size:24}),e.jsxs("div",{children:[e.jsx("b",{children:"28 Barrios Oficiales"}),e.jsx("span",{children:"Estructura municipal homologada"})]})]}),e.jsxs("div",{className:"barrio-stat-box",children:[e.jsx(le,{size:24}),e.jsxs("div",{children:[e.jsx("b",{children:"+180 Comisiones Vecinales"}),e.jsx("span",{children:"Participación comunitaria activa"})]})]}),e.jsxs("div",{className:"barrio-stat-box",children:[e.jsx(Aa,{size:24}),e.jsxs("div",{children:[e.jsx("b",{children:"22 Unidades de Salud (USF)"}),e.jsx("span",{children:"Atención primaria en territorio"})]})]}),e.jsxs("div",{className:"barrio-stat-box",children:[e.jsx(ja,{size:24}),e.jsxs("div",{children:[e.jsx("b",{children:"+90 Instituciones Educativas"}),e.jsx("span",{children:"Escuelas y colegios públicos"})]})]})]}),e.jsx("div",{className:"barrios-official-banner-wrap",style:{marginBottom:"2.5rem"},children:e.jsxs("div",{className:"barrios-layout-split",children:[e.jsxs("div",{className:"barrios-table-card",children:[e.jsxs("div",{className:"barrios-table-header",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.5rem"},children:[e.jsx(xa,{size:18,style:{color:"var(--accent-yellow)"}}),e.jsx("span",{className:"barrios-table-eyebrow",children:"NÓMINA INSTITUCIONAL"})]}),e.jsx("h3",{children:"Barrios de Luque (Oficial N.º 1 al 28)"}),e.jsx("p",{children:"Hacé clic en cualquier barrio para ubicar su ficha informativa detallada:"})]}),e.jsx("div",{className:"barrios-table-scroll-container",children:e.jsxs("table",{className:"barrios-wikitable",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{style:{width:"40px",textAlign:"center"},children:"N.º"}),e.jsx("th",{children:"Barrio / Compañía"}),e.jsx("th",{style:{width:"40px",textAlign:"center"},children:"N.º"}),e.jsx("th",{children:"Barrio / Compañía"})]})}),e.jsx("tbody",{children:Array.from({length:14}).map((i,r)=>{const f=y[r],N=y[r+14];return e.jsxs("tr",{children:[e.jsx("td",{className:"td-num",children:e.jsx("b",{children:f.num})}),e.jsx("td",{className:"td-name",children:e.jsx("button",{type:"button",className:"table-barrio-link",onClick:()=>l(f.id),title:`Ver detalles de ${f.name}`,children:f.name})}),e.jsx("td",{className:"td-num",children:e.jsx("b",{children:N.num})}),e.jsx("td",{className:"td-name",children:e.jsx("button",{type:"button",className:"table-barrio-link",onClick:()=>l(N.id),title:`Ver detalles de ${N.name}`,children:N.name})})]},r)})})]})}),e.jsx("div",{style:{padding:"0.75rem 1.25rem",background:"#f8fafc",borderTop:"1px solid #e2e8f0",fontSize:"0.78rem",color:"#64748b"},children:e.jsx("span",{children:"* Clasificación oficial según el Catastro Territorial de la Municipalidad de Luque."})})]}),e.jsxs("div",{className:"barrios-map-card",children:[e.jsxs("div",{className:"barrios-map-header",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.5rem"},children:[e.jsx(he,{size:18,style:{color:"var(--primary-blue)"}}),e.jsx("span",{className:"barrios-map-eyebrow",children:"PLANO GENERAL DEL DISTRITO"})]}),e.jsxs("button",{type:"button",className:"btn-expand-map",onClick:()=>o(!0),title:"Ver mapa en pantalla completa",children:[e.jsx(Ia,{size:14}),e.jsx("span",{children:"Pantalla Completa"})]})]}),e.jsx("h3",{children:"Mapa de Barrios y Lugares Turísticos"})]}),e.jsx("div",{className:"barrios-map-img-frame",style:{cursor:"default"},children:e.jsx("iframe",{src:"https://maps.google.com/maps?q=Luque,+Paraguay&t=&z=13&ie=UTF8&iwloc=&output=embed",title:"Mapa oficial de Barrios y Distrito de Luque",loading:"lazy",allowFullScreen:!0,referrerPolicy:"no-referrer-when-downgrade",style:{width:"100%",height:"420px",border:0,display:"block"}})}),e.jsxs("div",{style:{padding:"0.85rem 1.25rem",background:"#f8fafc",borderTop:"1px solid #e2e8f0",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"0.5rem",fontSize:"0.8rem",color:"#475569"},children:[e.jsx("span",{children:"División política con límites y principales atractivos"}),e.jsx("a",{href:"https://www.google.com/maps/place/Luque,+Paraguay",target:"_blank",rel:"noopener noreferrer",className:"map-download-link",style:{color:"var(--primary-blue)",fontWeight:700,textDecoration:"none"},children:"Abrir en Google Maps ↗"})]})]})]})}),e.jsx("div",{className:"barrios-search-filter-wrap",children:e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"1rem",width:"100%"},children:[e.jsxs("div",{className:"search-field",style:{flex:"1 1 320px",maxWidth:"500px"},children:[e.jsx(U,{size:20,className:"search-field-icon"}),e.jsx("input",{type:"text",value:n,onChange:i=>u(i.target.value),placeholder:"Buscar barrio por nombre, número (1-28) o equipamiento...","aria-label":"Buscar barrio de Luque"}),n&&e.jsx("button",{className:"clear-search-btn",onClick:()=>u(""),"aria-label":"Limpiar búsqueda",children:"×"})]}),e.jsx("div",{className:"category-filters",role:"tablist",children:A.map(i=>{let r=0;i==="Todos"?r=y.length:i==="Casco Central"?r=y.filter(N=>N.zone.includes("Casco Central")).length:i==="Zona Sur"?r=y.filter(N=>N.zone.includes("Zona Sur")||N.zone.includes("Central / Sur")).length:i==="Zona Norte y Compañías"&&(r=y.filter(N=>N.zone.includes("Zona Norte")||N.zone.includes("Zona Este")).length);const f=p===i;return e.jsxs("button",{className:`cat-pill ${f?"active":""}`,onClick:()=>h(i),role:"tab","aria-selected":f,children:[e.jsx("span",{children:i}),e.jsx("span",{className:"cat-count",children:r})]},i)})})]})}),e.jsxs("div",{className:"search-results-bar",children:[e.jsxs("span",{children:["Mostrando ",e.jsx("strong",{children:a.length})," de ",y.length," barrios y compañías oficiales",p!=="Todos"&&` en "${p}"`,n&&` para "${n}"`]}),(n||p!=="Todos")&&e.jsx("button",{className:"btn-reset",onClick:()=>{u(""),h("Todos")},children:"Ver todos los barrios"})]}),e.jsx("div",{className:"barrios-cards-grid",children:a.map(i=>e.jsxs("div",{className:"barrio-detail-card",id:`barrio-${i.id}`,children:[e.jsxs("div",{className:"barrio-card-header",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:"0.5rem",marginBottom:"0.5rem"},children:[e.jsxs("span",{className:"barrio-official-num-pill",children:["N.º ",i.num<10?`0${i.num}`:i.num]}),e.jsx("span",{className:"barrio-zone-pill",children:i.zone})]}),e.jsxs("div",{className:"barrio-title-wrap",children:[e.jsx("h3",{children:i.name}),e.jsx("span",{className:"barrio-type-label",children:i.type})]})]}),e.jsx("p",{className:"barrio-desc",children:i.desc}),e.jsxs("div",{className:"barrio-equipments-box",children:[e.jsx("strong",{children:"Equipamiento e Hitos Comunitarios:"}),e.jsx("div",{className:"barrio-tags-wrap",children:i.equipments.map((r,f)=>e.jsxs("span",{className:"barrio-equipment-tag",children:[e.jsx(te,{size:12}),e.jsx("span",{children:r})]},f))})]}),e.jsxs("div",{className:"barrio-footer-info",children:[e.jsxs("div",{className:"barrio-comision-row",children:[e.jsx(le,{size:14}),e.jsxs("small",{children:[e.jsx("b",{children:"Organización:"})," ",i.comisiones]})]}),e.jsxs("a",{href:`https://www.google.com/maps/search/Luque+Paraguay+Barrio+${encodeURIComponent(i.name)}`,target:"_blank",rel:"noopener noreferrer",className:"barrio-map-link-btn",title:`Ver ${i.name} en Google Maps`,children:[e.jsx(F,{size:13}),e.jsx("span",{children:"Ubicar en Mapa"}),e.jsx(W,{size:12,style:{opacity:.7}})]})]})]},i.id))}),e.jsxs("div",{className:"vecinos-participation-card",children:[e.jsx("div",{className:"vecinos-card-icon",children:e.jsx(le,{size:32})}),e.jsxs("div",{className:"vecinos-card-text",children:[e.jsx("h3",{children:"¿Formás parte de una Comisión Vecinal en Luque?"}),e.jsx("p",{children:"La Dirección de Bienestar Social y Participación Ciudadana brinda asesoramiento técnico para el reconocimiento municipal oficial, asambleas de renovación de autoridades barriales y presentación de proyectos de plazas, empedrados, iluminación y saneamiento ambiental."}),e.jsx("div",{className:"vecinos-card-cta",children:e.jsx("a",{href:"#contacto",onClick:t,className:"btn btn-navy",children:e.jsx("span",{children:"Mesa de Atención a Comisiones Vecinales"})})})]})]})]})}),g&&e.jsx("div",{className:"barrio-modal-overlay",onClick:()=>o(!1),children:e.jsxs("div",{className:"barrio-modal-content",onClick:i=>i.stopPropagation(),children:[e.jsxs("div",{className:"barrio-modal-header",children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.6rem"},children:[e.jsx(he,{size:20,style:{color:"var(--accent-yellow)"}}),e.jsx("h4",{children:"Plano Oficial de Barrios y Puntos Turísticos de Luque"})]}),e.jsx("button",{type:"button",className:"barrio-modal-close-btn",onClick:()=>o(!1),"aria-label":"Cerrar modal",children:e.jsx(k,{size:20})})]}),e.jsx("div",{className:"barrio-modal-body",style:{padding:0},children:e.jsx("iframe",{src:"https://maps.google.com/maps?q=Luque,+Paraguay&t=&z=13&ie=UTF8&iwloc=&output=embed",title:"Mapa oficial ampliado de Luque",loading:"lazy",allowFullScreen:!0,referrerPolicy:"no-referrer-when-downgrade",style:{width:"100%",height:"70vh",minHeight:"420px",border:0,display:"block"}})}),e.jsxs("div",{className:"barrio-modal-footer",children:[e.jsx("span",{children:"Municipalidad de Luque · Departamento Central, Paraguay"}),e.jsx("a",{href:"https://www.google.com/maps/place/Luque,+Paraguay",target:"_blank",rel:"noopener noreferrer",className:"btn btn-navy",style:{padding:"0.4rem 0.9rem",fontSize:"0.85rem"},children:"Abrir en Google Maps ↗"})]})]})})]})}function xi({onBackToHome:t}){const[n,u]=d.useState("Todos"),[p,h]=d.useState(""),[g,o]=d.useState(null),b=[{id:"nu-guasu",name:"Parque Ñu Guasu",type:"Parque Ecológico y Deportivo",category:"Parques y Naturaleza",image:"/Parque Ñu guazu.jfif",fallbackImage:"/conmebol-luque.jpg",extension:"Más de 150 hectáreas de áreas verdes",location:"Autopista Silvio Pettirossi (Acceso Luque - Asunción)",hours:"Lunes a Domingo de 05:00 a 20:30 hs",cost:"Entrada Libre y Gratuita",googleMapsUrl:"https://maps.google.com/?q=Parque+Nu+Guasu+Luque",mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.3875323945415!2d-57.53424168498877!3d-25.27438138386008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da79d0f507b9f%3A0xe54d8ec6fe9b50b7!2sParque%20%C3%91u%20Guasu!5e0!3m2!1ses!2spy!4v1652835000000!5m2!1ses!2spy",description:"El principal pulmón verde y deportivo de Luque. Cuenta con dos extensas lagunas con peces y aves silvestres, circuito de caminata de 5 km, ciclovías pavimentadas exclusivas, gimnasios biosaludables al aire libre y canchas de fútbol, vóley y tenis.",facilities:["Circuito aeróbico peatonal de 5 km señalizado","Ciclovía segregada exclusiva para bicicletas y patines","Lagunas con pasarelas de madera y miradores de fauna","Canchas reglamentarias de tenis, básquet y fútbol","Estacionamiento vigilado y puestos de primeros auxilios"]},{id:"ciclovia-luque",name:"Ciclovía Municipal Valois Rivarola",type:"Circuito Deportivo Urbano",category:"Circuitos Urbanos",image:"/ciclovia de luque.jpg",fallbackImage:"/lugar-estacion.jpg",extension:"2.5 km lineales en el corazón cívico de Luque",location:"Calle Pedro Juan Caballero y Valois Rivarola (Barrio Bella Vista)",hours:"Abierto las 24 horas (Iluminación LED nocturna)",cost:"Acceso Público Gratuito",googleMapsUrl:"https://maps.google.com/?q=Ciclovia+Municipal+de+Luque",mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1752.7501649877352!2d-57.49154170135292!3d-25.26320961513301!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da561f09ca0a9%3A0x2c70a08d51bdcce4!2sAntigua%20Estaci%C3%B3n%20del%20Tren!5e0!3m2!1ses!2spy!4v1652831846534!5m2!1ses!2spy",description:"Paseo lineal urbano construido sobre la franja histórica de la antigua estación de tren. Es el punto de encuentro vespertino favorito de los vecinos luqueños para trotar, andar en bicicleta, hacer ejercicios y compartir el tereré.",facilities:["Pista iluminada de trote, caminata y patinaje","Parque de calistenia y gimnasio biosaludable al aire libre","Zona de juegos infantiles inclusivos para los más pequeños","Seguridad ciudadana y patrullaje de la Policía Urbana de Luque","Cercanía inmediata a la histórica Estación de Tren"]},{id:"conmebol-museo",name:"Sede Central y Museo de la CONMEBOL",type:"Atracción Turística Internacional",category:"Complejos Deportivos",image:"/conmebol-luque.jpg",fallbackImage:"/arpa-luque.jpg",extension:"Centro de Convenciones y Museo Internacional",location:"Autopista Silvio Pettirossi y Valois Rivarola",hours:"Martes a Domingos de 09:00 a 18:00 hs",cost:"Visitas programadas y público general",googleMapsUrl:"https://maps.google.com/?q=Museo+del+Futbol+Sudamericano+CONMEBOL+Luque",mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.8285523945415!2d-57.51950008498877!3d-25.25950008386008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da62a048756c7%3A0x7d6f55e5b3ee581b!2sCONMEBOL!5e0!3m2!1ses!2spy!4v1652835200000!5m2!1ses!2spy",description:"Sede del gobierno del fútbol sudamericano y su moderno Museo del Fútbol Sudamericano. Ofrece una experiencia interactiva sin igual con trofeos históricos originales (Copa Libertadores, Copa América), salas inmersivas 360°, estatuas de leyendas y cine.",facilities:["Museo interactivo con trofeos originales de América y el mundo","Salas de realidad virtual 360° y simuladores de tiro al penal","Tienda oficial de indumentaria deportiva y souvenirs","Paseo de las estrellas del fútbol sudamericano con estatuas de cera","Auditorios de congresos y convenciones internacionales"]},{id:"parque-olimpico",name:"Parque Olímpico y Comité Olímpico Paraguayo",type:"Complejo de Alto Rendimiento",category:"Complejos Deportivos",image:"/comite olimpico.jpg",fallbackImage:"/conmebol-luque.jpg",extension:"100 hectáreas de infraestructura deportiva federada",location:"Acceso Ñu Guasu (frente a la Fuerza Aérea)",hours:"Todos los días según competencias y entrenamientos",cost:"Acceso a eventos deportivos federados y academias",googleMapsUrl:"https://maps.google.com/?q=Comite+Olimpico+Paraguayo+Luque",mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.4500000000003!2d-57.52850000000000!3d-25.27250000000000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da79c13d30b69%3A0xe54c12695576a89c!2sComit%C3%A9%20Ol%C3%ADmpico%20Paraguayo!5e0!3m2!1ses!2spy!4v1652835300000!5m2!1ses!2spy",description:"La máxima infraestructura deportiva de la República del Paraguay. Escenario central de los históricos Juegos Suramericanos ASU 2022 y sede de campeonatos internacionales de atletismo, natación, ciclismo en velódromo, gimnasia y deportes de combate.",facilities:["Pista sintética oficial de atletismo de 8 carriles certificados World Athletics","Centro acuático olímpico con piscinas climatizadas reglamentarias","Velódromo techado para ciclismo de pista de clase mundial","Skatepark profesional de nivel internacional","Hotelería deportiva y centro de ciencias aplicadas al deporte"]},{id:"feliciano-caceres",name:"Estadio Feliciano Cáceres (Sportivo Luqueño)",type:"Templo del Deporte Auriazul",category:"Complejos Deportivos",image:"/Estadio de luque.jpg",fallbackImage:"/farias.jpg",extension:"Capacidad homologada para 27.000 espectadores",location:"Capitán Bado esq. Sportivo Luqueño (Primer Barrio)",hours:"Días de partidos oficiales APF y visitas institucionales",cost:"Entradas según fixture y sector del estadio",googleMapsUrl:"https://maps.google.com/?q=Estadio+Feliciano+Caceres+Luque",mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.8900000000003!2d-57.49800000000000!3d-25.27000000000000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945daf8b528b1827%3A0xcda6bce39a8286a1!2sEstadio%20Feliciano%20C%C3%A1ceres!5e0!3m2!1ses!2spy!4v1652835400000!5m2!1ses!2spy",description:"Escenario emblemático del fútbol paraguayo, subsede de la Copa América 1999 y hogar incondicional del Club Sportivo Luqueño. Con sus gradas azul y oro, es el símbolo viviente de la pasión, el fervor y la identidad deportiva de Luque.",facilities:["Césped natural con sistema de drenaje de estándar internacional","Museo de trofeos históricos y sala de prensa del club","Gimnasio de musculación y canchas auxiliares de entrenamiento","Palcos preferenciales climatizados y cabinas de transmisión"]},{id:"plaza-mariscal-lopez",name:"Plaza Mariscal Francisco Solano López",type:"Plaza Histórica y Pulmón Cívico",category:"Plazas y Paseos",image:"/Plaza Mariscal Lopez.jpg",fallbackImage:"/historia-plaza.jpg",extension:"Manzana verde en el casco histórico y cívico",location:"Entre calles Mcal. López, Cerro Corá, Rosario y Capitán Bado (Microcentro)",hours:"Abierto libremente las 24 horas todos los días",cost:"Acceso Libre y Gratuito",googleMapsUrl:"https://maps.google.com/?q=Plaza+Mariscal+Lopez+Luque",mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3850.3439607375817!2d-57.4959007566448!3d-25.267401506716517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945daf8849a449b1%3A0x3a2f2fdcb61496e!2sPlaza%20Mariscal%20L%C3%B3pez!5e0!3m2!1ses!2spy!4v1652837100000!5m2!1ses!2spy",description:"Una de las plazas gemelas centrales de Luque, ubicada frente al histórico Santuario Virgen del Rosario. Se destaca por sus imponentes árboles centenarios, senderos adoquinados y bancos para el descanso tradicional. Es el punto de encuentro ciudadano predilecto para compartir el tereré, ferias artesanales y festivales cívicos.",facilities:["Arboleda frondosa con sombra permanente de lapachos y palmeras","Camineros peatonales adoquinados con bancos y descanso urbano","Zona de juegos infantiles y esparcimiento familiar seguro","Punto neurálgico para ferias del libro, artesanías y orfebrería luqueña","Iluminación colonial nocturna y cercanía a casonas patrimoniales"]},{id:"plaza-gral-aquino",name:"Plaza General Elizardo Aquino",type:"Plaza Mayor y Monumento Cívico",category:"Plazas y Paseos",image:"/Plaza Gral Elizardo Aquino.jpg",fallbackImage:"/lugar-mausoleo.jpg",extension:"Plaza mayor y núcleo de la vida comunitaria luqueña",location:"Conectada con la Peatonal Histórica y calle Rosario (Centro de Luque)",hours:"Espacio público abierto permanentemente las 24 horas",cost:"Acceso Libre y Gratuito",googleMapsUrl:"https://maps.google.com/?q=Plaza+General+Aquino+Luque",mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3850.3439607375817!2d-57.4959007566448!3d-25.267401506716517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945daf8849a449b1%3A0x3a2f2fdcb61496e!2sMauseleo%20del%20Gral.%20Jos%C3%A9%20Elizardo%20Aquino!5e0!3m2!1ses!2spy!4v1652833335189!5m2!1ses!2spy",description:"La plaza cívica más importante de la ciudad de Luque. Alberga en su parte central el solemne Mausoleo del Gral. José Elizardo Aquino, prócer militar luqueño. Rodeada de flores, pérgolas y frondosos árboles, es el escenario de los grandes actos patrióticos, ferias comunitarias y actividades culturales al aire libre.",facilities:["Mausoleo cívico histórico en homenaje al Gral. Elizardo Aquino","Pérgolas con jardines florales y bancos de plaza tradicionales","Pista central y explanada para conmemoraciones patrióticas y orquestas","Conexión directa con la peatonal histórica y centros comerciales","Cámaras de monitoreo y seguridad ciudadana permanente"]},{id:"skatepark-luque",name:"Skatepark Municipal de Luque",type:"Parque Deportivo de Deportes Urbanos",category:"Complejos Deportivos",image:"/skatepark luque.jpg",fallbackImage:"/ciclovia de luque.jpg",extension:"Circuito de hormigón pulido de más de 1.200 m²",location:"Predio de la Ciclovía Municipal (Barrio Bella Vista, Luque)",hours:"Lunes a Domingo de 07:00 a 22:30 hs (Con iluminación nocturna LED)",cost:"Acceso Libre y Gratuito",googleMapsUrl:"https://maps.google.com/?q=Skatepark+de+Luque",mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1752.7501649877352!2d-57.49154170135292!3d-25.26320961513301!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da561f09ca0a9%3A0x2c70a08d51bdcce4!2sAntigua%20Estaci%C3%B3n%20del%20Tren!5e0!3m2!1ses!2spy!4v1652831846534!5m2!1ses!2spy",description:"Complejo de deportes sobre ruedas especialmente diseñado para skaters, patinadores inline y ciclistas BMX freestyle. Cuenta con rampas curvas (quarters), bowl profesional, barandas metálicas de deslizamiento, planos inclinados y cajones en hormigón de alta durabilidad.",facilities:["Pista reglamentaria con bowls, quarters, rails y pirámides","Superficie de hormigón pulido de alta velocidad y adherencia","Iluminación nocturna LED de alta potencia para prácticas seguras","Gradas perimetrales para espectadores y deportistas en descanso","Integración directa al circuito aeróbico de la Ciclovía Municipal"]},{id:"paseo-humaita",name:"Paseo Humaitá de Luque",type:"Paseo Peatonal, Cultural y Gastronómico",category:"Circuitos Urbanos",image:"/Paseo Humaita.jpg",fallbackImage:"/historia-vivienda.jpg",extension:"Boulevard peatonal en el microcentro luqueño",location:"Calle Humaitá e/ Corrales y Rosario (Centro de Luque)",hours:"Abierto las 24 hs (Mayor esplendor gastronómico y cultural en tardes y noches)",cost:"Acceso Peatonal Libre y Gratuito",googleMapsUrl:"https://maps.google.com/?q=Paseo+Humaita+Luque",mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3850.3439607375817!2d-57.4959007566448!3d-25.267401506716517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945daf8849a449b1%3A0x3a2f2fdcb61496e!2sPlaza%20Mariscal%20L%C3%B3pez!5e0!3m2!1ses!2spy!4v1652837100000!5m2!1ses!2spy",description:"Encantador corredor peatonal que combina la tradición histórica con el arte urbano contemporáneo. Se distingue por su famoso cielo de paraguas multicolores, guirnaldas de luces suspendidas, murales temáticos y terrazas de cafeterías, heladerías y bares tradicionales.",facilities:["Paseo peatonal adoquinado seguro y libre de circulación vehicular","Techo flotante de paraguas de colores y luces decorativas fotogénicas","Polo gastronómico con terrazas al aire libre, heladerías y cafés","Murales de arte urbano en homenaje a la identidad y cultura luqueña","Espacio ideal para fotografía urbana, paseos en pareja y tertulias familiares"]},{id:"estacion-los-jardines",name:"La Estación Los Jardines",type:"Paseo Comercial, Gastronómico y Familiar",category:"Circuitos Urbanos",image:"/La estacion los Jardines.jpg",fallbackImage:"/lugar-estacion.jpg",extension:"Parque comercial y gastronómico al aire libre",location:"Avda. General Aquino c/ José Concepción Ortiz (Luque)",hours:"Lunes a Domingos de 07:00 a 23:30 hs",cost:"Acceso Libre a paseos y estacionamiento para clientes",googleMapsUrl:"https://maps.google.com/?q=La+Estacion+Los+Jardines+Luque",mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.7500000000000!2d-57.49980000000000!3d-25.27150000000000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945daf0000000000%3A0x0000000000000000!2sLos%20Jardines%20Luque!5e0!3m2!1ses!2spy!4v1652837300000!5m2!1ses!2spy",description:"Moderno centro de esparcimiento familiar que evoca la entrañable arquitectura de las estaciones de ferrocarril paraguayas. Cuenta con un agradable bulevar ajardinado, áreas de juegos infantiles seguras, patios gastronómicos con reconocidas franquicias y locales comerciales.",facilities:["Diseño arquitectónico temático inspirado en la historia ferroviaria de Luque","Plaza de comidas y restaurantes gourmet con mesas al aire libre","Juegos infantiles mecánicos e inflables supervisados para niños","Amplio estacionamiento vigilado y servicios bancarios / supermercado","Punto de encuentro seguro y moderno para eventos y meriendas de fin de semana"]}],C=["Todos","Parques y Naturaleza","Plazas y Paseos","Complejos Deportivos","Circuitos Urbanos"],y=d.useMemo(()=>b.filter(a=>{const l=n==="Todos"||a.category===n,i=p.toLowerCase().trim();if(!i)return l;const r=(a.name+" "+a.type+" "+a.description+" "+a.facilities.join(" ")+" "+a.location).toLowerCase();return l&&r.includes(i)}),[b,n,p]),A=a=>{o(l=>l===a?null:a)};return e.jsxs("div",{className:"subpage-view",children:[e.jsx(H,{eyebrow:"DEPORTE, SALUD Y ESPARCIMIENTO",title:"Recreación y Espacios Públicos",subtitle:"Descubrí los grandes pulmones verdes, plazas cívicas, la ciclovía municipal, el Skatepark, el Paseo Humaitá, La Estación Los Jardines y los complejos deportivos de Luque.",category:"Ciudad",badge:"Bienestar Urbano y Deportivo",onBackToHome:t}),e.jsx("section",{className:"section-pad",children:e.jsxs("div",{className:"container",children:[e.jsxs("div",{className:"recreation-quick-grid",children:[e.jsxs("div",{className:"recreation-quick-box",children:[e.jsx(Me,{size:24}),e.jsxs("div",{children:[e.jsx("b",{children:"+150 Hectáreas Verdes"}),e.jsx("span",{children:"Parque Ñu Guasu"})]})]}),e.jsxs("div",{className:"recreation-quick-box",children:[e.jsx(Te,{size:24}),e.jsxs("div",{children:[e.jsx("b",{children:"12 km de Ciclovías"}),e.jsx("span",{children:"Circuitos exclusivos y seguros"})]})]}),e.jsxs("div",{className:"recreation-quick-box",children:[e.jsx(Fe,{size:24}),e.jsxs("div",{children:[e.jsx("b",{children:"Capital del Deporte"}),e.jsx("span",{children:"CONMEBOL, COP y Feliciano Cáceres"})]})]})]}),e.jsxs("div",{className:"quick-jump-places-grid",style:{marginBottom:"2rem"},children:[e.jsxs("a",{href:"#nu-guasu",className:"quick-jump-place-pill",children:[e.jsx(Me,{size:15}),e.jsx("span",{children:"Parque Ñu Guasu"})]}),e.jsxs("a",{href:"#ciclovia-luque",className:"quick-jump-place-pill",children:[e.jsx(Te,{size:15}),e.jsx("span",{children:"Ciclovía Municipal"})]}),e.jsxs("a",{href:"#plaza-mariscal-lopez",className:"quick-jump-place-pill",children:[e.jsx(Me,{size:15}),e.jsx("span",{children:"Plaza Mariscal López"})]}),e.jsxs("a",{href:"#plaza-gral-aquino",className:"quick-jump-place-pill",children:[e.jsx(Ie,{size:15}),e.jsx("span",{children:"Plaza Gral. Aquino"})]}),e.jsxs("a",{href:"#skatepark-luque",className:"quick-jump-place-pill",children:[e.jsx(Te,{size:15}),e.jsx("span",{children:"Skatepark Luque"})]}),e.jsxs("a",{href:"#paseo-humaita",className:"quick-jump-place-pill",children:[e.jsx(ee,{size:15}),e.jsx("span",{children:"Paseo Humaitá"})]}),e.jsxs("a",{href:"#estacion-los-jardines",className:"quick-jump-place-pill",children:[e.jsx(La,{size:15}),e.jsx("span",{children:"La Estación Los Jardines"})]}),e.jsxs("a",{href:"#feliciano-caceres",className:"quick-jump-place-pill",children:[e.jsx(Fe,{size:15}),e.jsx("span",{children:"Estadio Feliciano Cáceres"})]}),e.jsxs("a",{href:"#conmebol-museo",className:"quick-jump-place-pill",children:[e.jsx(ee,{size:15}),e.jsx("span",{children:"CONMEBOL y Museo"})]}),e.jsxs("a",{href:"#parque-olimpico",className:"quick-jump-place-pill",children:[e.jsx(xe,{size:15}),e.jsx("span",{children:"Parque Olímpico (COP)"})]})]}),e.jsx("div",{className:"barrios-search-filter-wrap",style:{marginBottom:"2rem"},children:e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"1rem",width:"100%"},children:[e.jsxs("div",{className:"search-field",style:{flex:"1 1 300px",maxWidth:"450px"},children:[e.jsx(U,{size:18,className:"search-field-icon"}),e.jsx("input",{type:"text",value:p,onChange:a=>h(a.target.value),placeholder:"Buscar parque, canchas, ciclovía o actividad...","aria-label":"Buscar espacio recreativo de Luque"}),p&&e.jsx("button",{className:"clear-search-btn",onClick:()=>h(""),"aria-label":"Limpiar búsqueda",children:"×"})]}),e.jsx("div",{className:"category-filters",role:"tablist",children:C.map(a=>{const l=a==="Todos"?b.length:b.filter(r=>r.category===a).length,i=n===a;return e.jsxs("button",{className:`cat-pill ${i?"active":""}`,onClick:()=>u(a),role:"tab","aria-selected":i,children:[e.jsx("span",{children:a}),e.jsx("span",{className:"cat-count",children:l})]},a)})})]})}),e.jsx("div",{className:"recreation-cards-grid",children:y.map(a=>{const l=g===a.id;return e.jsxs("article",{className:"recreation-card",id:a.id,children:[e.jsxs("div",{className:"recreation-image-wrap",children:[e.jsx("img",{src:a.image,alt:a.name,loading:"lazy",width:"600",height:"380",onError:i=>{a.fallbackImage&&i.target.src!==a.fallbackImage&&(i.target.src=a.fallbackImage)}}),e.jsx("span",{className:"recreation-badge-pill",children:a.type}),e.jsx("span",{className:"recreation-cost-tag",children:a.cost})]}),e.jsxs("div",{className:"recreation-card-body",children:[e.jsx("h3",{children:a.name}),e.jsxs("div",{className:"place-meta-item",children:[e.jsx(F,{size:15}),e.jsx("span",{children:a.location})]}),e.jsxs("div",{className:"place-meta-item",children:[e.jsx(Q,{size:15}),e.jsx("span",{children:a.hours})]}),e.jsx("p",{className:"recreation-desc",children:a.description}),e.jsxs("div",{className:"recreation-facilities-box",children:[e.jsx("strong",{children:"Comodidades e Instalaciones:"}),e.jsx("ul",{children:a.facilities.map((i,r)=>e.jsxs("li",{children:[e.jsx(ta,{size:14,className:"hl-check"}),e.jsx("span",{children:i})]},r))})]}),e.jsxs("div",{className:"place-actions-row",children:[e.jsxs("a",{href:a.googleMapsUrl,target:"_blank",rel:"noopener noreferrer",className:"btn-map-action",title:`Abrir ${a.name} en Google Maps`,children:[e.jsx(Ve,{size:15}),e.jsx("span",{children:"CÓMO LLEGAR"}),e.jsx(W,{size:13,style:{marginLeft:"2px",opacity:.8}})]}),e.jsxs("button",{type:"button",className:`btn-map-toggle ${l?"active":""}`,onClick:()=>A(a.id),"aria-expanded":l,children:[e.jsx(he,{size:15}),e.jsx("span",{children:l?"Ocultar Mapa":"Ver Mapa en Pantalla"}),l?e.jsx(Pe,{size:14}):e.jsx(K,{size:14})]})]}),l&&e.jsxs("div",{className:"place-map-wrapper",children:[e.jsx("iframe",{src:a.mapEmbedUrl,className:"place-map-iframe",title:`Ubicación de ${a.name}`,allowFullScreen:"",loading:"lazy",referrerPolicy:"no-referrer-when-downgrade"}),e.jsxs("div",{style:{padding:"0.6rem 0.9rem",background:"#ffffff",display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"0.78rem",color:"#666"},children:[e.jsx("span",{children:"Ubicación verificada en Google Maps · Luque"}),e.jsx("a",{href:a.googleMapsUrl,target:"_blank",rel:"noopener noreferrer",style:{color:"var(--primary-blue)",fontWeight:600,textDecoration:"underline"},children:"Abrir en pantalla completa ↗"})]})]})]})]},a.id)})}),e.jsxs("div",{className:"green-care-banner",children:[e.jsx("div",{className:"green-care-icon",children:e.jsx(xe,{size:28})}),e.jsxs("div",{children:[e.jsx("h3",{children:"Cuidemos Juntos Nuestros Espacios Públicos"}),e.jsx("p",{children:"Depositá los residuos en los basureros diferenciados, paseá a tus mascotas con correa y bolsitas para desechos, y respetá las velocidades máximas de 20 km/h en las sendas de ciclovía compartida. Mantener los parques verdes y seguros es un orgullo y compromiso de todos los luqueños."})]})]})]})})]})}function Ii({onBackToHome:t}){const[n,u]=d.useState("Todos"),[p,h]=d.useState(""),[g,o]=d.useState(null),b=[{id:"kure-luque-ara",title:"Kure Luque Ára (El Gran Día del Cerdo Luqueño)",category:"Gastronomía y Tradición",period:"Mes de Julio (Anual)",location:"Ciclovía Municipal de Luque (Barrio Bella Vista)",time:"Desde las 08:00 hasta las 22:00 hs",image:"/Kure Luque Ára (El Gran Día del Cerdo Luqueño).jpeg",fallbackImage:"/ciclovia de luque.jpg",featured:!0,googleMapsUrl:"https://maps.google.com/?q=Ciclovia+Municipal+de+Luque",mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1752.7501649877352!2d-57.49154170135292!3d-25.26320961513301!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da561f09ca0a9%3A0x2c70a08d51bdcce4!2sAntigua%20Estaci%C3%B3n%20del%20Tren!5e0!3m2!1ses!2spy!4v1652831846534!5m2!1ses!2spy",summary:"La mayor fiesta popular y gastronómica de Luque y del departamento Central. Rinde homenaje al emblemático cerdo luqueño con la preparación de más de 12.000 kilos de carne porcina en todas sus variedades culinarias, atrayendo a más de 50.000 comensales.",details:["Asado de cerdo a la estaca, lechón al tatakua tradicional y costillares marinados","Enrollados caseros, morcillas, butifarras luqueñas y chicharõ trenzado",'Concurso oficial y premiación del "Kure más pesado" y del "Kure más simpático"',"Escenario central con grupos folclóricos, elencos de danza paraguaya y orquestas de cumbia","Gran feria de orfebrería en filigrana de oro y plata y artesanías en cuero"]},{id:"patronales-rosario",title:"Fiestas Patronales de Nuestra Señora del Rosario",category:"Festividades Religiosas",period:"7 de Octubre (Novenario desde el 28 de Septiembre)",location:"Santuario del Rosario y Calles Céntricas de Luque",time:"Misas desde las 06:00 hs / Serenata central a las 20:00 hs",image:"/Fiestas Patronales de Nuestra Señora del Rosario.jpg",fallbackImage:"/lugar-santuario.jpg",featured:!0,googleMapsUrl:"https://goo.gl/maps/xD41z2PeWaN2eb8N6",mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14432.427298528251!2d-57.50890016555788!3d-25.266991672247233!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945daf897855715d%3A0x645129eb85827454!2sSantuario%20Virgen%20del%20Rosario%2C%20Luque!5e0!3m2!1ses!2spy!4v1652834176976!5m2!1ses!2spy",summary:"La máxima expresión de fe comunitaria luqueña. Congrega a decenas de miles de peregrinos de todo el Paraguay con misas multitudinarias, procesiones terrestres, la emocionante bendición aérea con lanzamiento de pétalos de rosa y la tradicional procesión de jinetes.",details:["Solemne procesión de la imagen sagrada patronal por el casco histórico","Tradicional procesión aérea en helicóptero y bendición mariana sobre toda la ciudad","Gran serenata popular a la Virgen con conjuntos de arpas y la Banda Municipal de Luque","Show de fuegos artificiales de bajo impacto sonoro y cantina parroquial tradicional","Desfile de agrupaciones ecuestres y jinetes luqueños vestidos de azul y oro"]},{id:"expo-luque",title:"Expo Luque: Feria de Artesanía, Industria y Comercio",category:"Exposiciones y Ferias",period:"Meses de Septiembre / Octubre (10 Días de Muestra)",location:"Plaza Central Mariscal López",time:"Lunes a Domingos de 09:00 a 22:30 hs",image:"/Expo Luque Feria de Artesanía, Industria y Comercio.jpg",fallbackImage:"/Plaza-Estacion.jpg",featured:!1,googleMapsUrl:"https://maps.google.com/?q=Plaza+Mariscal+Lopez+Luque",mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.8800000000000!2d-57.49600000000000!3d-25.26750000000000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945daf8849a449b1%3A0x3a2f2fdcb61496e!2sPlaza%20Mariscal%20L%C3%B3pez!5e0!3m2!1ses!2spy!4v1652833335189!5m2!1ses!2spy",summary:"La vitrina emblemática del talento, la manufactura y la innovación luqueña. Más de 120 stands exhiben la más fina orfebrería en filigrana, arpas paraguayas de luthiers certificados, calzados de cuero genuino, gastronomía y tecnología nacional.",details:["Exposición y venta directa de filigrana con certificado de pureza garantizado","Demostraciones en vivo de luthiers calibrando y tallando arpas de maderas nobles","Pabellón industrial con empresas metalúrgicas, calzados y servicios del distrito","Patio gastronómico con comidas típicas y cervecerías artesanales de la región","Noches temáticas de conciertos de jazz, música folclórica y orquestas infantojuveniles"]},{id:"festival-arpa-filigrana",title:"Festival Internacional del Arpa y de la Filigrana",category:"Música y Arte",period:"Mes de Noviembre (Edición Anual)",location:"Centro Cultural y Teatro Municipal Balderrama",time:"Viernes y Sábados a partir de las 19:30 hs",image:"/Festival Internacional del Arpa y de la Filigrana.jpeg",fallbackImage:"/arpa-luque.jpg",featured:!1,googleMapsUrl:"https://maps.google.com/?q=Teatro+Municipal+Balderrama+Luque",mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.8500000000000!2d-57.49400000000000!3d-25.26600000000000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945daf8849a449b1%3A0x3a2f2fdcb61496e!2sCentro%20Cultural%20Balderrama!5e0!3m2!1ses!2spy!4v1652833335189!5m2!1ses!2spy",summary:"Homenaje internacional al instrumento rey de nuestra identidad musical y a los artesanos del hilo de plata y oro. Destacados arpistas nacionales y delegaciones extranjeras interpretan polcas, guaranias y melodías clásicas universales.",details:["Ensamble monumental de más de 50 arpas paraguayas en escena simultánea","Tributo a los compositores históricos y creadores luqueños de la guarania","Muestra viva del proceso de urdido y soldado de filigrana sobre el escenario",'Entrega del galardón de honor al mérito artístico "Filigrana de Oro"',"Talleres abiertos de luthería y técnica de ejecución para jóvenes talentos"]},{id:"san-juan-luqueno",title:"Tradicional San Juan Ára Luqueño",category:"Costumbres y Tradición",period:"23 y 24 de Junio (Víspera y Festividad)",location:"Centro Cívico Municipal y Plazas Barriales",time:"Desde las 17:00 hs hasta la medianoche",image:"/Tradicional San Juan Ára Luqueño.jpg",fallbackImage:"/historia-plaza.jpg",featured:!1,googleMapsUrl:"https://maps.google.com/?q=Municipalidad+de+Luque",mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.7500000000000!2d-57.49000000000000!3d-25.26500000000000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945da561f09ca0a9%3A0x2c70a08d51bdcce4!2sMunicipalidad%20de%20Luque!5e0!3m2!1ses!2spy!4v1652831846534!5m2!1ses!2spy",summary:"Una de las fiestas populares más coloridas y concurridas del país. Reúne las delicias gastronómicas tradicionales de San Juan elaboradas por comisiones de vecinos, junto con los juegos autóctonos y representaciones folclóricas llenas de humor.",details:["Sabores autóctonos: pajagua maskada, mbeju mestizo al tatakua, pastel mandi'o y chipa so'o","Juegos de tradición: Judas Kái, Toro Candil, Yvyra Syĩ (palo enjabonado) y Paila Jeheréi","Juego de las brasas (Tata Ári Jehasa) bajo supervisión y tradición ritual","Divertido casamiento koygua con elenco teatral municipal y música folclórica en vivo","Fondos recaudados destinados a obras sociales y mejoras barriales"]},{id:"desfile-patrio",title:"Desfile Cívico-Estudiantil de la Independencia",category:"Cívico y Conmemorativo",period:"14 y 15 de Mayo (Fiestas Patrias)",location:"Avda. General Aquino (Microcentro de Luque)",time:"A partir de las 07:30 hs",image:"/Desfile Cívico-Estudiantil de la Independencia.avif",fallbackImage:"/Aniversario-bailarinas-luquenas.jpg",featured:!1,googleMapsUrl:"https://maps.google.com/?q=Avenida+General+Aquino+Luque",mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3850.3439607375817!2d-57.4959007566448!3d-25.267401506716517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945daf8849a449b1%3A0x3a2f2fdcb61496e!2sMauseleo%20del%20Gral.%20Jos%C3%A9%20Elizardo%20Aquino!5e0!3m2!1ses!2spy!4v1652833335189!5m2!1ses!2spy",summary:"El desfile cívico y estudiantil más multitudinario del departamento Central. Decenas de colegios públicos y privados, cuerpos de bomberos voluntarios, reservistas y agrupaciones civiles marchan con orgullo rindiendo tributo a la gesta libertaria de 1811.",details:["Participación de más de 70 instituciones educativas de Luque y sus 28 barrios","Bandas de gala, liras, tambores y batallones de abanderados escolares","Homenaje solemne con ofrenda floral en el Mausoleo del Gral. Elizardo Aquino","Desfile de honor del Cuerpo de Bomberos Voluntarios y la Policía Municipal","Acompañamiento masivo de familias luqueñas a lo largo de toda la avenida"]},{id:"aniversario-ciudad",title:"Aniversario de Elevación a Ciudad y Gala Folclórica",category:"Cívico y Conmemorativo",period:"27 de Diciembre (Semana Ciudadana)",location:"Peatonal Histórica y Centro Cívico Municipal",time:"A partir de las 19:00 hs",image:"/Aniversario-bailarinas-luquenas.jpg",fallbackImage:"/farias.jpg",featured:!1,googleMapsUrl:"https://maps.google.com/?q=Peatonal+Historica+Luque",mapEmbedUrl:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3850.3439607375817!2d-57.4959007566448!3d-25.267401506716517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x945daf8849a449b1%3A0x3a2f2fdcb61496e!2sMauseleo%20del%20Gral.%20Jos%C3%A9%20Elizardo%20Aquino!5e0!3m2!1ses!2spy!4v1652833335189!5m2!1ses!2spy",summary:"Conmemoración solemne del decreto de 1935 que elevó oficialmente a Luque al rango de Ciudad. Una semana de actividades culturales que culmina con una gran gala de ballet folclórico, distinciones cívicas y serenata popular bajo las estrellas.",details:["Presentación estelar de la Escuela Municipal de Danza y Ballet Folclórico","Concierto especial de la Orquesta de Cámara y Banda de Músicos de Luque",'Entrega de la medalla "Ciudadano Ilustre" a personalidades destacadas',"Paseo peatonal adornado con iluminación festiva y ferias gastronómicas","Cierre con fuegos de artificio y serenata comunitaria a la ciudad"]}],C=["Todos","Gastronomía y Tradición","Festividades Religiosas","Exposiciones y Ferias","Música y Arte","Cívico y Conmemorativo"],y=d.useMemo(()=>b.filter(a=>{const l=n==="Todos"||a.category===n,i=p.toLowerCase().trim();if(!i)return l;const r=(a.title+" "+a.category+" "+a.period+" "+a.summary+" "+a.location+" "+a.details.join(" ")).toLowerCase();return l&&r.includes(i)}),[b,n,p]),A=a=>{o(l=>l===a?null:a)};return e.jsxs("div",{className:"subpage-view",children:[e.jsx(H,{eyebrow:"CALENDARIO CULTURAL, ARTÍSTICO Y POPULAR",title:"Eventos y Festividades",subtitle:"Viví las celebraciones más emblemáticas de la República de Luque: el Kure Luque Ára, la fiesta patronal de la Virgen del Rosario, la Expo Luque, el Festival del Arpa y las galas cívicas tradicionales.",category:"Ciudad",badge:"Cultura Viva y Tradición",onBackToHome:t}),e.jsx("section",{className:"section-pad",children:e.jsxs("div",{className:"container",children:[e.jsxs("div",{className:"kure-featured-banner",children:[e.jsxs("div",{className:"kure-featured-badge",children:[e.jsx(ee,{size:16}),e.jsx("span",{children:"EL EVENTO MÁS ESPERADO DEL AÑO EN LUQUE"})]}),e.jsx("h2",{children:"Kure Luque Ára: El Gran Día del Cerdo Luqueño"}),e.jsx("p",{children:"Una celebración multitudinaria que reúne a más de 50.000 visitantes de todo el país en la Ciclovía Municipal de Luque. Disfrutá del sabor de nuestra gastronomía, las danzas folclóricas, los concursos tradicionales y la inconfundible calidez del pueblo auriazul."}),e.jsxs("div",{className:"kure-metrics-row",children:[e.jsxs("div",{className:"kure-metric",children:[e.jsx("b",{children:"+12.000 kg"}),e.jsx("span",{children:"De carne porcina asada"})]}),e.jsxs("div",{className:"kure-metric",children:[e.jsx("b",{children:"+50.000"}),e.jsx("span",{children:"Comensales y visitantes"})]}),e.jsxs("div",{className:"kure-metric",children:[e.jsx("b",{children:"100%"}),e.jsx("span",{children:"Música, danza y tradición"})]})]})]}),e.jsxs("div",{className:"quick-jump-places-grid",style:{marginBottom:"2rem"},children:[e.jsxs("a",{href:"#kure-luque-ara",className:"quick-jump-place-pill",children:[e.jsx(ee,{size:15}),e.jsx("span",{children:"Kure Luque Ára"})]}),e.jsxs("a",{href:"#patronales-rosario",className:"quick-jump-place-pill",children:[e.jsx(fe,{size:15}),e.jsx("span",{children:"Virgen del Rosario"})]}),e.jsxs("a",{href:"#expo-luque",className:"quick-jump-place-pill",children:[e.jsx(la,{size:15}),e.jsx("span",{children:"Expo Luque"})]}),e.jsxs("a",{href:"#festival-arpa-filigrana",className:"quick-jump-place-pill",children:[e.jsx(je,{size:15}),e.jsx("span",{children:"Festival del Arpa"})]}),e.jsxs("a",{href:"#san-juan-luqueno",className:"quick-jump-place-pill",children:[e.jsx(oa,{size:15}),e.jsx("span",{children:"San Juan Ára"})]}),e.jsxs("a",{href:"#desfile-patrio",className:"quick-jump-place-pill",children:[e.jsx(le,{size:15}),e.jsx("span",{children:"Desfile de Independencia"})]}),e.jsxs("a",{href:"#aniversario-ciudad",className:"quick-jump-place-pill",children:[e.jsx(de,{size:15}),e.jsx("span",{children:"Aniversario de Ciudad"})]})]}),e.jsx("div",{className:"barrios-search-filter-wrap",style:{marginBottom:"2rem"},children:e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"1rem",width:"100%"},children:[e.jsxs("div",{className:"search-field",style:{flex:"1 1 300px",maxWidth:"450px"},children:[e.jsx(U,{size:18,className:"search-field-icon"}),e.jsx("input",{type:"text",value:p,onChange:a=>h(a.target.value),placeholder:"Buscar festival, fecha o plato típico...","aria-label":"Buscar evento o festividad en Luque"}),p&&e.jsx("button",{className:"clear-search-btn",onClick:()=>h(""),"aria-label":"Limpiar búsqueda",children:"×"})]}),e.jsx("div",{className:"category-filters",role:"tablist",children:C.map(a=>{const l=a==="Todos"?b.length:b.filter(r=>r.category===a).length,i=n===a;return e.jsxs("button",{className:`cat-pill ${i?"active":""}`,onClick:()=>u(a),role:"tab","aria-selected":i,children:[e.jsx("span",{children:a}),e.jsx("span",{className:"cat-count",children:l})]},a)})})]})}),e.jsx("div",{className:"events-cards-grid",children:y.map(a=>{const l=g===a.id;return e.jsxs("article",{className:"event-detail-card",id:a.id,children:[e.jsxs("div",{className:"event-image-wrap",children:[e.jsx("img",{src:a.image,alt:a.title,loading:"lazy",width:"600",height:"380",onError:i=>{a.fallbackImage&&i.target.src!==a.fallbackImage&&(i.target.src=a.fallbackImage)}}),e.jsx("span",{className:"event-category-badge",children:a.category}),e.jsxs("div",{className:"event-date-overlay",children:[e.jsx(de,{size:15}),e.jsx("span",{children:a.period})]})]}),e.jsxs("div",{className:"event-card-body",children:[e.jsx("h3",{children:a.title}),e.jsxs("div",{className:"place-meta-item",children:[e.jsx(F,{size:15}),e.jsx("span",{children:a.location})]}),e.jsxs("div",{className:"place-meta-item",children:[e.jsx(Q,{size:15}),e.jsx("span",{children:a.time})]}),e.jsx("p",{className:"event-summary",children:a.summary}),e.jsxs("div",{className:"event-highlights-list",children:[e.jsx("strong",{children:"Atracciones y Programa Destacado:"}),e.jsx("ul",{children:a.details.map((i,r)=>e.jsxs("li",{children:[e.jsx(ta,{size:14,className:"hl-check"}),e.jsx("span",{children:i})]},r))})]}),e.jsxs("div",{className:"place-actions-row",children:[e.jsxs("a",{href:a.googleMapsUrl,target:"_blank",rel:"noopener noreferrer",className:"btn-map-action",title:`Cómo llegar al lugar de ${a.title}`,children:[e.jsx(Ve,{size:15}),e.jsx("span",{children:"CÓMO LLEGAR"}),e.jsx(W,{size:13,style:{marginLeft:"2px",opacity:.8}})]}),e.jsxs("button",{type:"button",className:`btn-map-toggle ${l?"active":""}`,onClick:()=>A(a.id),"aria-expanded":l,children:[e.jsx(he,{size:15}),e.jsx("span",{children:l?"Ocultar Mapa":"Ver Ubicación en Mapa"}),l?e.jsx(Pe,{size:14}):e.jsx(K,{size:14})]})]}),l&&e.jsxs("div",{className:"place-map-wrapper",children:[e.jsx("iframe",{src:a.mapEmbedUrl,className:"place-map-iframe",title:`Ubicación de ${a.title}`,allowFullScreen:"",loading:"lazy",referrerPolicy:"no-referrer-when-downgrade"}),e.jsxs("div",{style:{padding:"0.6rem 0.9rem",background:"#ffffff",display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"0.78rem",color:"#666"},children:[e.jsx("span",{children:"Ubicación verificada del evento · Luque"}),e.jsx("a",{href:a.googleMapsUrl,target:"_blank",rel:"noopener noreferrer",style:{color:"var(--primary-blue)",fontWeight:600,textDecoration:"underline"},children:"Abrir en Google Maps ↗"})]})]})]})]},a.id)})}),e.jsxs("div",{className:"artists-call-card",children:[e.jsx("div",{className:"artists-call-icon",children:e.jsx(je,{size:32})}),e.jsxs("div",{children:[e.jsx("h3",{children:"¿Sos artista, luthier, orfebre o feriante gastronómico de Luque?"}),e.jsx("p",{children:"Inscribite en el registro municipal de artesanos y gestores culturales para participar de los festivales, escenarios oficiales y ferias comunitarias organizadas por la Dirección de Cultura y Eventos de la Municipalidad de Luque."}),e.jsx("div",{className:"artists-call-action",children:e.jsx("a",{href:"#contacto",onClick:t,className:"btn btn-navy",children:e.jsx("span",{children:"Contactar con Dirección de Cultura"})})})]})]})]})})]})}function Li({onBackToHome:t}){const[n,u]=d.useState("Todos"),p=[{id:"mercado-1",name:"Mercado Municipal N° 1 (Mercado Central)",category:"Mercados Municipales",tag:"Abastecimiento y Comedor Popular",image:"/santuario-luque-opt.jpg",location:"Calles Cerro Corá esq. Moisés Bertoni (Casco Urbano)",schedule:"Lunes a Domingos de 04:00 a 16:00 hs",description:"El corazón comercial tradicional y gastronómico de la ciudad. Punto neurálgico de compras donde productores y puesteros ofrecen carnes seleccionadas, verduras y frutas frescas recién traídas del campo, especias y hierbas medicinales paraguayas (pohã ñana).",sections:["Comedor Popular: Vori vori casero, sopa paraguaya, bife a caballo, marinera caliente y caldo de pescado","Paseo de Yuyeras: Más de 50 variedades de hierbas medicinales y refrescantes para el tereré matutino","Sector Frutihortícola: Hortalizas frescas de productores locales de Itapuamí, Tarumandy y Maramburé","Sector Carnicería y Pescadería: Cortes inspeccionados diariamente por el departamento de Salubridad"]},{id:"mercado-2",name:"Mercado Municipal N° 2",category:"Mercados Municipales",tag:"Comercio Minorista Barrial",image:"/conmebol-luque.jpg",location:"Acceso Este de Luque (Avda. Humaitá y Capitán Bado)",schedule:"Lunes a Sábados de 05:00 a 15:00 hs",description:"Mercado minorista complementario que abastece a los barrios de la zona este y norte. Ofrece gran variedad de productos secos, almacén, confección textil, calzados artesanales y artículos del hogar.",sections:["Almacenes de granos, harinas de maíz de primera molienda y quesos paraguayos","Puestos de zapatería artesanal y composturas","Mercería y artículos tradicionales de campo"]},{id:"paseo-orfebres",name:"Paseo de los Orfebres y Joyeros de Filigrana",category:"Orfebrería y Artesanía",tag:"Patrimonio de Oro y Plata",image:"/arpa-luque.jpg",location:"Eje comercial calle Cerro Corá, Gral. Aquino y Peatonal Histórica",schedule:"Lunes a Sábados de 08:00 a 18:30 hs",description:"El epicentro de la orfebrería paraguaya. Más de 60 joyerías y talleres familiares donde se pueden adquirir directamente de las manos de los artesanos pendientes, collares, rosarios y prendedores modelados en finos hilos de oro de 18k y plata 925.",sections:["Joyas en filigrana tradicionales con motivos de la flor del mburucuyá y jazmines","Servicio de grabado personalizado y confección de alianzas nupciales a medida","Certificado de autenticidad y pureza del metal expedido por la Asociación de Joyeros de Luque"]},{id:"talleres-luthiers",name:"Talleres de Luthiers (Arpas y Guitarras de Concierto)",category:"Orfebrería y Artesanía",tag:"Instrumentos de Cuerda de Luque",image:"/arpa-luque.jpg",location:"Casco Céntrico y Barrio Maka'i",schedule:"Lunes a Viernes de 08:00 a 17:00 hs (Atención con visita guiada)",description:"Visitas a los legendarios talleres donde maestros artesanos seleccionan maderas nobles (cedro paraguayo, jacarandá y pino armónico) para construir y afinar las célebres arpas de 36 cuerdas y guitarras de concierto exportadas a Japón, Europa y las Américas.",sections:["Fabricación artesanal de arpas paraguayas de concierto","Guitarras acústicas, electroacústicas y requintos profesionales","Restauración y calibración de instrumentos de cuerda"]},{id:"feria-productores",name:"Feria Semanal de Productores Agropecuarios de Luque",category:"Ferias Agropecuarias",tag:"Del Productor a tu Mesa",image:"/santuario-luque.jpg",location:"Explanada Municipal (Avda. Guillermo Leoz)",schedule:"Jueves y Viernes de 06:00 a 13:00 hs",description:"Feria directa organizada por la Dirección de Desarrollo Económico Municipal donde comités de pequeños productores familiares de las compañías rurales comercializan alimentos frescos sin intermediarios y a precios justos.",sections:["Queso Paraguay fresco, manteca casera y huevos de granja","Miel pura de abeja de cañaverales luqueños y dulces artesanales","Verduras de hoja fresca, mandioca nueva y porotos","Puestos de chipa asador recién salida y cocido con carbón"]},{id:"feria-emprendedores",name:"Feria de Emprendedores y Artesanos en la Peatonal",category:"Ferias y Emprendimientos",tag:"Creaciones Locales y Diseño",image:"/farias.jpg",location:"Peatonal Histórica (Calle Mariscal López)",schedule:"Sábados, Domingos y Días Feriados de 16:00 a 22:00 hs",description:"Paseo cultural de fin de semana con stands de jóvenes emprendedores, artesanos de cuero repujado, talladores en madera, tejidos en ao po'i y plantas ornamentales para el hogar.",sections:["Artesanías en cuero, termos forrados y billeteras personalizadas","Viveros de orquídeas y suculentas cultivadas en Luque","Cafetería al aire libre y postres artesanales paraguayos"]}],h=["Todos","Mercados Municipales","Orfebrería y Artesanía","Ferias Agropecuarias","Ferias y Emprendimientos"],g=p.filter(o=>n==="Todos"?!0:o.category===n);return e.jsxs("div",{className:"subpage-view",children:[e.jsx(H,{eyebrow:"COMERCIO POPULAR, GASTRONOMÍA Y ARTESANÍA",title:"Mercados y Ferias de Luque",subtitle:"Conocé los sabores autóctonos del Mercado Municipal N° 1, el Paseo de los Joyeros de Filigrana, los talleres de luthiers y las ferias de productores agropecuarios.",category:"Ciudad",badge:"Producción Local",onBackToHome:t}),e.jsx("section",{className:"section-pad",children:e.jsxs("div",{className:"container",children:[e.jsxs("div",{className:"market-highlight-banner",children:[e.jsx("div",{className:"market-highlight-icon",children:e.jsx(Pa,{size:32})}),e.jsxs("div",{className:"market-highlight-text",children:[e.jsx("span",{className:"eyebrow-accent",children:"PRODUCCIÓN Y TRADICIÓN LUQUEÑA"}),e.jsx("h2",{children:"Sabores Tradicionales y Artesanías de Excelencia"}),e.jsx("p",{children:"Los mercados y ferias de Luque son el punto de encuentro vivo de nuestra gente. Desde el inconfundible aroma del vori vori y el caldo de pescado en el Mercado N° 1 hasta el brillo milimétrico de las joyas de filigrana forjadas por orfebres galardonados."})]})]}),e.jsxs("div",{className:"category-filters-container",children:[e.jsx("span",{className:"filter-label",children:"Filtrar por rubro:"}),e.jsx("div",{className:"category-filters",role:"tablist",children:h.map(o=>{const b=o==="Todos"?p.length:p.filter(y=>y.category===o).length,C=n===o;return e.jsxs("button",{className:`cat-pill ${C?"active":""}`,onClick:()=>u(o),role:"tab","aria-selected":C,children:[e.jsx("span",{children:o}),e.jsx("span",{className:"cat-count",children:b})]},o)})})]}),e.jsx("div",{className:"markets-cards-grid",children:g.map(o=>e.jsxs("article",{className:"market-detail-card",children:[e.jsx("div",{className:"market-card-header-row",children:e.jsxs("div",{className:"market-title-wrap",children:[e.jsx("span",{className:"market-badge-pill",children:o.tag}),e.jsx("h3",{children:o.name}),e.jsx("span",{className:"market-cat-name",children:o.category})]})}),e.jsxs("div",{className:"market-meta-box",children:[e.jsxs("div",{className:"place-meta-item",children:[e.jsx(F,{size:15}),e.jsx("span",{children:o.location})]}),e.jsxs("div",{className:"place-meta-item",children:[e.jsx(Q,{size:15}),e.jsx("span",{children:o.schedule})]})]}),e.jsx("p",{className:"market-desc",children:o.description}),e.jsxs("div",{className:"market-sections-box",children:[e.jsx("strong",{children:"Pabellones y Secciones Principales:"}),e.jsx("ul",{children:o.sections.map((b,C)=>e.jsxs("li",{children:[e.jsx(Z,{size:14,className:"hl-check"}),e.jsx("span",{children:b})]},C))})]})]},o.id))}),e.jsxs("div",{className:"hygiene-notice-card",children:[e.jsx("div",{className:"hygiene-notice-icon",children:e.jsx(Z,{size:28})}),e.jsxs("div",{children:[e.jsx("h3",{children:"Garantía de Salubridad e Inocuidad Alimentaria"}),e.jsx("p",{children:"La Dirección de Salubridad e Higiene de la Municipalidad de Luque realiza inspecciones diarias bromatológicas en los puestos del Mercado Municipal N° 1 y N° 2, verificando la cadena de frío, la potabilidad del agua y la manipulación segura de alimentos."})]})]})]})})]})}function we({defaultTab:t="intendente",onBackToHome:n}){const[u,p]=d.useState(t);d.useEffect(()=>{p(t)},[t]);const h=c=>{p(c),c==="intendente"&&(window.location.hash="#intendente"),c==="junta"&&(window.location.hash="#junta-municipal"),c==="directores"&&(window.location.hash="#directores")},[g,o]=d.useState("Todos"),[b,C]=d.useState(""),[y,A]=d.useState("Todos"),[a,l]=d.useState(""),i=[{id:"tania-bavera",name:"Dra. Tania Bavera",cargo:"Directora de Gabinete",area:"Gabinete y Finanzas",image:"/directores/tania-bavera.png",functions:"Coordinación ejecutiva del gabinete del Intendente Municipal, planificación estratégica y articulación de políticas públicas entre todas las dependencias."},{id:"nelly-gonzalez",name:"Abg. Nelly González",cargo:"Unidad de Transparencia y Anticorrupción",area:"Gabinete y Finanzas",image:"/directores/nelly-gonzalez.jpeg",functions:"Garantía del derecho ciudadano de acceso a la información pública (Ley 5282/14), rendición de cuentas, prevención de conflictos de interés e integridad."},{id:"manuel-gonzalez",name:"Abg. Manuel González",cargo:"Dirección de Secretaría General",area:"Gabinete y Finanzas",image:"/directores/manuel-gonzalez.jpg",functions:"Refrendo de resoluciones y decretos del ejecutivo comunal, gestión de expedientes administrativos y custodia del archivo general institucional."},{id:"german-espinola",name:"C.P. Germán Espínola",cargo:"Director de Auditoría Interna",area:"Gabinete y Finanzas",image:"/directores/german-espinola.jpg",functions:"Fiscalización y evaluación técnica de los procesos contables, administrativos y cumplimiento del Modelo Estándar de Control Interno (MECIP)."},{id:"raul-salinas",name:"Abg. Raúl Salinas",cargo:"Director de Asuntos Jurídicos",area:"Gabinete y Finanzas",image:"/directores/raul-salinas.jpg",functions:"Asesoramiento legal al Intendente, defensa patrimonial de los bienes de la comuna luqueña, dictámenes jurídicos y patrocinio en causas institucionales."},{id:"armando-maldonado",name:"Dr. Armando Maldonado",cargo:"Director Unidad Operativa de Contrataciones (UOC)",area:"Gabinete y Finanzas",image:"/directores/armando-maldonado.jpg",functions:"Licitaciones públicas, contrataciones directas y concursos de ofertas bajo normativas de la Dirección Nacional de Contrataciones Públicas (DNCP)."},{id:"joel-coronel",name:"Joel Francisco Coronel Martínez",cargo:"Director de Administración y Finanzas",area:"Gabinete y Finanzas",image:"/directores/joel-coronel.jpg",functions:"Gestión presupuestaria, tesorería comunal, recaudación tributaria, contabilidad fiscal y cumplimiento de pagos a proveedores y obras."},{id:"adrian-gonzalez",name:"Arq. Adrián González",cargo:"Director de Obras Públicas Municipales",area:"Obras y Urbanismo",image:"/directores/adrian-gonzalez.jpg",functions:"Ejecución del plan integral de pavimentación asfáltica, empedrados, puentes, canalizaciones pluviales y mejoras viales en los 28 barrios."},{id:"viviana-torres",name:"Arq. Viviana Torres",cargo:"Directora de Obras Particulares Municipales",area:"Obras y Urbanismo",image:"/directores/viviana-torres.jpg",functions:"Aprobación de planos arquitectónicos, fiscalización de construcciones civiles y loteamientos conforme al Plan de Ordenamiento Territorial."},{id:"francisco-ojeda",name:"Sr. Francisco Ojeda",cargo:"Director de Servicios Generales",area:"Obras y Urbanismo",image:"/directores/francisco-ojeda.jpg",functions:"Mantenimiento continuo de edificios comunales, logística pesada, soporte en operativos comunitarios y provisión de servicios auxiliares."},{id:"elena-nunez",name:"Lic. Elena Nuñez",cargo:"Directora de Gestión Ambiental",area:"Ambiente y Salud",image:"/directores/elena-nunez.jpg",functions:"Preservación de cauces hídricos, control de efluentes, arborización con especies nativas, fiscalización ambiental y educación ecológica barrial."},{id:"luis-ruiz",name:"Lic. Luis Ruiz",cargo:"Director de Higiene y Salubridad",area:"Ambiente y Salud",image:"/directores/luis-ruiz.jpg",functions:"Inspección bromatológica diaria de carnes y alimentos en mercados, control higiénico comercial y campañas permanentes de vacunación y zoonosis."},{id:"pedro-gonzalez",name:"Abg. Pedro González",cargo:"Director de Aseo Urbano",area:"Ambiente y Salud",image:"/directores/pedro-gonzalez.jpeg",functions:"Recolección sistemática de residuos sólidos domiciliarios, barrido continuo de calles y avenidas, y erradicación de vertederos clandestinos."},{id:"jose-franco",name:"Dr. José Franco",cargo:"Director de la Clínica Municipal",area:"Ambiente y Salud",image:"/directores/jose-franco.jpeg",functions:"Atención médica comunitaria gratuita, consultas pediátricas, ginecológicas, odontología y entrega asistida de medicamentos esenciales."},{id:"christian-gill",name:"Sr. Christian David Gill Chaparro",cargo:"Director de Tránsito",area:"Tránsito y Seguridad",image:"/directores/christian-gill.jpg",functions:"Planificación vial, semaforización inteligente, señalización vial y emisión moderna de licencias de conducir y habilitaciones de rodados."},{id:"griselda-ibarrola",name:"Abg. Griselda Ibarrola",cargo:"Directora de Policía Municipal de Tránsito (PMT)",area:"Tránsito y Seguridad",image:"/directores/griselda-ibarrola.jpeg",functions:"Control y ordenamiento del tráfico automotor, patrullajes preventivos en zonas escolares y auxilio permanente en arterias de alto tránsito."},{id:"bruno-romero",name:"Cnel. Bruno Romero",cargo:"Director de Seguridad",area:"Tránsito y Seguridad",image:"/directores/bruno-romero.jpg",functions:"Resguardo de dependencias comunales y espacios públicos, coordinación preventiva con la Policía Nacional y centros de monitoreo ciudadano."},{id:"daysi-rolon",name:"Lic. Daysi Rolón",cargo:"Directora de Territorio Social",area:"Desarrollo Social",image:"/directores/daysi-rolon.jpg",functions:"Regularización jurídica y dominial de asentamientos, mediación comunitaria y canalización de obras básicas en zonas de urbanización social."},{id:"angelica-gimenez",name:"Abg. María Angélica Giménez",cargo:"Directora de Protección de Derecho de la Mujer",area:"Desarrollo Social",image:"/directores/angelica-gimenez.jpg",functions:"Contención integral psicológica y jurídica a mujeres, talleres de empoderamiento laboral y prevención activa de la violencia intrafamiliar."},{id:"fernando-sosa",name:"Sr. Fernando Sosa González",cargo:"Director de Promoción y Desarrollo Social",area:"Desarrollo Social",image:"/directores/fernando-sosa.jpg",functions:"Apoyo nutricional a comedores comunitarios barriales, atención inmediata ante emergencias climáticas y programas de inclusión ciudadana."},{id:"nadia-vazquez",name:"Lic. Nadia Vázquez",cargo:"Directora de CODENI",area:"Desarrollo Social",image:"/directores/nadia-vazquez.jpg",functions:"Defensa y garantía de los derechos de niños, niñas y adolescentes luqueños conforme a las directrices del Código de la Niñez y la Adolescencia."},{id:"belen-villamayor",name:"Lic. Belén Villamayor",cargo:"Directora de Educación y Cultura",area:"Cultura, Deportes y TI",image:"/directores/belen-villamayor.jpeg",functions:"Gestión de la Escuela Municipal de Danza y Arpa, promoción de la filigrana y artesanías, bibliotecas municipales y agenda cultural patriótica."},{id:"francisco-guerrero",name:"Francisco Guerrero",cargo:"Director de Deportes",area:"Cultura, Deportes y TI",image:"/directores/francisco-guerrero.jpg",functions:"Coordinación de torneos barriales, escuelas formativas gratuitas de fútbol y atletismo, y acondicionamiento de plazas deportivas y ciclovía."},{id:"jessica-gomez",name:"Lic. Jessica Gómez",cargo:"Directora de Gestión y Desarrollo de Personas",area:"Cultura, Deportes y TI",image:"/directores/jessica-gomez.jpeg",functions:"Capacitación y desarrollo profesional del funcionariado comunal, concursos de méritos, bienestar institucional y profesionalización del servicio público."},{id:"tomas-servin",name:"Sr. Tomas Servín",cargo:"Director de Gestión y Desarrollo de Mercado",area:"Cultura, Deportes y TI",image:"/directores/tomas-servin.jpg",functions:"Administración y modernización del Mercado Municipal N° 1 y N° 2, ordenamiento de permisionarios y apoyo logístico a ferias agropecuarias."},{id:"javier-jacquet",name:"Javier Jacquet",cargo:"Director de Informática",area:"Cultura, Deportes y TI",image:"/directores/javier-jacquet.jpg",functions:"Modernización tecnológica municipal, mantenimiento de la infraestructura de redes y servidores, trámites digitales y portal institucional."}],r=[{id:"juan-angel-marecos",name:"Juan Ángel Marecos",cargo:"Presidente",isMesaDirectiva:!0,partido:"Partido Colorado (ANR)",partidoCorto:"ANR",partidoColor:"#dd3333",partidoWiki:"https://es.wikipedia.org/wiki/Partido_Colorado_(Paraguay)",image:"/concejales/ABG. JUAN ÁNGEL MARECOS - COLORADO.jpg",facebook:"https://www.facebook.com/",instagram:"https://www.instagram.com/",twitter:"https://twitter.com/"},{id:"javier-ortiz",name:'Javier "CHITO" Ortiz',cargo:"Vice Presidente",isMesaDirectiva:!0,partido:"Partido Colorado (ANR)",partidoCorto:"ANR",partidoColor:"#dd3333",partidoWiki:"https://es.wikipedia.org/wiki/Partido_Colorado_(Paraguay)",image:"/concejales/JAVIER “CHITO” ORTIZ - COLORADO.jpg",facebook:"https://www.facebook.com/",instagram:"https://www.instagram.com/",twitter:"https://twitter.com/"},{id:"hans-kemper",name:"Abg. Hans Kemper",cargo:"Concejal Municipal",isMesaDirectiva:!1,partido:"Partido Colorado (ANR)",partidoCorto:"ANR",partidoColor:"#dd3333",partidoWiki:"https://es.wikipedia.org/wiki/Partido_Colorado_(Paraguay)",image:"/concejales/ABG. HANS KEMPER - COLORADO.jpg",facebook:"https://www.facebook.com/",instagram:"https://www.instagram.com/",twitter:"https://twitter.com/"},{id:"enrique-quintana",name:"Enrique Quintana",cargo:"Concejal Municipal",isMesaDirectiva:!1,partido:"Partido Colorado (ANR)",partidoCorto:"ANR",partidoColor:"#dd3333",partidoWiki:"https://es.wikipedia.org/wiki/Partido_Colorado_(Paraguay)",image:"/concejales/ABG. ENRIQUE QUINTANA - CONCEJAL.jpg",facebook:"https://www.facebook.com/",instagram:"https://www.instagram.com/",twitter:"https://twitter.com/"},{id:"francisca-franco",name:"Francisca Franco",cargo:"Concejal Municipal",isMesaDirectiva:!1,partido:"Partido Liberal Radical Auténtico (PLRA)",partidoCorto:"PLRA",partidoColor:"#1d56c1",partidoWiki:"https://es.wikipedia.org/wiki/Partido_Liberal_Radical_Aut%C3%A9ntico",image:"/concejales/MAG. FRANCISCA FRANCO - LIBERAL.jpg",facebook:"https://www.facebook.com/",instagram:"https://www.instagram.com/",twitter:"https://twitter.com/"},{id:"josue-luraghi",name:"Josué Luraghi",cargo:"Concejal Municipal",isMesaDirectiva:!1,partido:"Partido Colorado (ANR)",partidoCorto:"ANR",partidoColor:"#dd3333",partidoWiki:"https://es.wikipedia.org/wiki/Partido_Colorado_(Paraguay)",image:"/concejales/JOSUÉ LURAGHI - COLORADO.jpg",facebook:"https://www.facebook.com/",instagram:"https://www.instagram.com/",twitter:"https://twitter.com/"},{id:"elena-nuñez",name:"Lic. Elena Núñez",cargo:"Concejal Municipal",isMesaDirectiva:!1,partido:"Partido Colorado (ANR)",partidoCorto:"ANR",partidoColor:"#DD3333",partidoWiki:"https://es.wikipedia.org/wiki/Partido_Colorado_(Paraguay)",image:"/concejales/LIC. ELENA NÚÑEZ - COLORADA.jpg",facebook:"https://www.facebook.com/",instagram:"https://www.instagram.com/",twitter:"https://twitter.com/"},{id:"daysi-rolon",name:"Mag. Daysi Rolón",cargo:"Concejal Municipal",isMesaDirectiva:!1,partido:"Partido Liberal Radical Auténtico (PLRA)",partidoCorto:"PLRA",partidoColor:"#1d56c1",partidoWiki:"https://es.wikipedia.org/wiki/Partido_Liberal_Radical_Aut%C3%A9ntico",image:"/concejales/MAG. DAYSI ROLÓN - LIBERAL.jpg",facebook:"https://www.facebook.com/",instagram:"https://www.instagram.com/",twitter:"https://twitter.com/"},{id:"rodrigo-rodriguez",name:'Rodrigo Rodríguez "GUACAMAYO"',cargo:"Concejal Municipal",isMesaDirectiva:!1,partido:"Partido Liberal Radical Auténtico (PLRA)",partidoCorto:"PLRA",partidoColor:"#1d56c1",partidoWiki:"https://es.wikipedia.org/wiki/Partido_Liberal_Radical_Aut%C3%A9ntico",image:"/concejales/RODRIGO RODRÍGUEZ “GUACAMAYO” - LIBERAL.jpg",facebook:"https://www.facebook.com/",instagram:"https://www.instagram.com/",twitter:"https://twitter.com/"},{id:"arnaldo-baeza",name:"Abg. Arnaldo Baeza",cargo:"Concejal Municipal",isMesaDirectiva:!1,partido:"Partido Colorado (ANR)",partidoCorto:"ANR",partidoColor:"#dd3333",partidoWiki:"https://es.wikipedia.org/wiki/Partido_Colorado_(Paraguay)",image:"/concejales/ABG. ARNALDO BAEZA - COLORADO.jpg",facebook:"https://www.facebook.com/",instagram:"https://www.instagram.com/",twitter:"https://twitter.com/"},{id:"raul-grunce",name:"Raúl Grunce",cargo:"Concejal Municipal",isMesaDirectiva:!1,partido:"Partido Colorado (ANR)",partidoCorto:"ANR",partidoColor:"#dd3333",partidoWiki:"https://es.wikipedia.org/wiki/Partido_Colorado_(Paraguay)",image:"/concejales/RAÚL GRUNCE - COLORADO.jpg",facebook:"https://www.facebook.com/",instagram:"https://www.instagram.com/",twitter:"https://twitter.com/"},{id:"santiago-florentin",name:"Santiago Florentín",cargo:"Concejal Municipal",isMesaDirectiva:!1,partido:"Partido Colorado (ANR)",partidoCorto:"PLRA",partidoColor:"#1d56c1",partidoWiki:"https://es.wikipedia.org/wiki/Partido_Liberal_Radical_Aut%C3%A9ntico",image:"/concejales/SANTIAGO FLORENTÍN - LIBERAL.jpg",facebook:"https://www.facebook.com/",instagram:"https://www.instagram.com/",twitter:"https://twitter.com/"}],f=d.useMemo(()=>r.filter(c=>{let m=!0;if(g==="Mesa Directiva"?m=c.isMesaDirectiva:g==="ANR"?m=c.partidoCorto==="ANR":g==="PLRA"&&(m=c.partidoCorto==="PLRA"),!m)return!1;if(!b.trim())return!0;const v=b.toLowerCase();return(c.name+" "+c.cargo+" "+c.partido).toLowerCase().includes(v)}),[r,g,b]),N=["Todos","Gabinete y Finanzas","Obras y Urbanismo","Ambiente y Salud","Tránsito y Seguridad","Desarrollo Social","Cultura, Deportes y TI"],E=d.useMemo(()=>i.filter(c=>{if(!(y==="Todos"||c.area===y))return!1;if(!a.trim())return!0;const v=a.toLowerCase();return(c.name+" "+c.cargo+" "+c.area+" "+c.functions).toLowerCase().includes(v)}),[i,y,a]);return e.jsxs("div",{className:"subpage-view",children:[e.jsx(H,{eyebrow:"PODER EJECUTIVO Y LEGISLATIVO LOCAL",title:"Gobierno Municipal de Luque",subtitle:"Conocé las autoridades constitucionales de la Intendencia, el cuerpo legislativo de la Junta Municipal y el gabinete de Directores.",category:"Gobierno",badge:"Administración Pública",onBackToHome:n}),e.jsx("section",{className:"section-pad",children:e.jsxs("div",{className:"container",children:[e.jsxs("div",{className:"gobierno-tabs-bar",role:"tablist",children:[e.jsxs("button",{className:`gobierno-tab-btn ${u==="intendente"?"active":""}`,onClick:()=>h("intendente"),role:"tab","aria-selected":u==="intendente",children:[e.jsx(ca,{size:18}),e.jsx("span",{children:"Intendente Municipal"})]}),e.jsxs("button",{className:`gobierno-tab-btn ${u==="junta"?"active":""}`,onClick:()=>h("junta"),role:"tab","aria-selected":u==="junta",children:[e.jsx(le,{size:18}),e.jsx("span",{children:"Junta Municipal"})]}),e.jsxs("button",{className:`gobierno-tab-btn ${u==="directores"?"active":""}`,onClick:()=>h("directores"),role:"tab","aria-selected":u==="directores",children:[e.jsx(Le,{size:18}),e.jsxs("span",{children:["Gabinete de Directores (",i.length,")"]})]})]}),u==="intendente"&&e.jsx("div",{className:"tab-content-panel",children:e.jsxs("div",{className:"mayor-profile-card",children:[e.jsxs("div",{className:"mayor-profile-photo-col",children:[e.jsx("img",{src:V.image,alt:V.name,className:"mayor-full-photo"}),e.jsxs("div",{className:"mayor-flag-ribbon",children:[e.jsx("img",{src:"/escudo-luque.png",alt:"Escudo de Luque",width:"36",height:"36"}),e.jsx("span",{children:"EJECUTIVO MUNICIPAL"})]})]}),e.jsxs("div",{className:"mayor-profile-info-col",children:[e.jsx("span",{className:"eyebrow-accent",children:"GOBIERNO LOCAL DE LA CIUDAD DE LUQUE"}),e.jsx("h2",{children:V.name}),e.jsx("span",{className:"mayor-title-badge",children:V.title}),e.jsx("blockquote",{className:"mayor-quote-box",children:V.quote}),e.jsxs("div",{className:"mayor-bio-text",children:[e.jsx("p",{children:"La Intendencia Municipal de Luque encabeza el gobierno ejecutivo comunal con la misión de transformar nuestra ciudad en un modelo de infraestructura, sustentabilidad, cercanía ciudadana y transparencia fiscal."}),e.jsx("p",{children:"Con un enfoque integral que articula obras viales en las 28 compañías, modernización de servicios digitales, salud preventiva y el fortalecimiento incondicional de nuestras tradiciones culturales y deportivas."})]}),e.jsxs("div",{className:"mayor-contact-row",children:[e.jsxs("div",{className:"mayor-contact-item",children:[e.jsx(Ge,{size:16}),e.jsx("span",{children:"intendencia@luque.gov.py"})]}),e.jsxs("div",{className:"mayor-contact-item",children:[e.jsx(ce,{size:16}),e.jsx("span",{children:"(021) 642 215 / (021) 642 217"})]})]})]})]})}),u==="junta"&&e.jsxs("div",{className:"tab-content-panel",children:[e.jsxs("div",{className:"junta-intro-box",children:[e.jsx("span",{className:"eyebrow-accent",children:"ÓRGANO LEGISLATIVO COMUNAL"}),e.jsx("h2",{children:"Concejales Municipales de Luque"}),e.jsx("p",{children:"La Junta Municipal es el cuerpo legislativo de la ciudad de Luque, compuesto por 12 concejales electos democráticamente. Cumple la función normativa a través de la sanción de Ordenanzas y Resoluciones, así como el control, fiscalización y aprobación del Presupuesto Municipal para el bienestar de toda la ciudadanía luqueña."}),e.jsxs("div",{className:"junta-info-chips",children:[e.jsxs("span",{children:[e.jsx(de,{size:15,style:{display:"inline",verticalAlign:"-2px",marginRight:"4px"}}),"Sesiones Ordinarias: Todos los Martes 08:30 hs"]}),e.jsxs("span",{children:[e.jsx(F,{size:15,style:{display:"inline",verticalAlign:"-2px",marginRight:"4px"}}),"Sala de Sesiones: Palacio Municipal de Luque (Avda. Guillermo Leoz)"]})]})]}),e.jsx("div",{className:"barrios-search-filter-wrap",style:{marginBottom:"1.8rem"},children:e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"1rem",width:"100%"},children:[e.jsxs("div",{className:"search-field",style:{flex:"1 1 300px",maxWidth:"420px"},children:[e.jsx(U,{size:18,className:"search-field-icon"}),e.jsx("input",{type:"text",value:b,onChange:c=>C(c.target.value),placeholder:"Buscar concejal por nombre o cargo...","aria-label":"Buscar concejal"}),b&&e.jsx("button",{className:"clear-search-btn",onClick:()=>C(""),"aria-label":"Limpiar búsqueda",children:"×"})]}),e.jsx("div",{className:"category-filters",role:"tablist",children:[{label:"Todos",count:r.length},{label:"Mesa Directiva",count:r.filter(c=>c.isMesaDirectiva).length},{label:"ANR",count:r.filter(c=>c.partidoCorto==="ANR").length},{label:"PLRA",count:r.filter(c=>c.partidoCorto==="PLRA").length}].map(c=>{const m=g===c.label;return e.jsxs("button",{className:`cat-pill ${m?"active":""}`,onClick:()=>o(c.label),role:"tab","aria-selected":m,children:[e.jsx("span",{children:c.label}),e.jsx("span",{className:"cat-count",children:c.count})]},c.label)})})]})}),e.jsx("div",{className:"concejales-grid",children:f.map(c=>{const m=c.cargo==="Presidente",v=c.cargo==="Vice Presidente"||c.cargo==="Vice Presidenta";return e.jsxs("article",{className:"concejal-card",children:[e.jsx("div",{className:`concejal-card-top-accent ${c.partidoCorto==="ANR"?"color-anr":"color-plra"}`}),c.isMesaDirectiva&&e.jsxs("span",{className:"concejal-mesa-badge",children:[e.jsx(fe,{size:12,style:{display:"inline",verticalAlign:"-1px",marginRight:"3px"}}),"Mesa Directiva"]}),e.jsxs("div",{className:"concejal-card-body",children:[e.jsx("div",{className:"concejal-photo-wrap",children:e.jsx("img",{src:c.image,alt:c.name,className:"concejal-photo-img",loading:"lazy",width:"108",height:"108",onError:q=>{q.target.style.display="none",q.target.parentElement.classList.add("photo-fallback")}})}),e.jsxs("div",{className:"concejal-info-block",children:[e.jsx("h4",{children:c.name}),e.jsx("span",{className:`concejal-cargo-pill ${m?"is-presidente":v?"is-vice":""}`,children:c.cargo}),e.jsx("div",{className:"concejal-partido-row",children:e.jsxs("a",{href:c.partidoWiki,target:"_blank",rel:"noopener noreferrer",className:`concejal-partido-link ${c.partidoCorto==="ANR"?"partido-anr":"partido-plra"}`,title:`Ver información sobre ${c.partido}`,children:[e.jsx(na,{size:13,style:{fill:c.partidoColor,stroke:c.partidoColor}}),e.jsx("span",{children:c.partidoCorto}),e.jsx(W,{size:11,style:{opacity:.6}})]})}),e.jsxs("div",{className:"concejal-socials-row",children:[e.jsx("span",{style:{fontSize:"0.72rem",color:"#888",marginRight:"4px",fontWeight:600},children:"Redes:"}),e.jsx("a",{href:c.facebook,target:"_blank",rel:"noopener noreferrer",className:"concejal-social-btn facebook","aria-label":`Facebook de ${c.name}`,title:"Facebook",children:e.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"currentColor",children:e.jsx("path",{d:"M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"})})}),e.jsx("a",{href:c.instagram,target:"_blank",rel:"noopener noreferrer",className:"concejal-social-btn instagram","aria-label":`Instagram de ${c.name}`,title:"Instagram",children:e.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"currentColor",children:e.jsx("path",{d:"M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"})})}),e.jsx("a",{href:c.twitter,target:"_blank",rel:"noopener noreferrer",className:"concejal-social-btn twitter","aria-label":`Twitter de ${c.name}`,title:"Twitter / X",children:e.jsx("svg",{width:"13",height:"13",viewBox:"0 0 24 24",fill:"currentColor",children:e.jsx("path",{d:"M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"})})})]})]})]})]},c.id)})})]}),u==="directores"&&e.jsxs("div",{className:"tab-content-panel",children:[e.jsxs("div",{className:"directores-intro-box",children:[e.jsx("span",{className:"eyebrow-accent",children:"ORGANIZACIÓN EJECUTIVA COMUNAL"}),e.jsx("h2",{children:"Gabinete de Directores Municipales"}),e.jsx("p",{children:"Estructura de direcciones operativas, técnicas y administrativas encabezada por los 26 directores y jefes de área de la Municipalidad de Luque, comprometidos con la excelencia en los servicios urbanos, la transparencia y la calidad de vida de cada familia luqueña."}),e.jsxs("div",{className:"junta-info-chips",children:[e.jsxs("span",{children:[e.jsx(Le,{size:15,style:{display:"inline",verticalAlign:"-2px",marginRight:"4px"}}),"Sede Central: Avda. Guillermo Leoz esq. Santa Catalina, Luque"]}),e.jsxs("span",{children:[e.jsx(ce,{size:15,style:{display:"inline",verticalAlign:"-2px",marginRight:"4px"}}),"Central Telefónica: +59521 642-215 / 642-217"]})]})]}),e.jsx("div",{className:"barrios-search-filter-wrap",style:{marginBottom:"2rem"},children:e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"1rem",width:"100%"},children:[e.jsxs("div",{className:"search-field",style:{flex:"1 1 320px",maxWidth:"440px"},children:[e.jsx(U,{size:18,className:"search-field-icon"}),e.jsx("input",{type:"text",value:a,onChange:c=>l(c.target.value),placeholder:"Buscar por nombre, cargo o función...","aria-label":"Buscar director municipal"}),a&&e.jsx("button",{className:"clear-search-btn",onClick:()=>l(""),"aria-label":"Limpiar búsqueda",children:"×"})]}),e.jsx("div",{className:"category-filters",role:"tablist",children:N.map(c=>{const m=c==="Todos"?i.length:i.filter(q=>q.area===c).length,v=y===c;return e.jsxs("button",{className:`cat-pill ${v?"active":""}`,onClick:()=>A(c),role:"tab","aria-selected":v,children:[e.jsx("span",{children:c}),e.jsx("span",{className:"cat-count",children:m})]},c)})})]})}),e.jsx("div",{className:"directores-grid",children:E.map(c=>e.jsxs("article",{className:"director-detail-card",children:[e.jsxs("div",{className:"director-card-header",children:[e.jsx("div",{className:"director-photo-wrap",children:e.jsx("img",{src:c.image,alt:c.name,className:"director-photo-img",loading:"lazy",width:"110",height:"110",onError:m=>{m.target.style.display="none",m.target.parentElement.classList.add("photo-fallback")}})}),e.jsx("span",{className:"director-area-tag",children:c.area})]}),e.jsxs("div",{className:"director-card-body",children:[e.jsx("h3",{children:c.name}),e.jsx("div",{className:"director-cargo-badge",children:c.cargo}),e.jsx("p",{className:"director-functions-text",children:c.functions})]}),e.jsx("div",{className:"director-card-footer",children:e.jsxs("a",{href:"#contacto",className:"director-contact-btn",children:[e.jsx("span",{children:"Contacto Institucional"}),e.jsx(P,{size:14})]})})]},c.id))})]})]})})]})}const Pi=[{id:"a",title:"a) Su estructura orgánica",documents:[["- Manual de funciones y organigrama [ Ver PDF ]","./ley-5282/MANUAL-DE-FUNCIONES.pdf"]]},{id:"b",title:"b) Las facultades, deberes, funciones y/o atribuciones de sus órganos y dependencias internas",documents:[["- Manual de Funciones [ Ver PDF ]","./ley-5282/02-Manual-de-Funciones-V3-2022.pdf"]]},{id:"c",title:"c) Todo el marco normativo que rija su funcionamiento y las normas constitucionales, legales de alcance nacional o local y reglamentario cuya aplicación esté a su cargo.",documents:[["- Constitución Nacional [ Ver PDF ]","./ley-5282/constitucion_nacional.pdf"],["- Ley orgánica municipal [ Ver PDF ]","./ley-5282/ley_organica_municipal.pdf"],["- Ordenanza municipal","#ordenanzas-municipales","ordenanzas"],["- Reglamento Interno de los Servidores Públicos de la Municipalidad de Luque [ Ver PDF ]","./ley-5282/REGLAM1.pdf"],["- Resoluciones municipales","#resoluciones-municipales","resoluciones"]]},{id:"d",title:"d) Una descripción general de como funciona y cual es el proceso de tomas de decisiones",documents:[]},{id:"e",title:"e) El listado actualizado de todas las personas que cumplan una función pública o sean funcionarios públicos, con indicación de sus números de cédula de identidad civil, las funciones que realizan, los salarios u honorarios que perciben en forma mensual, incluyendo todos los adicionales, prestaciones complementarias y/o viáticos.",documents:[["- Planilla [ Ver PDF ]","./ley-5282/PLANILLA.pdf"]]},{id:"f",title:"f) Descripción de la política institucional y de los planes de acción",documents:[["- Plan Operativo Institucional [ Ver PDF ]","./ley-5282/PLAN-OPERATIVO-INSTITUCIONAL.pdf"],["- RESOLUCION Nº 425-2022 [ Ver PDF ]","./ley-5282/RESOLUCION-No-425-2022.pdf"]]},{id:"g",title:"g) Descripción de los programas institucionales en ejecución, con la definición de metas, el grado de ejecución de las mismas y presupuesto aplicado a dichos programas, publicando trimestralmente informes de avance de resultados.",documents:[["- Plan Estratégico Institucional [ Ver PDF ]","./ley-5282/PLAN-ESTRATEGICO-INSTITUCIONAL-DE-LA-MUNI_opt.pdf"],["- Plan Operativo Institucional [ Ver PDF ]","./ley-5282/PLAN-OPERATIVO-INSTITUCIONAL_optimize.pdf"]]},{id:"h",title:"h) Informes de Auditoría",documents:[["- Dictamen Tercer Cuatrimestre [ Ver PDF ]","./ley-5282/DICTAMEN-AUDITORIA-INTERNA-TERCER-CUATRIMESTRE.pdf"],["- Dictamen Primer y Segundo Trimestre 2.026 [ Ver PDF ]","./ley-5282/CamScanner-16-11-2026-12.05.pdf"],["- Dictamen Primer y Segundo Trimestre 2.026 [ Ver PDF ]","./ley-5282/CamScanner-16-11-2026-12.11.pdf"]]},{id:"i",title:"i) Informes de los viajes oficiales realizados dentro del territorio de la República o al extranjero.",subgroups:[{title:"AÑO 2024",columns:4,documents:Array.from({length:12},(t,n)=>[`- Rendición ${n+1} [ Ver PDF ]`,`./ley-5282/Rendicion-Mensual-${n+1}_2024.pdf`])},{title:"AÑO 2025",columns:4,documents:[["- Rendición 1 [ Ver PDF ]","./ley-5282/Rendicion-Mensual-1.pdf"],["- Rendición 2 [ Ver PDF ]","./ley-5282/Rendicion-Mensual-2.pdf"],["- Rendición 3 [ Ver PDF ]","./ley-5282/Rendicion-Mensual-3-2025.pdf"],["- Rendición 4 [ Ver PDF ]","./ley-5282/Rendicion-Mensual-4-2025.pdf"],...Array.from({length:8},(t,n)=>[`- Rendición ${n+5} [ Ver PDF ]`,`./ley-5282/Rendicion-Mensual-${n+5}-1.pdf`])]},{title:"AÑO 2026",columns:4,documents:Array.from({length:10},(t,n)=>[`- Rendición ${n+1} [ Ver PDF ]`,`./ley-5282/Rendicion-Mensual-${n+1}${n<2?"-1":""}.pdf`])}]},{id:"j",title:"j) Convenios y contratos celebrados, fecha de celebración, objeto, monto total de la contratación, plazos de ejecución, mecanismos de control y rendición de cuentas y, en su caso, estudios de impacto ambiental y/o planes de gestión ambiental.",documents:[["- Dirección de Gestión Ambiental [ Ver PDF ]","./ley-5282/DIRECCION-DE-GESTION-AMBIENTAL.pdf"]]},{id:"k",title:"k) Cartas oficiales",documents:[]},{id:"l",title:"I) Informes finales de consultores",documents:[["- 266 CONSULTORIA, ASESORIAS E INVESTIGACIONES [ Ver PDF ]","./ley-5282/266-CONSULTORIA-ASESORIAS-E-INVESTIGACIONES.pdf"],["- INFORME FINAL DE CONS. 2022 [ Ver PDF ]","./ley-5282/INFORME-FINAL-DE-CONS.2022_optimize.pdf"]]},{id:"m",title:"m) Cuadros de Resultados",documents:[["- ESTADO DE RESULTADO DESDE HASTA 2024 [ Ver PDF ]","./ley-5282/ER_20241231.pdf"],["- ESTADO DE RESULTADO DESDE HASTA 2025 [ Ver PDF ]","./ley-5282/ER_20251231.pdf"]]},{id:"n",title:"n) Lista de poderes vigentes otorgados a abogados",documents:[["- DIRECION ASUNTOS JURIDICO [ Ver PDF ]","./ley-5282/DIRECION-ASUNTOS-JURIDICO.pdf"]]},{id:"o",title:"o) Sistema de mantenimiento, clasificación e índice de los documentos",documents:[]},{id:"p",title:"p) Descripción de los procedimientos previstos para que las personas interesadas puedan acceder a los documentos que obren en su poder, incluyendo el lugar en donde estan archivados y el nombre del funcionario responsable.",documents:[]},{id:"q",title:"q) Mecanismos de participación ciudadana",documents:[["- INFORME DE GESTION 2023 - 2024 [ Ver PDF ]","./ley-5282/INFORME-DE-GESTION-2023-2024.pdf"]]}],Si=[{id:"2026",title:"PERIODO 2026",subgroups:[{title:"PRIMER CUATRIMESTRE",documents:[["Ingresos 2026 Primer Cuatrimestre","./presupuesto/2026/1C_EPI-COMPLETO.pdf"],["Gastos 2026 Primer Cuatrimestre","./presupuesto/2026/1C_EPG-COMPLETO.pdf"]]},{title:"SEGUNDO CUATRIMESTRE",documents:[["Ingresos 2026 Segundo Cuatrimestre","./presupuesto/2026/2C-EPI_COMPLETO.pdf"],["Gastos 2026 Segundo Cuatrimestre","./presupuesto/2026/2C-EPG_COMPLETO.pdf"]]},{title:"PRESUPUESTO GENERAL",documents:[["Presupuesto General 2026","./presupuesto/2026/Presupuesto-2026.pdf"]]}]},{id:"2025",title:"PERIODO 2025",subgroups:[{title:"PRIMER CUATRIMESTRE",documents:[["Ingresos 2025 Primer Cuatrimestre","./presupuesto/2025/1C_EPI_COMPLETO.pdf"],["Gastos 2025 Primer Cuatrimestre","./presupuesto/2025/1C_EPG_COMPLETO.pdf"]]},{title:"SEGUNDO CUATRIMESTRE",documents:[["Ingresos 2025 Segundo Cuatrimestre","./presupuesto/2025/2C-2025_EPI_-COMPLETO.pdf"],["Gastos 2025 Segundo Cuatrimestre","./presupuesto/2025/2C-2025_EPG_COMPLETO.pdf"]]},{title:"TERCER CUATRIMESTRE",documents:[["Ingresos 2025 Tercer Cuatrimestre","./presupuesto/2025/3C_EPI-COMPLETO.pdf"],["Gastos 2025 Tercer Cuatrimestre","./presupuesto/2025/3C_EPG-COMPLETO.pdf"]]}]},{id:"2024",title:"PERIODO 2024",subgroups:[{title:"PRIMER CUATRIMESTRE",documents:[["Ingresos 2024 Primer Cuatrimestre","./presupuesto/2024/Ejecucion-de-Ingresos-Primer-Cuatrimestre.pdf"],["Gastos 2024 Primer Cuatrimestre","./presupuesto/2024/Ejecucion-de-Gastos-Primer-Cuatrimestre.pdf"]]},{title:"SEGUNDO CUATRIMESTRE",documents:[["Ingresos 2024 Segundo Cuatrimestre","./presupuesto/2024/EPI_COMPLETO_2C.pdf"],["Gastos 2024 Segundo Cuatrimestre","./presupuesto/2024/EPG_COMPLETO_2C.pdf"]]},{title:"TERCER CUATRISMESTRE",documents:[["Ingresos 2024 Tercer Cuatrimestre","./presupuesto/2024/3C_EPI_COMPLETO_.pdf"],["Gastos 2024 Tercer Cuatrimestre","./presupuesto/2024/3C_EPG_COMPLETO_.pdf"]]}]},{id:"2023",title:"PERIODO 2023",subgroups:[{title:"PRIMER CUATRIMESTRE",documents:[["Ingresos 2023 Primer Cuatrimestre","./presupuesto/2023/1C-EJECUCION-PRESUPUESTARIA-DE-INGRESOS-COMPLETO.pdf"],["Gastos 2023 Primer Cuatrimestre","./presupuesto/2023/1C-EJECUCION-PRESUPUESTARIA-DE-GASTOS-COMPLETO.pdf"]]},{title:"SEGUNDO CUATRIMESTRE",documents:[["Ingresos 2023 Segundo Cuatrimestre","./presupuesto/2023/2C-EJECUCION-PRESUPUESTARIA-DE-INGRESOS-COMPLETO.pdf"],["Gastos 2023 Segundo Cuatrimestre","./presupuesto/2023/2C-EJECUCION-PRESUPUESTARIA-DE-GASTOS-COMPLETO.pdf"]]},{title:"TERCER CUATRIMESTRE",documents:[["Ingresos 2023 Tercer Cuatrimestre","./presupuesto/2023/3C_EJECUCIONES-PRESUPUESTARIAS-DE-INGRESOS-COMPLETO.pdf"],["Gastos 2023 Tercer Cuatrimestre","./presupuesto/2023/3C_EJECUCIONES-PRESUPUESTARIAS-DE-GASTOS-COMPLETO.pdf"]]}]},{id:"2022",title:"PERIODO 2022",subgroups:[{title:"PRIMER CUATRIMESTRE",documents:[["Ingresos 2022 Primer Cuatrimestre","./presupuesto/2022/1C_EJECUCION-DE-INGRESO-CUATRIMESTRAL-COMPLETO.pdf"],["Gastos 2022 Primer Cuatrimestre","./presupuesto/2022/1C_EJECUCION-DE-GASTO-CUATRIMESTRAL-COMPLETO.pdf"]]},{title:"SEGUNDO CUATRIMESTRE",documents:[["Ingresos 2022 Segundo Cuatrimestre","./presupuesto/2022/2C_EJECUCION-PRESUPUESTARIA-DE-INGRESO-COMPLETO.pdf"],["Gastos 2022 Segundo Cuatrimestre","./presupuesto/2022/2C_EJECUCION-PRESUPUESTARIA-DE-GASTO-COMPLETO.pdf"]]},{title:"TERCER CUATRIMESTRE",documents:[["Ingresos 2022 Tercer Cuatrimestre","./presupuesto/2022/3C_EJECUCION-PRESUPUESTARIA-DE-INGRESO-COMPLETO.pdf"],["Gastos 2022 Tercer Cuatrimestre","./presupuesto/2022/3C_EJECUCION-PRESUPUESTARIA-DE-GASTO-COMPLETO.pdf"]]}]},{id:"2021",title:"PERIODO 2021",subgroups:[{title:"PRIMER CUATRIMESTRE",documents:[["Ingresos 2021 Primer Cuatrimestre","./presupuesto/2021/1C_EJECUCION-DE-INGRESO-CUATRIMESTRAL-COMPLETO-1.pdf"],["Gastos 2021 Primer Cuatrimestre","./presupuesto/2021/1C_EJECUCION-DE-GASTO-CUATRIMESTRAL-COMPLETO-1.pdf"]]},{title:"SEGUNDO CUATRIMESTRE",documents:[["Ingresos 2021 Segundo Cuatrimestre","./presupuesto/2021/2C_EJECUCION-PRESUPUESTARIA-DE-INGRESO-COMPLETO-1.pdf"],["Gastos 2021 Segundo Cuatrimestre","./presupuesto/2021/2C_EJECUCION-PRESUPUESTARIA-DE-GASTO-COMPLETO-1.pdf"]]},{title:"TERCER CUATRIMESTRE",documents:[["Ingresos 2021 Tercer Cuatrimestre","./presupuesto/2021/3C_EJECUCION-PRESUPUESTARIA-DE-INGRESO-COMPLETO-1.pdf"],["Gastos 2021 Tercer Cuatrimestre","./presupuesto/2021/3C_EJECUCION-PRESUPUESTARIA-DE-GASTO-COMPLETO-1.pdf"]]},{title:"PRESUPUESTO GENERAL",documents:[["Presupuesto General 2021","./presupuesto/2021/presupuesto-gral.-2021_optimize.pdf"]]}]},{id:"2020",title:"PERIODO 2020",subgroups:[{title:"PRIMER CUATRIMESTRE",documents:[["Ingresos 2020 Primer Cuatrimestre","./presupuesto/2020/Ingresos2020-Primer-Cuatrimestre.pdf"],["Gastos 2020 Primer Cuatrimestre","./presupuesto/2020/Gastos-2020-Primer-Cuatrimestre.pdf"]]},{title:"SEGUNDO CUATRIMESTRE",documents:[["Ingresos 2020 Segundo Cuatrimestre","./presupuesto/2020/Ingresos-2020-Segundo-Cuatrimestre.pdf"],["Gastos 2020 Segundo Cuatrimestre","./presupuesto/2020/Gastos-2020-Segundo-Cuatrimestre.pdf"]]},{title:"TERCER CUATRIMESTRE",documents:[["Ingresos 2020 Tercer Cuatrimestre","./presupuesto/2020/Ingresos-2020-Tercer-Cuatrimestre.pdf"],["Gastos 2020 Tercer Cuatrimestre","./presupuesto/2020/Gastos-2020-Tercer-Cuatrimestre.pdf"]]}]}],ia=[{year:"2024",periods:[{name:"Primer Cuatrimestre",documents:[["Ejecuciones de Ingreso Primer Cuatrimestre","./fonacide/2024/Ejecucion-de-Ingreso-Primer-Cuatrimestre.pdf"],["Ejecución de Gastos Primer Cuatrimestre","./fonacide/2024/Ejecucion-de-Gastos-Primer-Cuatrimestre-1.pdf"],["ANEXO B 01-08 al 30/04/2024","./fonacide/2024/ANEXO.pdf"]]},{name:"Segundo Cuatrimestre",documents:[["Ejecuciones de Ingreso Segundo Cuatrimestre – FONAE","./fonacide/2024/EPI_FONAE_2C.pdf"],["Ejecuciones de Ingreso Segundo Cuatrimestre – FONACIDE","./fonacide/2024/EPI_FONACIDE_2C.pdf"],["Ejecución de Gastos Segundo Cuatrimestre – FONAE","./fonacide/2024/EPG_FONAE_2C.pdf"],["Ejecución de Gastos Segundo Cuatrimestre – FONACIDE","./fonacide/2024/EPG_FONACIDE_2C.pdf"],["ANEXO B 01-08 al 31/08/2024","./fonacide/2024/LUQUE_SEGUNDO_CUATRIMESTRE_2024_B_01_08.pdf"]]},{name:"Tercer Cuatrimestre",documents:[["Ejecuciones de Ingreso Tercer Cuatrimestre – FONAE","./fonacide/2024/3C_EPI_FONAE.pdf"],["Ejecuciones de Ingreso Tercer Cuatrimestre – FONACIDE","./fonacide/2024/3C_EPI_FONACIDE.pdf"],["Ejecución de Gastos Tercer Cuatrimestre – FONAE","./fonacide/2024/3C_EPG_FONAE.pdf"],["Ejecución de Gastos Tercer Cuatrimestre – FONACIDE","./fonacide/2024/3C_EPG_FONACIDE.pdf"],["ANEXO B 01-08 al 31/12/2024 FONAE","./fonacide/2024/FONAE-LUQUE_TERCER_CUATRIMESTRE_2024_B_01_08.pdf"],["ANEXO B 01-08 al 31/12/2024 FONACIDE","./fonacide/2024/LUQUE_TERCER_CUATRIMESTRE_2024_B_01_08.pdf"]]}]},{year:"2023",periods:[{name:"Primer Cuatrimestre",documents:[["Ejecuciones de Ingreso Primer Cuatrimestre","./fonacide/2023/1C-EJECUCION-PRESUPUESTARIA-DE-INGRESOS-FONACIDE.pdf"],["Ejecución de Gastos Primer Cuatrimestre","./fonacide/2023/1C-EJECUCION-PRESUPUESTARIA-DE-GASTOS-FONACIDE.pdf"],["ANEXO B 01-08 al 30/04/2023","./fonacide/2023/FON_LUQUE_PRIMER_CUATRIMESTRE_2023_B_01_08_.pdf"]]},{name:"Segundo Cuatrimestre",documents:[["Ejecuciones de Ingreso Segundo Cuatrimestre","./fonacide/2023/2C-EJECUCION-PRESUPUESTARIA-DE-INGRESOS-FONACIDE.pdf"],["Ejecución de Gastos Segundo Cuatrimestre","./fonacide/2023/2C-EJECUCION-PRESUPUESTARIA-DE-GASTOS-FONACIDE.pdf"],["ANEXO B 01-08 al 31/08/2023","./fonacide/2023/2-FON_LUQUE_SEGUNDO_CUATRIMESTRE_2023_B_01_08_.pdf"]]},{name:"Tercer Cuatrimestre",documents:[["Ejecuciones de Ingreso Tercer Cuatrimestre","./fonacide/2023/3C_EJECUCIONES-PRESUPUESTARIAS-DE-INGRESOS-FONACIDE.pdf"],["Ejecución de Gastos Tercer Cuatrimestre","./fonacide/2023/3C_EJECUCIONES-PRESUPUESTARIAS-DE-GASTOS-FONACIDE.pdf"],["ANEXO B 01-08 al 31/12/2023","./fonacide/2023/3-FON_LUQUE_TERCER_CUATRIMESTRE_2023_B_01_08_.pdf"]]}]},{year:"2022",periods:[{name:"Primer Cuatrimestre",documents:[["Ejecuciones de Ingreso Primer Cuatrimestre","./fonacide/2022/INGRESOS-FONACIDE.pdf"],["Ejecución de Gastos Primer Cuatrimestre","./fonacide/2022/GASTOS-FONACIDE.pdf"],["ANEXO B 01-08 al 30/04/2022","./fonacide/2022/LUQUE_-PRIMER_CUATRIMESTRAL-_2022_B_01_08-FONACIDE.pdf"]]},{name:"Segundo Cuatrimestre",documents:[["Ejecuciones de Ingreso Segundo Cuatrimestre","./fonacide/2022/EJECUCION-DE-INGRESO-SEGUNDO-CUATRIMESTRE-FONACIDE.pdf"],["Ejecución de Gastos Segundo Cuatrimestre","./fonacide/2022/EJECUCION-DE-GASTOS-SEGUNDO-CUATRIMESTRE-FONACIDE.pdf"],["ANEXO B 01-08 al 31/08/2022","./fonacide/2022/LUQUE_SEGUNDO_CUATRIMESTRE_2022_B_01_08_FONACIDE.pdf"]]},{name:"Tercer Cuatrimestre",documents:[["Ejecución de Gastos Tercer Cuatrimestre","./fonacide/2022/3C_EJECUCION-DE-GASTO-CUATRIMESTRAL-FONACIDE.pdf"],["Ejecuciones de Ingreso Tercer Cuatrimestre","./fonacide/2022/3C_EJECUCION-DE-INGRESO-CUATRIMESTRAL-FONACIDE.pdf"],["ANEXO B 01-08 al 31/12/2022","./fonacide/2022/LUQUE_TERCER_CUATRIMESTRE_B_01_08.pdf"]]}]},{year:"2021",periods:[{name:"Primer Cuatrimestre",documents:[["Ejecución de Gastos Primer Cuatrimestre","./fonacide/2021/INGRESOS-FONACIDE-FIRMAR-1erCuatrimestre.pdf"],["Ejecuciones de Ingreso Primer Cuatrimestre","./fonacide/2021/INGRESOS-FONACIDE-FIRMAR-1erCuatrimestre.pdf"],["Anexo B-01-08 al 30/04/2021","./fonacide/2021/2-ANEXO-B-01-08-FONACIDE.pdf"]]},{name:"Segundo Cuatrimestre",documents:[["Ejecuciones de Gastos Segundo Cuatrimestre","./fonacide/2021/EGRESOS-FONACIDE_2doCuatrimestre.pdf"],["Ejecuciones de Ingreso Segundo Cuatrimestre","./fonacide/2021/INGRESOS-FONACIDE_2doCuatrimestre.pdf"],["ANEXO B 01-08 al 31/08/2021","./fonacide/2021/ANEXO-B-01-08-SegundoCuatrimestre.pdf"]]},{name:"Tercer Cuatrimestre",documents:[["Ejecución de Gastos Tercer Cuatrimestre","./fonacide/2021/GASTOS-FONACIDE_TercerCuatrimestre.pdf"],["Ejecuciones de Ingreso Tercer Cuatrimestre","./fonacide/2021/INGRESOS-FONACIDE_TercerCuatrimestre.pdf"],["ANEXO B 01-08 al 31/12/2021","./fonacide/2021/ANEXO-B0108-TercerCuatrimestre.pdf"]]}]},{year:"2020",periods:[{name:"Primer Cuatrimestre",documents:[["Ejecución de Gastos Primer Cuatrimestre","./fonacide/2020/Egresos-Fonacide_PrimerCuatrimestre.pdf"],["Ejecuciones de Ingreso Primer Cuatrimestre","./fonacide/2020/Ingresos-Fonacide_PrimerCuatrimestre.pdf"],["Anexo B-01-08 al 30/04/2020","./fonacide/2020/ANEXO-B-01-08-FONACIDE_PrimerCuatrimestre.pdf"]]},{name:"Segundo Cuatrimestre",documents:[["Ejecuciones de Gastos Segundo Cuatrimestre","./fonacide/2020/EJECUCION-DE-GASTOS-FONACIDE_SegundoCuatrimestre.pdf"],["Ejecuciones de Ingreso Segundo Cuatrimestre","./fonacide/2020/EJECUCION-DE-INGRESOS-FONACIDE_SegundoCuatrimestre.pdf"],["ANEXO B 01-08 al 31/08/2020","./fonacide/2020/ANEXO-B-01-08-FONACIDE_SegundoCuatrimestre.pdf"]]},{name:"Tercer Cuatrimestre",documents:[["Ejecución de Gastos Tercer Cuatrimestre","./fonacide/2020/GASTOS-FONACIDE-1_TercerCuatrimestre.pdf"],["Ejecuciones de Ingreso Tercer Cuatrimestre","./fonacide/2020/INGRESOS-FONACIDE-1_TercerCuatrimestre.pdf"],["ANEXO B 01-08 al 31/12/2020","./fonacide/2020/formulario-anexo-b-01-08-FONACIDE-WEB_TercerCuatrimestre.pdf"]]}]}],sa=[{period:"PERIODO 2026",subtitle:"Planillas mensuales vigentes del ejercicio 2026 · Documentación PDF Oficial",columns:[{name:"Salarios de Funcionarios 2026",year:"2026",documents:[["Ley 5189/14 Enero 2026","./ley-5189/2026/PLANILLA-MES-DE-ENERO-2026-PRENSA.pdf"],["Ley 5189/14 Febrero 2026","./ley-5189/2026/PLANILLA-MES-DE-FEBRERO-2026-PRENSA.pdf"],["Ley 5189/14 Marzo 2026","./ley-5189/2026/PLANILLA-MES-DE-MARZO-2026-PRENSA.pdf"],["Ley 5189/14 Abril 2026","./ley-5189/2026/PLANILLA-MES-DE-ABRIL-2026-PRENSA.pdf"],["Ley 5189/14 Mayo 2026","./ley-5189/2026/PLANILLA-MES-DE-MAYO-2026-PRENSA.pdf"],["Ley 5189/14 Junio 2026","./ley-5189/2026/PLANILLA-MES-DE-JUNIO-2026-PRENSA.pdf"],["Ley 5189/14 Julio 2026","./ley-5189/2026/PLANILLA-MES-DE-JULIO-2026-PRENSA.pdf"],["Ley 5189/14 Agosto 2026","./ley-5189/2026/PLANILLA-MES-DE-AGOSTO-2026-PRENSA-1.pdf"],["Ley 5189/14 Septiembre","./ley-5189/2026/PLANILLA-MES-DE-SEPTIEMBRE-2026-PRENSA.pdf"],["Ley 5189/14 Octubre","./ley-5189/2026/PLANILLA-MES-DE-OCTUBRE-2026-PRENSA.pdf"],["Ley 5189/14 Noviembre","./ley-5189/2026/PLANILLA-MES-DE-NOVIEMBRE-2026-PRENSA.pdf"]]}]},{period:"PERIODO 2024 - 2025",subtitle:"Resúmenes anuales y planillas mensuales · Documentación PDF Oficial",columns:[{name:"Salarios de Funcionarios 2025",year:"2025",documents:[["Ejercicio Fiscal 2025","./ley-5189/2025/RESUMEN-ANUAL-2025.pdf"],["Ley 5189/14 Diciembre 2025","./ley-5189/2025/PLANILLA-MES-DE-DICIEMBRE-2025-PRENSA-1.pdf"],["Ley 5189/14 Noviembre 2025","./ley-5189/2025/PLANILLA-MES-DE-NOVIEMBRE-2025-PRENSA.pdf"],["Ley 5189/14 Octubre 2025","./ley-5189/2025/PLANILLA-MES-DE-OCTUBRE-2025-PRENSA.pdf"],["Ley 5189/14 Setiembre 2025","./ley-5189/2025/PLANILLA-MES-DE-SEPTIEMBRE-2025-PRENSA-2.pdf"],["Ley 5189/14 Agosto 2025","./ley-5189/2025/PLANILLA-AGOSTO-2025-PRENSA.pdf"],["Ley 5189/14 Julio 2025","./ley-5189/2025/PLANILLA-JULIO-2025-PRENSA.pdf"],["Ley 5189/14 Junio 2025","./ley-5189/2025/PLANILLA-MES-DE-JUNIO-2025-PRENSA.pdf"],["Ley 5189/14 Mayo 2025","./ley-5189/2025/PLANILLA-MES-DE-MAYO-2025-PRENSA.pdf"],["Ley 5189/14 Abril 2025","./ley-5189/2025/PLANILLA_-2025_MES_DE_ABRIL.pdf"],["Ley 5189/14 Marzo 2025","./ley-5189/2025/PLANILLA-MES-DE-MARZO-2025-PRENSA.pdf"],["Ley 5189/14 Febrero 2025","./ley-5189/2025/PLANILLA-_2025_FEBRERO_PRENSA.pdf"],["Ley 5189/14 Enero 2025","./ley-5189/2025/PLANILLA-MES-DE-ENERO-2025.pdf"]]},{name:"Salarios de Funcionarios 2024",year:"2024",documents:[["Ejercicio Fiscal 2024","./ley-5189/2024/RESUMEN-ANUAL-2024.pdf"],["Ley 5189/14 Diciembre 2024","./ley-5189/2024/PLANILLA-2024-DICIEMBRE.pdf"],["Ley 5189/14 Noviembre 2024","./ley-5189/2024/PLANILLA-MES-DE-NOVIEMBRE-2024.pdf"],["Ley 5189/14 Octubre 2024","./ley-5189/2024/PLANILLA-MES-DE-OCTUBRE-2024-1.pdf"],["Ley 5189/14 Septiembre 2024","./ley-5189/2024/PLANILLA-MES-DE-SEPTIEMBRE-2024.pdf"],["Ley 5189/14 Agosto 2024","./ley-5189/2024/PLANILLA-MES-DE-AGOSTO-2024.pdf"],["Ley 5189/14 Julio 2024","./ley-5189/2024/PLANILLA-MES-DE-JULIO.pdf"],["Ley 5189/14 Junio 2024","./ley-5189/2024/PLANILLA-MES-DE-JUNIO-2024.pdf"],["Ley 5189/14 Mayo 2024","./ley-5189/2024/PLANILLA-MES-DE-MAYO.pdf"],["Ley 5189/14 Abril 2024","./ley-5189/2024/MES-DE-ABRIL-2024.pdf"],["Ley 5189/14 Marzo 2024","./ley-5189/2024/PLANILLA_MARZO_2024.pdf"],["Ley 5189/14 Febrero 2024","./ley-5189/2024/PLANILLA-MES-DE-FEBRERO-2024-PRENSA.pdf"],["Ley 5189/14 Enero 2024","./ley-5189/2024/PLANILLA-MES-DE-ENERO-2024-PRENSA.pdf"]]}]},{period:"PERIODO 2022 - 2023",subtitle:"Resúmenes anuales y planillas mensuales · Documentación PDF Oficial",columns:[{name:"Salarios de Funcionarios 2023",year:"2023",documents:[["Ejercicio Fiscal 2023","./ley-5189/2023/RESUMEN-ANUAL-2023-PRENSA.pdf"],["Ley 5189/14 Diciembre 2023","./ley-5189/2023/PLANILLA-MES-DE-DICIEMBRE-2023-PRENSA-1.pdf"],["Ley 5189/14 Noviembre 2023","./ley-5189/2023/PLANILLA-MES-DE-NOVIEMBRE-2023-PRENSA-1.pdf"],["Ley 5189/14 Octubre 2023","./ley-5189/2023/PLANILLA-MES-DE-OCTUBRE-2023-PRENSA-1.pdf"],["Ley 5189/14 Setiembre 2023","./ley-5189/2023/PLANILLA-MES-DE-SEPTIEMBRE-2023-PRENSA.pdf"],["Ley 5189/14 Agosto 2023","./ley-5189/2023/PLANILLA-MES-DE-AGOSTO-2023-PRENSA.pdf"],["Ley 5189/14 Julio 2023","./ley-5189/2023/PLANILLA-MES-DE-JULIO-2023-PRENSA.pdf"],["Ley 5189/14 Junio 2023","./ley-5189/2023/PLANILLA-MES-DE-JUNIO-2023-PRENSA.pdf"],["Ley 5189/14 Mayo 2023","./ley-5189/2023/PLANILLA-MES-DE-MAYO-2023-PRENSA.pdf"],["Ley 5189/14 Abril 2023","./ley-5189/2023/PLANILLA-MES-DE-ABRIL-2023-PRENSA.pdf"],["Ley 5189/14 Marzo 2023","./ley-5189/2023/PLANILLA-MES-DE-MARZO-2023-PRENSA.pdf"],["Ley 5189/14 Febrero 2023","./ley-5189/2023/PLANILLA-MES-DE-FEBRERO-2023-PRENSA.pdf"],["Ley 5189/14 Enero 2023","./ley-5189/2023/PLANILLA-MES-DE-ENERO-2023-PRENSA.pdf"]]},{name:"Salarios de Funcionarios 2022",year:"2022",documents:[["Ejercicio Fiscal 2022","./ley-5189/2022/RESUMEN-ANUAL-EJERCICIO-FISCAL-2022.pdf"],["Ley 5189/14 Diciembre 2022","./ley-5189/2022/PLANILLA-MES-DE-Diciembre-2022-PRENSA.pdf"],["Ley 5189/14 Noviembre 2022","./ley-5189/2022/PLANILLA-MES-DE-NOVIEMBRE-2022-PRENSA.pdf"],["Ley 5189/14 Octubre 2022","./ley-5189/2022/PLANILLA-MES-DE-OCTUBRE-2022-PRENSA.pdf"],["Ley 5189/14 Setiembre 2022","./ley-5189/2022/PLANILLA-MES-DE-SEPTIEMBRE-2022-PRENSA.pdf"],["Ley 5189/14 Agosto 2022","./ley-5189/2022/PLANILLA-MES-DE-AGOSTO-2022-PRENSA.pdf"],["Ley 5189/14 Julio 2022","./ley-5189/2022/PLANILLA-MES-DE-JULIO-2022-Prensa.pdf"],["Ley 5189/14 Junio 2022","./ley-5189/2022/PLANILLA-MES-DE-JUNIO-2022.pdf"],["Ley 5189/14 Mayo 2022","./ley-5189/2022/PLANILLA-MES-DE-MAYO-2022-completo-.pdf"],["Ley 5189/14 Abril 2022","./ley-5189/2022/PLANILLA-MES-DE-ABRIL-2022-completo-.pdf"],["Ley 5189/14 Marzo 2022","./ley-5189/2022/PLANILLA-MES-DE-MARZO-2022-completo-.pdf"],["Ley 5189/14 Febrero 2022","./ley-5189/2022/PLANILLA-MES-DE-Febrero-2022-completo-1-2.pdf"],["Ley 5189/14 Enero 2022","./ley-5189/2022/PLANILLA-MES-DE-ENERO-2022-completo-1.pdf"]]}]}],Oi=[{id:"a",title:"a) Estructura orgánica y funciones de cada una de las dependencias",documents:[["- Manual de funciones y organigrama [ Ver PDF ]","./ley-5282/MANUAL-DE-FUNCIONES.pdf"]]},{id:"b",title:"b) Dirección y teléfono de la entidad y de todas las dependencias que la conforman",documents:[]},{id:"c",title:"c) Nómina completa de los funcionarios permanentes, contratados y de elección popular, incluyendo número de cédula de identidad, año de ingreso, salarios.",documents:[["Ley 5189/14 Enero 2026","./ley-5189/2026/PLANILLA-MES-DE-ENERO-2026-PRENSA.pdf"],["Ley 5189/14 Febrero 2026","./ley-5189/2026/PLANILLA-MES-DE-FEBRERO-2026-PRENSA.pdf"],["Ley 5189/14 Marzo 2026","./ley-5189/2026/PLANILLA-MES-DE-MARZO-2026-PRENSA.pdf"],["Ley 5189/14 Abril 2026","./ley-5189/2026/PLANILLA-MES-DE-ABRIL-2026-PRENSA.pdf"],["Ley 5189/14 Mayo 2026","./ley-5189/2026/PLANILLA-MES-DE-MAYO-2026-PRENSA.pdf"],["Ley 5189/14 Junio 2026","./ley-5189/2026/PLANILLA-MES-DE-JUNIO-2026-PRENSA.pdf"],["Ley 5189/14 Julio 2026","./ley-5189/2026/PLANILLA-MES-DE-JULIO-2026-PRENSA.pdf"],["Ley 5189/14 Agosto 2026","./ley-5189/2026/PLANILLA-MES-DE-AGOSTO-2026-PRENSA-1.pdf"],["Ley 5189/14 Septiembre","./ley-5189/2026/PLANILLA-MES-DE-SEPTIEMBRE-2026-PRENSA.pdf"],["Ley 5189/14 Octubre","./ley-5189/2026/PLANILLA-MES-DE-OCTUBRE-2026-PRENSA.pdf"],["Ley 5189/14 Noviembre","./ley-5189/2026/PLANILLA-MES-DE-NOVIEMBRE-2026-PRENSA.pdf"]]},{id:"d",title:"d) Presupuesto de ingresos, gastos asignados y anexo personal para cada ejercicio fiscal con su ejecución mensual",subgroups:[{title:"AÑO 2025",documents:[["- EPG ENERO 2025 [ Ver PDF ]","./ley-5189/presupuesto/2025/20250131_EPG.pdf"],["- EPI ENERO 2025 [ Ver PDF ]","./ley-5189/presupuesto/2025/20250131_EPI.pdf"],["- EPG FEBRERO 2025 [ Ver PDF ]","./ley-5189/presupuesto/2025/20250228_EPG.pdf"],["- EPI FEBRERO 2025 [ Ver PDF ]","./ley-5189/presupuesto/2025/20250228_EPI.pdf"],["- EPG MARZO 2025 [ Ver PDF ]","./ley-5189/presupuesto/2025/20250331_EPG.pdf"],["- EPI MARZO 2025 [ Ver PDF ]","./ley-5189/presupuesto/2025/20250331_EPI.pdf"],["- EPG ABRIL 2025 [ Ver PDF ]","./ley-5189/presupuesto/2025/20250430_EPG.pdf"],["- EPI ABRIL 2025 [ Ver PDF ]","./ley-5189/presupuesto/2025/20250430_EPI.pdf"],["- EPG MAYO 2025 [ Ver PDF ]","./ley-5189/presupuesto/2025/20250531_EPG.pdf"],["- EPI MAYO 2025 [ Ver PDF ]","./ley-5189/presupuesto/2025/20250531_EPI.pdf"],["- EPG JUNIO 2025 [ Ver PDF ]","./ley-5189/presupuesto/2025/20250630_EPG.pdf"],["- EPI JUNIO 2025 [ Ver PDF ]","./ley-5189/presupuesto/2025/20250630_EPI.pdf"],["- EPG JULIO 2025 [ Ver PDF ]","./ley-5189/presupuesto/2025/20250731_EPG.pdf"],["- EPI JULIO 2025 [ Ver PDF ]","./ley-5189/presupuesto/2025/20250731_EPI.pdf"],["- EPG AGOSTO 2025 [ Ver PDF ]","./ley-5189/presupuesto/2025/20250831_EPG.pdf"],["- EPI AGOSTO 2025 [ Ver PDF ]","./ley-5189/presupuesto/2025/20250831_EPI.pdf"],["- EPG SETIEMBRE 2025 [ Ver PDF ]","./ley-5189/presupuesto/2025/20250930_EPG.pdf"],["- EPI SETIEMBRE 2025 [ Ver PDF ]","./ley-5189/presupuesto/2025/20250930_EPI.pdf"],["- EPG OCTUBRE 2025 [ Ver PDF ]","./ley-5189/presupuesto/2025/EPG_20251031.pdf"],["- EPI OCTUBRE 2025 [ Ver PDF ]","./ley-5189/presupuesto/2025/EPI_20251031.pdf"],["- EPG NOVIEMBRE 2025 [ Ver PDF ]","./ley-5189/presupuesto/2025/EPG_20251130.pdf"],["- EPI NOVIEMBRE 2025 [ Ver PDF ]","./ley-5189/presupuesto/2025/EPI_20251130.pdf"],["- EPG DICIEMBRE 2025 [ Ver PDF ]","./ley-5189/presupuesto/2025/EPG_20251231.pdf"],["- EPI DICIEMBRE 2025 [ Ver PDF ]","./ley-5189/presupuesto/2025/EPI_20251231.pdf"]]},{title:"AÑO 2026",documents:[["- EPG ENERO 2026 [ Ver PDF ]","./ley-5189/presupuesto/2026/EPG_20260131.pdf"],["- EPI ENERO 2026 [ Ver PDF ]","./ley-5189/presupuesto/2026/20260131_EPI.pdf"],["- EPG FEBRERO 2026 [ Ver PDF ]","./ley-5189/presupuesto/2026/EPG_20260228.pdf"],["- EPI FEBRERO 2026 [ Ver PDF ]","./ley-5189/presupuesto/2026/20260228_EPI.pdf"],["- EPG MARZO 2026 [ Ver PDF ]","./ley-5189/presupuesto/2026/EPG_20260331.pdf"],["- EPI MARZO 2026 [ Ver PDF ]","./ley-5189/presupuesto/2026/20260331_EPI.pdf"],["- EPG ABRIL 2026 [ Ver PDF ]","./ley-5189/presupuesto/2026/EPG_20260430.pdf"],["- EPI ABRIL 2026 [ Ver PDF ]","./ley-5189/presupuesto/2026/20260430_EPI.pdf"],["- EPG MAYO 2026 [Ver PDF]","./ley-5189/presupuesto/2026/EPG_20260531-1.pdf"],["- EPI MAYO 2026 [Ver PDF]","./ley-5189/presupuesto/2026/EPI_20260531.pdf"],["- EPG JUNIO 2026 [Ver PDF]","./ley-5189/presupuesto/2026/EPG_20260630-1.pdf"],["- EPI JUNIO 2026 [Ver PDF]","./ley-5189/presupuesto/2026/EPI_20260630.pdf"],["- EPG JULIO 2026 [Ver PDF]","./ley-5189/presupuesto/2026/EPG_20260731-1.pdf"],["- EPI JULIO 2026 [Ver PDF]","./ley-5189/presupuesto/2026/EPI_20260731.pdf"],["- EPG AGOSTO 2026 [Ver PDF]","./ley-5189/presupuesto/2026/EPG_20260831.pdf"],["- EPI AGOSTO 2026 [Ver PDF]","./ley-5189/presupuesto/2026/EPI_20260831.pdf"],["- EPG SEPTIEMBRE 2026 [Ver PDF]","./ley-5189/presupuesto/2026/EPG_20260930.pdf"],["- EPI SETIEMBRE 2026 [Ver PDF]","./ley-5189/presupuesto/2026/EPI_20260930.pdf"],["- EPG OCTUBRE 2026 [Ver PDF]","./ley-5189/presupuesto/2026/EPG_20261031.pdf"],["- EPI OCTUBRE 2026 [Ver PDF]","./ley-5189/presupuesto/2026/EPI_20261031.pdf"]]}]},{id:"e",title:"e) Detalles de viajes nacionales e internacionales, que sean financiados con fondo públicos, incluyendo beneficiarios, destino objetivos del viaje",subgroups:[{title:"AÑO 2024",columns:4,documents:Array.from({length:12},(t,n)=>[`- Rendición ${n+1} [ Ver PDF ]`,`./ley-5282/Rendicion-Mensual-${n+1}_2024.pdf`])},{title:"AÑO 2025",columns:4,documents:[["- Rendición 1 [ Ver PDF ]","./ley-5282/Rendicion-Mensual-1.pdf"],["- Rendición 2 [ Ver PDF ]","./ley-5282/Rendicion-Mensual-2.pdf"],["- Rendición 3 [ Ver PDF ]","./ley-5282/Rendicion-Mensual-3-2025.pdf"],["- Rendición 4 [ Ver PDF ]","./ley-5282/Rendicion-Mensual-4-2025.pdf"],...Array.from({length:8},(t,n)=>[`- Rendición ${n+5} [ Ver PDF ]`,`./ley-5282/Rendicion-Mensual-${n+5}-1.pdf`])]},{title:"AÑO 2026",columns:4,documents:Array.from({length:10},(t,n)=>[`- Rendición ${n+1} [ Ver PDF ]`,`./ley-5282/Rendicion-Mensual-${n+1}${n<2?"-1":""}.pdf`])}]},{id:"f",title:"f) Inventario de bienes muebles, inmuebles y vehículos con que cuenta la institución",documents:[["- 2024 INVENTARIO DE BIENES DE USO FC 03",null],["-2025 FC 03 INVENTARIO DE BIENES DE USO","./ley-5189/inventario/FC-03-INVENTARIO-DE-BIENES-DE-USO_optimize.pdf"]]},{id:"g",title:"g) Listado completo de funcionarios comisionados a prestar servicios en otras instituciones, periodo de comisión y entidad de destino",documents:[]},{id:"h",title:"h) Listado completo de funcionarios comisionados de otras instituciones, fecha de inicio y finalización de la comisión , entidad de origen y funciones que desempeñan.",documents:[]},{id:"i",title:"i) Cualquier otra información que la entidad considere necesaria para dar a conocer",documents:[]}],Ue=[{title:"Nota a la Contraloría General de la República",url:"./patip/1-NOTA-CGR.pdf"},{title:"Nota a la Contraloría General de la República 2026",url:"./patip/NOTA-UTA-02-REMISION-A-CONTRALORIA-P-CATRIMESTRES.pdf"},{title:"Seguimiento PATIP Componente 1 Departamento de Transparencia",url:"./patip/2-SEGUIMIENTO_PATIP-COMPONENTE-1-DEPARTAMENTO-DE-TRANSPARENCIA.pdf"},{title:"Seguimiento PATIP Componente 2 Departamento de Transparencia",url:"./patip/3-SEGUIMIENTO_PATIP-COMPONENTE-2-DEPARTAMENTO-DE-TRANSPARENCIA.pdf"},{title:"Seguimiento PATIP Componente 3: Gestión de riesgos que puedan comprometer la Integridad Pública",url:"./patip/4-SEGUIMIENTO-PATIP-COMPONENTE-3-DEL-PATIP-Gestion-de-riesgos-que-puedan-comprometer-la-Integridad-Publica.pdf"},{title:"Seguimiento PATIP Componente 4: Integridad y Ética Pública",url:"./patip/5-SEGUIMIENTO-PATIP-COMPONENTE-4-DEL-PATIP-INTEGRIDAD-Y-ETICA-PUBLICA.pdf"},{title:"Seguimiento PATIP Componente 5: Iniciativas Adicionales en Integridad",url:"./patip/SEGUIMIENTO-PATIP-COMPONENTE-5-DEL-PATIP-Iniciativas-Adicionales-en-Integridad.pdf"},{title:"Seguimiento PATIP Componente 1 Departamento de Transparencia 2026",url:"./patip/COMPONENTE-1.pdf"},{title:"Seguimiento PATIP Componente 2 Departamento de Transparencia 2026",url:"./patip/COMPONENTE-2.pdf"},{title:"Remisión del Primer Informe Cuatrimestral de Seguimiento",url:"./patip/Remision-del-Primer-Informe-cuatrimestral-de-Seguimiento.pdf"},{title:"Campaña de Concienciación Setiembre 2025",url:"./patip/CAMPANA-DE-CONCIENCIACION-09-09-25.pdf"},{title:"Campaña de Concienciación Diciembre 2025",url:"./patip/campana-de-concienciacion-10-12-25.pdf"},{title:"Campaña de Concienciación Marzo 2026",url:"./patip/CAMPANA-DE-CONCIENCIACION-21-03-26.pdf"},{title:"Campaña Luque Transparente Marzo 2026",url:"./patip/CAMPANA-LUQUE-TRANSPARENTE-28-03-26.pdf"},{title:"Capacitación Ética Pública",url:"./patip/CAPACITACION-EN-ETICA-PUBLICA.pdf"},{title:"Canal Digital de Participación Ciudadana",url:"./patip/CANAL-DIGITAL-DE-PARTICIPACION-CIUDADANA.pdf"},{title:"Capacitación Ciudadana Enero 2026",url:"./patip/CAPACITACION-CIUDADANA-24-01-26.pdf"},{title:"Capacitación Ciudadana Marzo 2026",url:"./patip/CAPACITACION-CIUDADANA-07-03-26.pdf"},{title:"Componente 1: Atención de solicitudes de acceso a información",url:"./patip/COMPONENTE-1-DEL-PATIP-Atencion-de-solicitudes-de-acceso-a-informacion.pdf"},{title:"Componente 1: Actualización del portal de transparencia",url:"./patip/COMPONENTE-1-DEL-PATIP-Actualizacion-del-portal-de-transparencia.pdf"},{title:"Componente 1: Capacitación del Personal Municipal",url:"./patip/COMPONENTE-1-DEL-PATIP-Capacitacion-del-personal-municipal.pdf"},{title:"Componente 1: Reporte del portal 20-12-2025",url:"./patip/COMPONENTE-1-DEL-PATIP-REPORTE-DEL-PORTAL-20-12-2025.pdf"},{title:"Componentes 1 y 2: Promoción Derecho Ciudadano 08-08-25",url:"./patip/COMPONENTE-1-Y-2-DEL-PATIP-PROMOCION-DEL-DERECHO-CUIDADANO-08-08-25.pdf"},{title:"Componentes 1 y 2: Promoción Derecho Ciudadano 17-12-25",url:"./patip/COMPONENTE-1-Y-2-DEL-PATIP-PROMOCION-DERECHO-CIUDADANO-17-12-25.pdf"},{title:"Componentes 1 y 2: Promoción Derecho Ciudadano 13-10-25",url:"./patip/COMPONENTE-1-Y-2DEL-PATIP-promocion-del-derecho-ciudadano-13-10-25.pdf"},{title:"Componente 2: Canal de Participación Ciudadana",url:"./patip/COMPONENTE-2-DEL-PATIP-CANAL-DE-PARTICIPACION-CIUDADADNA-DE-LA-MUNICIPALIDA-DE-LUQUE.pdf"},{title:"Material para Capacitación de Funcionario: Derecho a la Información",url:"./patip/MATERIAL-PARA-CAPACITACION-DE-FUNCIONARIO-DERECHO-A-LA-INFORMACION.pdf"},{title:"Material Compromiso Ciudadano",url:"./patip/MATERIAL-TRIPTICO-ENTREGADO.pdf"},{title:"Memos a la Dirección de Administración y Finanzas: Convenios y Marcos",url:"./patip/Memos-a-finanzas-convenios-marcos.pdf"},{title:"Respuesta de la Dirección de Administración y Finanzas: Convenios y Marcos",url:"./patip/Resp.-de-finanzas-convenio-marco.pdf"},{title:"Reporte del Portal Unificado de Información Pública",url:"./patip/REPORTE-DEL-PORTAL-UNIFICADO-DE-INFORMACION-PUBLICA.pdf"}],Ri=[{title:"Ambiente de Control",files:["ACTA-DE-COMPROMISO-1.pdf","RES.-IM-N%C2%B02343-2024-POR-LA-CUAL-SE-ACTUALIZA-LA-CONFORMACION-DEL-COMITE-CONTROL-INTERNO-1.pdf","RES.-IM-N%C2%B02379-2024-POR-LA-CUAL-SE-ACTUALIZA-LA-CONFORMACION-DEL-COMITE-ETICA-2.pdf","RES.-IM-N%C2%B02552-2024-POR-LA-CUAL-SE-ACTUALIZA-LA-CONFORMACION-DEL-COMITE-PTH.pdf","RES.-IM-N%C2%B02580-2024-POR-LA-CUAL-SE-ACTUALIZA-LA-CONFORMACION-DEL-COMITE-DEL-BUEN-GOBIERNO.pdf","RES.-IM.-N%C2%B0537-2024-POR-LA-CUAL-SE-ACTUALIZA-LA-CONFORMACION-DEL-COMITE-DE-MISION-Y-VISION.pdf","RESOLUCION-IM-N%C2%B03601-25-APROBACION-DE-PCI-V5.0-CON-ANEXO-1.pdf","RES.-IM-N%C2%B02379-2024-POR-LA-CUAL-SE-ACTUALIZA-LA-CONFORMACION-DEL-COMITE-ETICA-1.pdf","RES.-IM-N%C2%B03356-2025-APROBACION-DE-CODIGO-DE-ETICA-V5.0-CON-ANEXO.pdf","RES.-IM-N%C2%B03357-2025-ACUERDOS-Y-COMPROMISOS-ETICOS-VERSION-2.0-CON-ANEXO-1.pdf","RES.-IM-N%C2%B02580-2024-POR-LA-CUAL-SE-ACTUALIZA-LA-CONFORMACION-DEL-COMITE-DEL-BUEN-GOBIERNO-1.pdf","RES.-IM-N%C2%B03355-2025-APROBACION-DE-PBG-V4.0-CON-ANEXO.pdf","RES.-IM-N%C2%B02552-2024-POR-LA-CUAL-SE-ACTUALIZA-LA-CONFORMACION-DEL-COMITE-PTH-2.pdf","RES.-IM-N%C2%B03354-2025-APROBACION-DE-PTH-V3.0-CON-ANEXO.pdf"]},{title:"Control de la Planificación",files:["PLAN-ESTRATEGICO-INSTITUCIONAL-DE-LA-MUNICIPALIDAD-DE-LUQUE-1.pdf","RESOLUCION-IM-N%C2%B0-415-2022-SOBRE-ACTUALIZACION-DEL-PEI-1.pdf","RES.-IM.-N%C2%B0425-2022-POR-LA-CUAL-SE-APRUEBA-EL-POI-CON-ANEXO.pdf","RES-IM-6338-3-21-POR-LA-CUAL-SE-ESTABLECE-LA-MISION-Y-VISION-INSTITUCIONAL.pdf","RES.-IM-N%C2%B02555-2025-APROBACION-DE-LA-CADENA-DE-VALOR-2.0.pdf","RES.-IM-N%C2%B02556-2025-APROBACION-DE-MAPA-DE-PROCESOS-V4.0-CON-ANEXO.pdf","RES.-IM-N%C2%B03473-2025-APROBACION-FORMATO-56-ORGANIGRAMA-ORIENTADO-A-LA-NRM-CON-ANEXO.pdf","RESOLUCION-I.M-N%C2%B0-3366-2024.pdf","RES.-IM-N%C2%B03366-2024-POR-LA-CUAL-SE-APRUEBA-EL-MANUAL-DE-FUNCIONES-CON-PERFILES-DE-CARGO-VERSION-5.0-Y-EL-ORGANIGRAMA-ORGANIZACIONAL-VERSION-3.0.pdf","RES.-IM-N%C2%B02845-2024-POR-LA-CUAL-SE-APRUEBA-LA-POLITICA-DE-ADMINISTRACION-DE-RIESGOS-VERSION-2.0.pdf"]},{title:"Control de la Implementación",files:["RES.-IM-N%C2%B0191-2022-Manual-de-Politicas-Operacionales-de-la-Municipalidad-de-Luque.pdf","RES.-IM-N%C2%B03354-2025-APROBACION-DE-PTH-V3.0-CON-ANEXO.pdf","RES.-IM-N%C2%B03496-2024-POR-LA-CUAL-SE-APRUEBA-EL-PROCEDIMIENTO-CONTROL-DE-INFORMACION-DOCUMENTADA-VERSION-1.0.pdf","RES.-IM-N%C2%B0580-2025-POR-LA-CUAL-SE-APRUEBA-LA-POLITICA-DE-COMUNICACION-VERSION-3.0.pdf","RES.-IM.-N%C2%B04353-2024-QUE-APRUEBA-EL-TABLERO-DE-INDICADORES-VERSION-1.0.pdf"]},{title:"Control de la Evaluación",files:["MATRIZ-DE-EVALUACION-CON-INFORME-DE-SCI-MECIP-ML-2025.pdf","NRM-2024_Municipalidad-de-Luque.pdf","NRM-2025_Municipalidad-de-Luque.pdf"]},{title:"Control para la Mejora",files:["RES.-IM.-N%C2%B04847-2025-ANALISIS-CRITICO-DEL-SCI-CORRESPONDIENTE-AL-PERIODO-2025.pdf","NRM-2025_Municipalidad-de-Luque.pdf"]}],Di=t=>decodeURIComponent(t).replace(/\.pdf$/i,"").replaceAll("-"," ").replaceAll("_"," ").replace(/\s+/g," ").trim();function w({defaultTab:t="ordenanzas",defaultFonacideView:n=!1,defaultNominaView:u=!1,defaultMecipView:p=!1,onBackToHome:h}){const[g,o]=d.useState(t),[b,C]=d.useState(n),[y,A]=d.useState("2024"),[a,l]=d.useState(null),[i,r]=d.useState(u),[f,N]=d.useState("Todos"),[E,c]=d.useState(null),[m,v]=d.useState(null),[q,D]=d.useState(p);d.useEffect(()=>{o(t),v(null)},[t]),d.useEffect(()=>{C(n)},[n]),d.useEffect(()=>{r(u)},[u]),d.useEffect(()=>{D(p)},[p]);const L=s=>{o(s),v(null),C(!1),D(!1);const j=s==="ley5189";if(r(j),j){c(null),window.location.hash="#ley-5189/nomina-salarial-vigente";return}const x={denuncias:"#denuncias-consultas",ordenanzas:"#ordenanzas-municipales",resoluciones:"#resoluciones-municipales",fonacide:"#fonacide",presupuesto:"#presupuesto-general",patip:"#patip",ley5189:"#ley-5189",ley5282:"#ley-5282",ley7089:"#ley-7089"};x[s]&&(window.location.hash=x[s])},da=()=>{o("fonacide"),C(!0),window.location.hash="#fonacide/plan-obras-priorizadas"},[ae,Se]=d.useState(""),[be,_e]=d.useState("Todas"),[ie,Oe]=d.useState(""),[J,Y]=d.useState("todas"),[ye,He]=d.useState("Todas"),[M,Ce]=d.useState(null),[z,ve]=d.useState(null),Ee=[{id:"ord-09-2025",numero:"Ordenanza Municipal Nº 09/2025",numeroCorto:"09/2025",titulo:"Plan de Ordenamiento Urbano y Territorial (POUT)",tituloCompleto:"POR LA CUAL SE ESTABLECE EL PLAN DE ORDENAMIENTO URBANO Y TERRITORIAL DEL MUNICIPIO DE LUQUE",categoria:"Planificación Urbana y Obras",anio:"2025",fileUrl:"./ordenanzas/ordenanza-09-2025-pout.pdf",fileType:"PDF Oficial",fileSize:"42.4 MB",descripcion:"Establece las directrices y normativas del Plan de Ordenamiento Urbano y Territorial (POUT) de Luque, zonificación urbana, coeficientes de edificabilidad y protección de áreas verdes."},{id:"ord-05-2024",numero:"Ordenanza Municipal Nº 05/2024",numeroCorto:"05/2024",titulo:"Reglamento General de Tránsito de la Ciudad de Luque",tituloCompleto:"LA CUAL APRUEBA EL REGLAMENTO GENERAL DE TRANSITO DE LA CIUDAD DE LUQUE",categoria:"Tránsito y Transporte",anio:"2024",fileUrl:"./ordenanzas/ordenanza-05-2024-reglamento-transito.pdf",fileType:"PDF Oficial",fileSize:"394 KB",descripcion:"Aprueba el reglamento general de tránsito de la ciudad de Luque: circulación vial, señalización, estacionamiento medido, sentido de calles y régimen de sanciones."},{id:"ord-06-2024",numero:"Ordenanza Municipal Nº 06/2024",numeroCorto:"06/2024",titulo:"Reglamentación de Comisiones Vecinales",tituloCompleto:"POR LA CUAL SE REGLAMENTA LA CONSTITUCIÓN, FUNCIONAMIENTO Y DURACIÓN DE LAS COMISIONES VECINALES DENTRO DEL MUNICIPIO DE LUQUE",categoria:"Participación Ciudadana",anio:"2024",fileUrl:"./ordenanzas/ordenanza-06-2024-comisiones-vecinales.pdf",fileType:"PDF Oficial",fileSize:"8.5 MB",descripcion:"Reglamenta los requisitos para la asamblea constitutiva, funcionamiento democrático, personería municipal, duración de mandatos y rendición de cuentas de las comisiones vecinales barriales."},{id:"ord-11-2023",numero:"Ordenanza Municipal Nº 11/2023",numeroCorto:"11/2023",titulo:"Plantación y Gestión de Árboles en Veredas",tituloCompleto:"QUE REGLAMENTA LA PLANTACIÓN Y GESTIÓN DE ÁRBOLES EN VEREDAS",categoria:"Medio Ambiente",anio:"2023",fileUrl:"./ordenanzas/ordenanza-11-2023-arbolado-veredas.pdf",fileType:"PDF Oficial",fileSize:"1.8 MB",descripcion:"Normativa ambiental que regula las especies nativas aptas para veredas, distancias mínimas a cordones e infraestructura eléctrica, prohibición de especies destructivas y régimen sancionatorio."},{id:"ord-21-2022",numero:"Ordenanza Municipal Nº 21/2022",numeroCorto:"21/2022",titulo:"Tarifas de Recolección y Disposición Final de Residuos Sólidos",tituloCompleto:"SOBRE REAJUSTE DE TARIFAS POR EL SERVICIO DE RECOLECCIÓN DE TRANSPORTE Y DISPOSICIÓN FINAL DE RESIDUOS SÓLIDOS URBANOS EN LA CIUDAD DE LUQUE",categoria:"Servicios Urbanos",anio:"2022",fileUrl:"./ordenanzas/ordenanza-21-2022-residuos-solidos.pdf",fileType:"PDF Oficial",fileSize:"1.2 MB",descripcion:"Actualiza el esquema tarifario municipal por el servicio de recolección de residuos domiciliarios y comerciales, transporte y tratamiento en disposición final."},{id:"ord-11-2022",numero:"Ordenanza Municipal Nº 11/2022",numeroCorto:"11/2022",titulo:"Regulación de Ruidos Molestos y Vibraciones",tituloCompleto:"POR LA CUAL SE REGULA LA EMISIÓN DE RUIDOS MOLESTOS Y VIBRACIONES EN LA CIUDAD DE LUQUE",categoria:"Medio Ambiente",anio:"2022",fileUrl:"./ordenanzas/ordenanza-11-2022-ruidos-molestos.pdf",fileType:"PDF Oficial",fileSize:"1.5 MB",descripcion:"Fija los decibeles máximos permitidos en zonas residenciales, mixtas e industriales, control acústico nocturno y régimen de sanciones por polución sonora."},{id:"ord-14-2017",numero:"Ordenanza Municipal Nº 14/2017",numeroCorto:"14/2017",titulo:"Sumario Administrativo por Quema Irregular de Basura",tituloCompleto:"POR LA CUAL SE REGLAMENTA EL SUMARIO ADMINISTRATIVO POR QUEMA IRREGULAR DE TODO TIPO DE BASURA",categoria:"Medio Ambiente",anio:"2017",fileUrl:"./ordenanzas/ordenanza-14-2017-quema-basura.pdf",fileType:"PDF Oficial",fileSize:"893 KB",descripcion:"Establece el procedimiento sumarial ante el Juzgado de Faltas y fuertes sanciones económicas contra personas y comercios que quemen basura a cielo abierto."},{id:"ord-03-2017",numero:"Ordenanza Municipal Nº 03/2017",numeroCorto:"03/2017",titulo:"Modificación del Art. 10 de la Ordenanza 15/2013 (Combustibles)",tituloCompleto:"MODIFICACIÓN PARCIAL Y AMPLIACIÓN DEL ART. 10 DE LA ORDENANZA 15/2013",categoria:"Comercio y Seguridad",anio:"2017",fileUrl:"./ordenanzas/ordenanza-03-2017-modificacion-combustibles.jpeg",fileType:"Escaneo Oficial (JPG)",fileSize:"299 KB",descripcion:"Modifica y amplía las distancias y condiciones técnicas de seguridad requeridas para la habilitación de nuevas estaciones de servicios y expendio de combustibles."},{id:"ord-20-2016",numero:"Ordenanza Municipal Nº 20/2016",numeroCorto:"20/2016",titulo:"Protección del Arbolado y Prohibición de Tala sin Permiso",tituloCompleto:"PROTECCIÓN DEL ARBOLADO DEL MUNICIPIO DE LUQUE",categoria:"Medio Ambiente",anio:"2016",fileUrl:"./ordenanzas/ordenanza-20-2016-proteccion-arbolado.pdf",fileType:"PDF Oficial",fileSize:"2.5 MB",descripcion:"Protege el patrimonio arbóreo del municipio de Luque, prohibiendo la tala, poda severa o eliminación de árboles en áreas públicas o privadas sin autorización previa."},{id:"ord-13-2016",numero:"Ordenanza Municipal Nº 13/2016",numeroCorto:"13/2016",titulo:"Regulación de Descargas de Efluentes Líquidos a Cursos Hídricos",tituloCompleto:"REGULACIÓN DE CONTAMINANTES ATRIBUIDOS A LAS DESCARGAS DE RESIDUOS LÍQUIDOS A CUERPOS DE AGUA SUPERFICIALES, RED DE ALCANTARILLADO E INFILTRACIÓN DE TERRENO",categoria:"Medio Ambiente",anio:"2016",fileUrl:"./ordenanzas/ordenanza-13-2016-residuos-liquidos-aguas.pdf",fileType:"PDF Oficial",fileSize:"1.6 MB",descripcion:"Control de parámetros fisicoquímicos y prohibición de descarga de contaminantes a arroyos, cuencas hídricas del municipio, alcantarillado sanitario e infiltración."},{id:"ord-52-2014",numero:"Ordenanza Municipal N° 52/2014",numeroCorto:"52/2014",titulo:"Sistema de Prevención y Atención de Emergencias y Desastres",tituloCompleto:"SISTEMA DE PREVENCIÓN Y ATENCIÓN DE EMERGENCIAS Y DESASTRES DE LA CIUDAD DE LUQUE",categoria:"Gestión de Riesgos",anio:"2014",fileUrl:"./ordenanzas/ordenanza-52-2014-sistema-emergencias.pdf",fileType:"PDF Oficial",fileSize:"746 KB",descripcion:"Marco institucional de contingencia, comités de emergencia barriales y coordinación comunal con Bomberos Voluntarios y Cruz Roja ante desastres naturales."},{id:"ord-28-2013",numero:"Ordenanza Municipal Nº 28/2013",numeroCorto:"28/2013",titulo:"Desinfección Obligatoria de Comercios, Industrias y Transporte",tituloCompleto:"SOBRE DESINFECCIÓN DE LOCALES COMERCIALES, INDUSTRIALES, PROFESIONALES, VEHICULOS DE SERVICIO DE TRANSPORTE PÚBLICO DE PASAJEROS Y LOCALES DE ESPECTACULOS PÚBLICOS",categoria:"Salubridad e Higiene",anio:"2013",fileUrl:"./ordenanzas/ordenanza-28-2013-desinfeccion-locales.jpg",fileType:"Escaneo Oficial (JPG)",fileSize:"320 KB",descripcion:"Obligatoriedad de desinfección, fumigación y desratización periódica en locales comerciales, colectivos del transporte público y sitios de concurrencia masiva."},{id:"ord-20-2013",numero:"Ordenanza Municipal Nº 20/2013",numeroCorto:"20/2013",titulo:"Regulación del Funcionamiento de Gomerías en Luque",tituloCompleto:"FUNCIONAMIENTO DE LAS GOMERIAS EN LA CIUDAD DE LUQUE",categoria:"Comercio y Seguridad",anio:"2013",fileUrl:"./ordenanzas/ordenanza-20-2013-gomerias.jpg",fileType:"Escaneo Oficial (JPG)",fileSize:"307 KB",descripcion:"Normas sanitarias de acopio techado de cubiertas en gomerías para prevenir criaderos de vectores del dengue y condiciones de seguridad laboral en talleres."},{id:"ord-15-2013",numero:"Ordenanza Municipal Nº 15/2013",numeroCorto:"15/2013",titulo:"Implantación y Habilitación de Estaciones de Servicios",tituloCompleto:"QUE REGLAMENTA LA IMPLANTACIÓN, INSTRALACIÓN Y HABILITACIÓN DE LOS LOCALES DESTINADOS A LA PROVISIÓN,MANIPULEO, ALMACENAMIENTO Y COMERCIALIZACIÓN DE COMBUSTIBLES LÍQUIDOS Y/O GASEOSOS, LUBRICANTES Y ADITIVOS",categoria:"Comercio y Seguridad",anio:"2013",fileUrl:"./ordenanzas/ordenanza-15-2013-estaciones-combustibles.pdf",fileType:"PDF Oficial",fileSize:"3.9 MB",descripcion:"Reglamenta la localización, almacenamiento, medidas contra incendios y manipuleo de hidrocarburos, lubricantes y gases inflamables."},{id:"ord-17-2003",numero:"Ordenanza Municipal Nº 17/2003",numeroCorto:"17/2003",titulo:"Concesión y Servicios del Transporte Público de Pasajeros",tituloCompleto:"POR LA CUAL SE REGLAMENTA LA CONCESIÓN,EXPLOTACIÓN, PRESTACIÓN DE SERVICIOS Y CANCELACIÓN DE ITINERARIOS DEL TRANSPORTE PÚBLICO DE PASAJERPS, EN LA JURISDICCIÓN DE LA CIUDAD DE LUQUE",categoria:"Tránsito y Transporte",anio:"2003",fileUrl:"./ordenanzas/ordenanza-17-2003-transporte-publico.pdf",fileType:"PDF Oficial",fileSize:"8.8 MB",descripcion:"Reglamentación del sistema de transporte colectivo de pasajeros dentro de la jurisdicción municipal: itinerarios, pliegos, inspección vehicular y sanciones."},{id:"ord-08-1993",numero:"Ordenanza Municipal Nº 08/93",numeroCorto:"08/93",titulo:"Reglamento de la Actividad Edilicia de la Ciudad de Luque",tituloCompleto:"POR LA CUAL SE REGLAMENTA LA ACTIVIDAD EDILICIA DE LA CIUDAD DE LUQUE Y SE ESTABLECE NORMAS TÉCNICAS DE SEGURIDAD, CONFORT, FUNCIONALIDAD Y ESTÉTICA",categoria:"Planificación Urbana y Obras",anio:"1993",fileUrl:"./ordenanzas/ordenanza-08-1993-actividad-edilicia.pdf",fileType:"PDF Oficial",fileSize:"1.7 MB",descripcion:"Código edilicio fundacional: normas técnicas de seguridad de estructuras, retiros de fachada, ventilación, prevención contra siniestros y condiciones de habitabilidad."}],ua=["Todas","Medio Ambiente","Tránsito y Transporte","Planificación Urbana y Obras","Comercio y Seguridad","Servicios Urbanos","Salubridad e Higiene","Participación Ciudadana","Gestión de Riesgos"],Je=d.useMemo(()=>Ee.filter(s=>{if(!(be==="Todas"||s.categoria===be))return!1;if(!ae.trim())return!0;const x=ae.toLowerCase();return s.numero.toLowerCase().includes(x)||s.numeroCorto.toLowerCase().includes(x)||s.titulo.toLowerCase().includes(x)||s.tituloCompleto.toLowerCase().includes(x)||s.categoria.toLowerCase().includes(x)||s.anio.toLowerCase().includes(x)||s.descripcion.toLowerCase().includes(x)}),[Ee,ae,be]),_=[{id:"res-128-2026",numero:"Res. I.M. Nº 128/2026",numeroCorto:"128/2026",titulo:"Plan Operativo de Emergencia Vial, Bacheo y Asfaltado en Barrios",tituloCompleto:"POR LA CUAL SE DISPONE LA EJECUCIÓN DEL PLAN OPERATIVO DE EMERGENCIA VIAL, BACHEO Y ASFALTADO EN COMPAÑÍAS Y BARRIOS DE LA CIUDAD DE LUQUE",categoria:"Obras y Vialidad",ejercicio:"2026",anio:"2026",tipo:"Administrativa",fileUrl:"./resoluciones/compendio-resoluciones-2026.pdf",fileType:"PDF Oficial",fileSize:"3.2 MB",fecha:"15 de Enero de 2026",dependencia:"Dirección de Obras Públicas y Servicios",descripcion:"Dispone la intervención prioritaria de bacheo, recapado y canalización pluvial en los tramos críticos de las compañías Tarumandy, Maramburé, Mora Cué e Itapuamí."},{id:"res-85-2026",numero:"Res. I.M. Nº 85/2026",numeroCorto:"85/2026",titulo:"Calendario Oficial de Ferias Agropecuarias y Artesanales 2026",tituloCompleto:"POR LA CUAL SE AUTORIZA Y CALENDARIZA LA REALIZACIÓN DE FERIAS AGROPECUARIAS, GASTRONÓMICAS Y ARTESANALES DE LA CIUDAD DE LUQUE PARA EL EJERCICIO 2026",categoria:"Comercio y Desarrollo",ejercicio:"2026",anio:"2026",tipo:"Administrativa",fileUrl:"./resoluciones/compendio-resoluciones-2026.pdf",fileType:"PDF Oficial",fileSize:"3.2 MB",fecha:"28 de Enero de 2026",dependencia:"Dirección de Bienestar Social y Desarrollo Productivo",descripcion:"Habilita las plazas centrales de Luque para las ferias de productores locales, orfebres filigraneros y artesanos con exoneración temporal de aranceles de ocupación."},{id:"res-42-2026",numero:"Res. I.M. Nº 42/2026",numeroCorto:"42/2026",titulo:"Actualización de Tasas y Aranceles de Registro y Rodados 2026",tituloCompleto:"POR LA CUAL SE REGLAMENTAN LAS TASAS Y ARANCELES PARA LA RENOVACIÓN Y EXPEDICIÓN DE LICENCIAS DE CONDUCIR Y HABILITACIÓN VEHICULAR OPACI 2026",categoria:"Tránsito y Seguridad",ejercicio:"2026",anio:"2026",tipo:"Administrativa",fileUrl:"./resoluciones/compendio-resoluciones-2026.pdf",fileType:"PDF Oficial",fileSize:"3.2 MB",fecha:"10 de Enero de 2026",dependencia:"Dirección de Tránsito y Seguridad Vial",descripcion:"Fija el esquema unificado de aranceles comunales y trámites digitales para licencias de conducir unificadas y habilitaciones de rodados para el periodo 2026."},{id:"res-15-2026",numero:"Res. I.M. Nº 15/2026",numeroCorto:"15/2026",titulo:"Convocatoria y Renovación de Comisiones Vecinales de Fomento 2026",tituloCompleto:"POR LA CUAL SE CONVOCA AL PROCESO ELECTORAL Y RENOVACIÓN DE AUTORIDADES DE LAS COMISIONES VECINALES DE FOMENTO DE LOS BARRIOS Y COMPAÑÍAS DE LUQUE",categoria:"Participación Ciudadana",ejercicio:"2026",anio:"2026",tipo:"Administrativa",fileUrl:"./resoluciones/compendio-resoluciones-2026.pdf",fileType:"PDF Oficial",fileSize:"3.2 MB",fecha:"05 de Enero de 2026",dependencia:"Dirección de Participación Ciudadana y Comisiones Vecinales",descripcion:"Establece el cronograma anual de asambleas ordinarias y reconocimiento oficial de nuevas comisiones vecinales barriales en Luque."},{id:"res-06-2024-2026",numero:"Res. I.M. Nº 06/2024-2026",numeroCorto:"06/2024-2026",titulo:"Designación del Administrador del Contrato de Procesos Licitatorios 2024–2026",tituloCompleto:"POR LA QUE SE DESIGNA AL ADMINISTRADOR DEL CONTRATO DE LOS PROCESOS DE LICITACIÓN DE LA MUNICIPALIDAD DE LUQUE PARA LOS PROCESOS DE LOS AÑOS 2024, 2025 Y 2026",categoria:"Contrataciones Públicas",ejercicio:"2026",anio:"2024–2026",tipo:"Administrativa",fileUrl:"./resoluciones/resolucion-06-2024-administrador-contratos.pdf",fileType:"PDF Oficial",fileSize:"674 KB",fecha:"Vigencia Plurianual 2024-2026",dependencia:"Unidad Operativa de Contrataciones (UOC)",descripcion:"Designa formalmente a las dependencias solicitantes y administradores contractuales que supervisarán la ejecución de las licitaciones públicas de la Comuna durante el trienio 2024-2026."},{id:"res-1450-2025",numero:"Res. I.M. Nº 1.450/2025",numeroCorto:"1450/2025",titulo:"Adjudicación de Licitación para Desagüe Pluvial y Canalización Barrio Bella Vista",tituloCompleto:"POR LA CUAL SE ADJUDICA LA LICITACIÓN PÚBLICA NACIONAL PARA LA CONSTRUCCIÓN DE DESAGÜE PLUVIAL, BADENES Y CANALIZACIÓN EN EL BARRIO BELLA VISTA DE LUQUE",categoria:"Obras y Vialidad",ejercicio:"2025",anio:"2025",tipo:"Administrativa",fileUrl:"./resoluciones/compendio-resoluciones-2025.pdf",fileType:"PDF Oficial",fileSize:"2.6 MB",fecha:"18 de Noviembre de 2025",dependencia:"Dirección de Obras Públicas",descripcion:"Adjudica las obras de infraestructura hidráulica y desagüe pluvial para evitar anegamientos en Bella Vista y zonas aledañas del casco urbano."},{id:"res-1120-2025",numero:"Res. I.M. Nº 1.120/2025",numeroCorto:"1120/2025",titulo:"Convenio de Cooperación Interinstitucional MOPC – Municipalidad de Luque",tituloCompleto:"POR LA CUAL SE APRUEBA EL CONVENIO DE COOPERACIÓN TÉCNICA E INFRAESTRUCTURA VIAL ENTRE EL MINISTERIO DE OBRAS PÚBLICAS Y COMUNICACIONES Y EL MUNICIPIO DE LUQUE",categoria:"Convenios y Obras",ejercicio:"2025",anio:"2025",tipo:"Administrativa",fileUrl:"./resoluciones/resolucion-03-2024-contrataciones.pdf",fileType:"PDF Oficial",fileSize:"8.6 MB",fecha:"24 de Septiembre de 2025",dependencia:"Secretaría General / Intendencia",descripcion:"Convenio interinstitucional para la pavimentación asfáltica de accesos estratégicos interurbanos y coordinación de maquinaria pesada."},{id:"res-890-2025",numero:"Res. I.M. Nº 890/2025",numeroCorto:"890/2025",titulo:"Declaración de Interés Municipal al Festival Internacional del Arpa y de la Filigrana",tituloCompleto:"POR LA CUAL SE DECLARA DE INTERÉS MUNICIPAL, CULTURAL Y ARTÍSTICO LA EDICIÓN 2025 DEL FESTIVAL INTERNACIONAL DEL ARPA Y DE LA FILIGRANA DE LUQUE",categoria:"Cultura y Turismo",ejercicio:"2025",anio:"2025",tipo:"Administrativa",fileUrl:"./resoluciones/compendio-resoluciones-2025.pdf",fileType:"PDF Oficial",fileSize:"2.6 MB",fecha:"12 de Agosto de 2025",dependencia:"Dirección de Cultura y Turismo",descripcion:"Apoyo logístico, patrimonial y financiero comunal para la preservación de la música folclórica en arpa paraguaya y la artesanía en filigrana luqueña."},{id:"res-630-2025",numero:"Res. I.M. Nº 630/2025",numeroCorto:"630/2025",titulo:"Aprobación del Balance de Ingresos y Egresos del Primer Semestre 2025",tituloCompleto:"POR LA CUAL SE APRUEBA EL INFORME DE GESTIÓN FINANCIERA, EJECUCIÓN PRESUPUESTARIA DE INGRESOS Y EGRESOS DEL PRIMER SEMESTRE 2025",categoria:"Hacienda y Presupuesto",ejercicio:"2025",anio:"2025",tipo:"Administrativa",fileUrl:"./resoluciones/ejecucion-ingresos-cuatrimestre.pdf",fileType:"PDF Oficial",fileSize:"211 KB",fecha:"15 de Julio de 2025",dependencia:"Dirección de Administración y Finanzas",descripcion:"Rendición de cuentas financiera y fiscal remitida a la Junta Municipal y a la Contraloría General de la República."},{id:"res-04-2024-2025",numero:"Res. I.M. Nº 04/2024-2025",numeroCorto:"04/2024-2025",titulo:"Aprobación del Plan Anual de Contrataciones (PAC-Prioritario)",tituloCompleto:"POR LA QUE SE APRUEBA EL PLAN ANUAL DE CONTRATACIONES (PAC-PRIORITARIO) DE LICITACIÓN DE MENOR CUANTÍA Y LA LICITACIÓN PÚBLICA Y CONTRATACIÓN POR EXCEPCIÓN DE LA MUNICIPALIDAD DE LUQUE",categoria:"Contrataciones Públicas",ejercicio:"2025",anio:"2024–2025",tipo:"Administrativa",fileUrl:"./resoluciones/resolucion-04-2024-pac.pdf",fileType:"PDF Oficial",fileSize:"749 KB",fecha:"Aprobación PAC Municipal",dependencia:"Unidad Operativa de Contrataciones (UOC)",descripcion:"Marco anual de adquisición de bienes, insumos hospitalarios, obras viales y servicios generales bajo la Ley de Suministro Público."},{id:"res-02-2024-2025",numero:"Res. I.M. Nº 02/2024-2025",numeroCorto:"02/2024-2025",titulo:"Constitución de la Comisión de Suministro Público para Procesos Licitatorios",tituloCompleto:"POR LA QUE SE CONSTITUYE LA COMISIÓN DE SUMINISTRO PÚBLICO DE LA MUNICIPALIDAD DE LUQUE, PARA LOS PROCESOS DE LICITACIONES",categoria:"Contrataciones Públicas",ejercicio:"2025",anio:"2024–2025",tipo:"Administrativa",fileUrl:"./resoluciones/resolucion-02-2024-comision-suministros.pdf",fileType:"PDF Oficial",fileSize:"1.08 MB",fecha:"Conformación de Comisión",dependencia:"Intendencia Municipal / Asesoría Jurídica",descripcion:"Designa a los miembros titulares y suplentes encargados de garantizar la transparencia en los llamados licitatorios municipales."},{id:"res-03-2024-2025",numero:"Res. I.M. Nº 03/2024-2025",numeroCorto:"03/2024-2025",titulo:"Reglamentación de Actos Administrativos en Base a la Ley Nº 7021/2023",tituloCompleto:"POR LA QUE SE REGLAMENTA LOS ACTOS ADMINISTRATIVOS EN BASE A LA LEY Nº 7021/2023 Y DECRETOS PARLAMENTARIOS DE CONTRATACIONES PÚBLICAS",categoria:"Contrataciones Públicas",ejercicio:"2025",anio:"2024–2025",tipo:"Administrativa",fileUrl:"./resoluciones/resolucion-03-2024-contrataciones.pdf",fileType:"PDF Oficial",fileSize:"8.59 MB",fecha:"Reglamentación Normativa",dependencia:"Dirección General de Asesoría Jurídica",descripcion:"Adecuación de toda la estructura de compras de la Comuna de Luque a la nueva Ley de Suministro y Compras Públicas de la República del Paraguay."},{id:"res-331-2024-2025",numero:"Res. I.M. Nº 331/2024-2025",numeroCorto:"331/2024-2025",titulo:'Reconocimiento de la Comisión Vecinal de Fomento "Las Residentas"',tituloCompleto:'POR LA CUAL SE RECONOCE A LA COMISIÓN VECINAL DE FOMENTO DENOMINADA "LAS RESIDENTAS" UBICADA EN LA 1º COMPAÑÍA CAMPO GRANDE DE LA JURISDICCIÓN DE LUQUE',categoria:"Participación Ciudadana",ejercicio:"2025",anio:"2024–2025",tipo:"Administrativa",fileUrl:"./resoluciones/resolucion-331-2024-las-residentas.pdf",fileType:"PDF Oficial",fileSize:"655 KB",fecha:"Reconocimiento Comunal",dependencia:"Dirección de Participación Ciudadana",descripcion:"Otorga personería vecinal municipal para canalizar pedidos barriales, empedrados y plazas en la 1ª Compañía Campo Grande."},{id:"res-altas-bajas-2026",numero:"Resolución Ley 7089/23 – Ejercicio 2026",numeroCorto:"Altas y Bajas 2026",titulo:"Altas y Bajas – Resoluciones Ejercicio 2026 (Ley 7089/23)",tituloCompleto:"RESOLUCIONES Y REGISTRO OFICIAL DE ALTAS Y BAJAS DE LA MUNICIPALIDAD DE LUQUE CORRESPONDIENTE AL EJERCICIO FISCAL 2026 EN CUMPLIMIENTO DEL RÉGIMEN DE CONFLICTO DE INTERESES",categoria:"Ley 7089/23 Altas y Bajas",ejercicio:"2026",anio:"2026",tipo:"Especial",fileUrl:"./resoluciones/altas-y-bajas-2026-ley-7089.pdf",fileType:"PDF Oficial Firmado",fileSize:"3.2 MB",fecha:"Ejercicio Fiscal 2026",dependencia:"Dirección de Gestión y Desarrollo de las Personas",descripcion:"Nómina oficial y compendio escaneado de resoluciones de designación (altas) y ceses de funciones (bajas) de directores y funcionarios de confianza de la Comuna de Luque conforme a la Ley 7089/23."},{id:"res-altas-bajas-2025",numero:"Resolución Ley 7089/23 – Ejercicio 2025",numeroCorto:"Altas y Bajas 2025",titulo:"Altas y Bajas – Resoluciones Ejercicio 2025 (Ley 7089/23)",tituloCompleto:"RESOLUCIONES Y REGISTRO OFICIAL DE ALTAS Y BAJAS DE LA MUNICIPALIDAD DE LUQUE CORRESPONDIENTE AL EJERCICIO FISCAL 2025 EN CUMPLIMIENTO DEL RÉGIMEN DE CONFLICTO DE INTERESES",categoria:"Ley 7089/23 Altas y Bajas",ejercicio:"2025",anio:"2025",tipo:"Especial",fileUrl:"./resoluciones/altas-y-bajas-2025-ley-7089.pdf",fileType:"PDF Oficial Firmado",fileSize:"2.6 MB",fecha:"Ejercicio Fiscal 2025",dependencia:"Dirección de Gestión y Desarrollo de las Personas",descripcion:"Compendio consolidado con firmas y sellos institucionales de los actos administrativos de altas y bajas del personal superior municipal durante el ejercicio 2025."},{id:"res-organigrama-3366",numero:"Res. I.M. Nº 3366/2024-2025",numeroCorto:"3366/2024-2025",titulo:"Aprobación del Organigrama y Estructura Organizacional Comunal",tituloCompleto:"POR LA CUAL SE ESTABLECE EL ORGANIGRAMA GENERAL Y MANUAL DE FUNCIONES DE DIRECCIONES Y DEPARTAMENTOS DE LA MUNICIPALIDAD DE LUQUE",categoria:"Ley 7089/23 Altas y Bajas",ejercicio:"2025",anio:"2024–2025",tipo:"Especial",fileUrl:"./resoluciones/resolucion-3366-2024-organigrama.pdf",fileType:"PDF Oficial",fileSize:"782 KB",fecha:"Estructura Vigente",dependencia:"Gabinete Municipal",descripcion:"Disposición fundamental que delimita las líneas jerárquicas, atribuciones y cargos de dirección y jefaturas del Gobierno Municipal de Luque."}],ma=["Todas","Contrataciones Públicas","Obras y Vialidad","Ley 7089/23 Altas y Bajas","Participación Ciudadana","Tránsito y Seguridad","Comercio y Desarrollo","Hacienda y Presupuesto","Cultura y Turismo"],Ye=d.useMemo(()=>_.filter(s=>{if(J==="2026"&&s.ejercicio!=="2026"||J==="2025"&&s.ejercicio!=="2025"||J==="ley7089"&&s.tipo!=="Especial"||ye!=="Todas"&&s.categoria!==ye)return!1;if(!ie.trim())return!0;const j=ie.toLowerCase();return s.numero.toLowerCase().includes(j)||s.numeroCorto.toLowerCase().includes(j)||s.titulo.toLowerCase().includes(j)||s.tituloCompleto.toLowerCase().includes(j)||s.categoria.toLowerCase().includes(j)||s.ejercicio.toLowerCase().includes(j)||s.descripcion.toLowerCase().includes(j)}),[_,J,ye,ie]),$e=([s,j,x],S,$)=>x?e.jsxs("a",{href:j,className:"ley5282-document-button",onClick:()=>L(x),children:[e.jsx(oe,{size:18,"aria-hidden":"true"}),e.jsx("span",{children:s}),e.jsx(X,{size:16,style:{transform:"rotate(180deg)"},"aria-hidden":"true"})]},S):j?e.jsxs("button",{type:"button",className:"ley5282-document-button",onClick:()=>v({title:s,url:j,group:$}),children:[e.jsx(R,{size:18,"aria-hidden":"true"}),e.jsx("span",{children:s}),e.jsx(T,{size:17,"aria-hidden":"true"})]},S):e.jsxs("button",{type:"button",className:"ley5282-document-button ley5189-document-disabled",disabled:!0,title:"Documento aún no publicado en origen",children:[e.jsx(R,{size:18,"aria-hidden":"true"}),e.jsx("span",{children:s})]},S),Re=({titleId:s,eyebrow:j,heading:x,lead:S,items:$})=>e.jsxs("section",{className:"ley5282-documents","aria-labelledby":s,children:[e.jsx("div",{className:"ley5282-documents-heading ley5189-documents-heading",children:e.jsxs("div",{children:[e.jsx("span",{className:"eyebrow-accent",children:j}),e.jsx("h3",{id:s,children:x}),e.jsx("p",{className:"ley5189-incisos-lead",children:S})]})}),e.jsx("div",{className:"ley5282-documents-groups",children:$.map(O=>{const ue=O.subgroups?O.subgroups.reduce((B,me)=>B+me.documents.length,0):O.documents?.length||0;return e.jsxs("details",{className:"ley5282-document-group",children:[e.jsxs("summary",{children:[e.jsx("span",{children:O.title}),e.jsx("small",{children:ue>0?`${ue} documento${ue!==1?"s":""}`:"Sin archivos cargados"})]}),O.subgroups?e.jsx("div",{className:"ley5189-subgroups",children:O.subgroups.map(B=>e.jsxs("div",{className:"ley5189-subgroup",children:[e.jsx("h4",{className:"ley5189-subgroup-title",children:B.title}),e.jsx("div",{className:`ley5282-document-list${B.columns===4?" ley5189-document-list-4":""}`,children:B.documents.map((me,pa)=>$e(me,`${O.id}-${B.title}-${pa}`,`${O.title} · ${B.title}`))})]},`${O.id}-${B.title}`))}):O.documents&&O.documents.length>0?e.jsx("div",{className:"ley5282-document-list",children:O.documents.map((B,me)=>$e(B,`${O.id}-${me}`,O.title))}):e.jsx("p",{className:"ley5189-empty-note",children:"Sin documentos cargados en este inciso."})]},O.id)})})]}),De=s=>m&&e.jsx("div",{className:"resolucion-modal-backdrop",role:"dialog","aria-modal":"true","aria-labelledby":s,onClick:j=>{j.target===j.currentTarget&&v(null)},children:e.jsxs("div",{className:"resolucion-modal-container gestion-detail-modal",children:[e.jsxs("div",{className:"resolucion-modal-header",children:[e.jsxs("div",{children:[e.jsx("span",{className:"document-category-badge",children:m.group}),e.jsx("h3",{id:s,children:m.title})]}),e.jsx("button",{type:"button",className:"resolucion-modal-close",onClick:()=>v(null),"aria-label":"Cerrar visor PDF",children:e.jsx(k,{size:20})})]}),e.jsx("div",{className:"gestion-pdf-viewer-frame",children:e.jsx("iframe",{src:m.url,title:m.title,style:{width:"100%",height:"500px",border:0,display:"block"}})}),e.jsxs("div",{className:"ley5282-modal-actions",children:[e.jsxs("button",{type:"button",className:"btn btn-outline-dark",onClick:()=>v(null),children:[e.jsx(X,{size:15}),e.jsx("span",{children:"Volver al listado"})]}),e.jsxs("a",{href:m.url,download:!0,className:"btn btn-navy",children:[e.jsx(I,{size:15}),e.jsx("span",{children:"Descargar PDF"})]})]})]})});return e.jsxs("div",{className:"subpage-view",children:[e.jsx(H,{eyebrow:"GOBIERNO ABIERTO Y RENDICIÓN DE CUENTAS",title:"Portal de Transparencia",subtitle:"Acceso irrestricto a los documentos oficiales de la Municipalidad de Luque en cumplimiento de las Leyes 5282/14, 5189/14, 7089/23 y FONACIDE.",category:"Transparencia",badge:"Ley 5282 / 2014",onBackToHome:h}),e.jsx("section",{className:"section-pad",children:e.jsxs("div",{className:"container",children:[e.jsxs("div",{className:"transparency-tabs-grid",role:"tablist",children:[e.jsxs("button",{className:`trans-tab-card ${g==="denuncias"?"active":""}`,onClick:()=>L("denuncias"),role:"tab",children:[e.jsx(Ne,{size:20}),e.jsx("span",{children:"Denuncias o Consultas"})]}),e.jsxs("button",{className:`trans-tab-card ${g==="ordenanzas"?"active":""}`,onClick:()=>L("ordenanzas"),role:"tab",children:[e.jsx(R,{size:20}),e.jsx("span",{children:"Ordenanzas Municipales"})]}),e.jsxs("button",{className:`trans-tab-card ${g==="resoluciones"?"active":""}`,onClick:()=>L("resoluciones"),role:"tab",children:[e.jsx(Ze,{size:20}),e.jsx("span",{children:"Resoluciones Municipales"})]}),e.jsxs("button",{className:`trans-tab-card ${g==="fonacide"?"active":""}`,onClick:()=>L("fonacide"),role:"tab",children:[e.jsx(Le,{size:20}),e.jsx("span",{children:"Consejo del FONACIDE"})]}),e.jsxs("button",{className:`trans-tab-card ${g==="presupuesto"?"active":""}`,onClick:()=>L("presupuesto"),role:"tab",children:[e.jsx(Sa,{size:20}),e.jsx("span",{children:"Presupuesto General"})]}),e.jsxs("button",{className:`trans-tab-card ${g==="patip"?"active":""}`,onClick:()=>L("patip"),role:"tab",children:[e.jsx(Z,{size:20}),e.jsx("span",{children:"PATIP (Plan de Integridad)"})]}),e.jsxs("button",{className:`trans-tab-card ${g==="ley5189"?"active":""}`,onClick:()=>L("ley5189"),role:"tab",children:[e.jsx(le,{size:20}),e.jsx("span",{children:"Ley 5189/14 (Salarios)"})]}),e.jsxs("button",{className:`trans-tab-card ${g==="ley5282"?"active":""}`,onClick:()=>L("ley5282"),role:"tab",children:[e.jsx(oe,{size:20}),e.jsx("span",{children:"Ley 5282/14 (Información)"})]}),e.jsxs("button",{className:`trans-tab-card ${g==="ley7089"?"active":""}`,onClick:()=>L("ley7089"),role:"tab",children:[e.jsx(We,{size:20}),e.jsx("span",{children:"Ley 7089/23 (Conflicto)"})]})]}),e.jsxs("div",{className:"trans-content-area",children:[g==="denuncias"&&e.jsxs("div",{className:"trans-panel",children:[e.jsxs("div",{className:"section-header-compact",children:[e.jsx("span",{className:"eyebrow-accent",children:"CANAL CIUDADANO DIRECTO"}),e.jsx("h2",{children:"Denuncias, Reclamos y Consultas"}),e.jsx("p",{children:"Elegí el medio que te resulte más cómodo para comunicarte con la Municipalidad:"})]}),e.jsxs("div",{className:"contact-boxes-grid",children:[e.jsxs("a",{href:"https://anterior.luque.gov.py/formulario-transparencia/",target:"_blank",rel:"noopener noreferrer",className:"contact-box contact-box-link",children:[e.jsx("div",{className:"contact-box-icon",children:e.jsx(R,{size:22})}),e.jsxs("div",{className:"contact-box-content",children:[e.jsx("b",{children:"Formulario en línea"}),e.jsx("small",{children:"Denuncias o consultas a la Municipalidad"}),e.jsx("span",{className:"contact-link-action",children:"Abrir formulario ↗"})]})]}),e.jsxs("a",{href:"tel:+59521642215",className:"contact-box contact-box-link",children:[e.jsx("div",{className:"contact-box-icon",children:e.jsx(ce,{size:22})}),e.jsxs("div",{className:"contact-box-content",children:[e.jsx("b",{children:"Por teléfono"}),e.jsx("small",{children:"+59521 642-215 int. 161"}),e.jsx("small",{children:"Lunes a viernes de 07:00 a 13:00 hs | Sábados de 07:00 a 11:00 hs"}),e.jsx("span",{className:"contact-link-action",children:"Llamar a la central ↗"})]})]}),e.jsxs("div",{className:"contact-box",children:[e.jsx("div",{className:"contact-box-icon",children:e.jsx(F,{size:22})}),e.jsxs("div",{className:"contact-box-content",children:[e.jsx("b",{children:"En persona"}),e.jsx("small",{children:"Avda. Guillermo Leoz esq. Pasaje Santa Catalina, Luque"})]})]}),e.jsxs("a",{href:"https://informacionpublica.paraguay.gov.py/",target:"_blank",rel:"noopener noreferrer",className:"contact-box contact-box-link",children:[e.jsx("div",{className:"contact-box-icon",children:e.jsx(R,{size:22})}),e.jsxs("div",{className:"contact-box-content",children:[e.jsx("b",{children:"Solicitud de información pública"}),e.jsx("small",{children:"Portal Unificado de Información Pública (Ley 5282/2014)"}),e.jsx("span",{className:"contact-link-action",children:"Ir al portal ↗"})]})]}),e.jsxs("a",{href:"https://anterior.luque.gov.py/denuncia-codeni/",target:"_blank",rel:"noopener noreferrer",className:"contact-box contact-box-link",children:[e.jsx("div",{className:"contact-box-icon",children:e.jsx(Ne,{size:22})}),e.jsxs("div",{className:"contact-box-content",children:[e.jsx("b",{children:"Denuncias a la CODENI"}),e.jsx("small",{children:"Abuso, acoso, maltrato o bullying contra niños, niñas y adolescentes"}),e.jsx("span",{className:"contact-link-action",children:"Abrir formulario de CODENI ↗"})]})]})]})]}),g==="ordenanzas"&&e.jsxs("div",{className:"trans-panel",children:[e.jsxs("div",{className:"section-header-compact",children:[e.jsx("span",{className:"eyebrow-accent",children:"MARCO NORMATIVO VIGENTE · JUNTA MUNICIPAL E INTENDENCIA"}),e.jsx("h2",{children:"Ordenanzas Municipales de la Ciudad de Luque"}),e.jsx("p",{children:"Compendio oficial digitalizado de ordenanzas sancionadas por la Honorable Junta Municipal y promulgadas por la Intendencia Municipal de Luque. Disponibles para consulta pública, lectura directa y descarga libre en cumplimiento de la Ley 5282/2014."})]}),e.jsxs("div",{className:"ordenanzas-stats-banner",children:[e.jsxs("div",{className:"ord-stat-item",children:[e.jsx(Qe,{size:22,className:"ord-stat-icon"}),e.jsxs("div",{children:[e.jsx("strong",{children:"16 Ordenanzas Digitalizadas"}),e.jsx("span",{children:"Disponibles en PDF y alta resolución"})]})]}),e.jsxs("div",{className:"ord-stat-item",children:[e.jsx(Z,{size:22,className:"ord-stat-icon"}),e.jsxs("div",{children:[e.jsx("strong",{children:"Validez Jurídica Oficial"}),e.jsx("span",{children:"Documentos con firma y promulgación comunal"})]})]}),e.jsxs("div",{className:"ord-stat-item",children:[e.jsx(oe,{size:22,className:"ord-stat-icon"}),e.jsxs("div",{children:[e.jsx("strong",{children:"Repositorio Local Directo"}),e.jsx("span",{children:"Visualización y descarga dentro del portal municipal"})]})]})]}),e.jsx("div",{className:"barrios-search-filter-wrap",style:{marginBottom:"1.75rem"},children:e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"1rem",width:"100%"},children:[e.jsxs("div",{className:"search-field",style:{flex:"1 1 320px",maxWidth:"440px"},children:[e.jsx(U,{size:18,className:"search-field-icon"}),e.jsx("input",{type:"text",value:ae,onChange:s=>Se(s.target.value),placeholder:"Buscar por n° de ordenanza, año, materia o palabra clave...","aria-label":"Buscar ordenanza municipal"}),ae&&e.jsx("button",{className:"clear-search-btn",onClick:()=>Se(""),"aria-label":"Limpiar búsqueda",children:"×"})]}),e.jsx("div",{className:"category-filters",role:"tablist",children:ua.map(s=>{const j=s==="Todas"?Ee.length:Ee.filter(S=>S.categoria===s).length,x=be===s;return e.jsxs("button",{className:`cat-pill ${x?"active":""}`,onClick:()=>_e(s),role:"tab","aria-selected":x,children:[e.jsx("span",{children:s}),e.jsx("span",{className:"cat-count",children:j})]},s)})})]})}),Je.length>0?e.jsx("div",{className:"docs-table-wrap",children:e.jsxs("table",{className:"docs-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{style:{width:"160px"},children:"Identificación"}),e.jsx("th",{children:"Disposición y Resumen Oficial"}),e.jsx("th",{style:{width:"190px"},children:"Materia"}),e.jsx("th",{style:{width:"90px",textAlign:"center"},children:"Año"}),e.jsx("th",{style:{width:"180px",textAlign:"center"},children:"Acciones"})]})}),e.jsx("tbody",{children:Je.map(s=>e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{className:"ord-number-badge",children:s.numero}),e.jsx("span",{className:"ord-type-pill",children:s.fileType}),e.jsx("span",{className:"ord-size-pill",children:s.fileSize})]}),e.jsxs("td",{children:[e.jsx("b",{className:"ord-title-text",children:s.titulo}),e.jsx("div",{className:"ord-caption-text",children:s.tituloCompleto}),e.jsx("p",{className:"doc-desc-cell",children:s.descripcion})]}),e.jsx("td",{children:e.jsx("span",{className:"doc-tag",children:s.categoria})}),e.jsx("td",{style:{textAlign:"center"},children:e.jsx("span",{className:"ord-year-badge",children:s.anio})}),e.jsx("td",{children:e.jsxs("div",{className:"ord-actions-stack",children:[e.jsxs("button",{type:"button",className:"btn-download-doc",style:{background:"#0b2265",color:"#ffffff",border:"none",cursor:"pointer"},onClick:()=>Ce(s),title:`Visualizar ${s.numero} dentro del portal`,children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Visualizar"})]}),e.jsxs("a",{href:s.fileUrl,download:!0,className:"btn-download-doc",title:`Descargar copia digitalizada de ${s.numero}`,children:[e.jsx(I,{size:14}),e.jsxs("span",{children:["Descargar ",s.fileType.includes("PDF")?"PDF":"Doc"]})]})]})})]},s.id))})]})}):e.jsxs("div",{className:"no-results-box",style:{padding:"3rem 1.5rem",textAlign:"center",background:"#f8fafc",borderRadius:"12px",border:"1px dashed #cbd5e1"},children:[e.jsx(Ne,{size:36,style:{color:"#94a3b8",marginBottom:"0.75rem"}}),e.jsx("h3",{style:{color:"#0b2265",marginBottom:"0.5rem"},children:"No se encontraron ordenanzas"}),e.jsxs("p",{style:{color:"#64748b",fontSize:"0.9rem",marginBottom:"1.25rem"},children:["No hay resultados que coincidan con ",e.jsxs("strong",{children:['"',ae,'"']})," en la categoría seleccionada."]}),e.jsx("button",{className:"btn btn-navy",onClick:()=>{Se(""),_e("Todas")},children:"Restablecer Filtros"})]}),M&&e.jsx("div",{className:"resolucion-modal-backdrop",role:"dialog","aria-modal":"true","aria-labelledby":"ordenanza-modal-title",onClick:s=>{s.target===s.currentTarget&&Ce(null)},children:e.jsxs("div",{className:"resolucion-modal-container gestion-detail-modal",children:[e.jsxs("div",{className:"resolucion-modal-header",children:[e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",gap:"8px",alignItems:"center",flexWrap:"wrap"},children:[e.jsx("span",{style:{background:"#f5a623",color:"#0b2265",fontWeight:"800",fontSize:"0.75rem",padding:"3px 8px",borderRadius:"4px",textTransform:"uppercase"},children:M.numero}),e.jsxs("span",{style:{background:"rgba(255,255,255,0.2)",color:"#ffffff",fontSize:"0.75rem",padding:"3px 8px",borderRadius:"4px"},children:[M.categoria," · Año ",M.anio]})]}),e.jsx("h3",{id:"ordenanza-modal-title",children:M.titulo})]}),e.jsx("button",{type:"button",className:"resolucion-modal-close",onClick:()=>Ce(null),"aria-label":"Cerrar modal",children:e.jsx(k,{size:20})})]}),e.jsxs("div",{className:"resolucion-modal-body",children:[e.jsxs("div",{className:"resolucion-decreto-box",children:[e.jsx("h4",{children:"Texto de Ordenanza"}),e.jsx("p",{children:M.tituloCompleto})]}),e.jsx("p",{style:{fontSize:"0.9rem",color:"#475569",lineHeight:1.6,marginBottom:"1rem"},children:M.descripcion}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"0.75rem",marginBottom:"0.75rem"},children:[e.jsxs("h4",{style:{fontSize:"0.9rem",color:"#0b2265",fontWeight:"700",display:"flex",alignItems:"center",gap:"6px",margin:0},children:[e.jsx(R,{size:16})," Visor Digital Local (",M.fileType," · ",M.fileSize,")"]}),e.jsxs("a",{href:M.fileUrl,target:"_blank",rel:"noopener noreferrer",className:"btn-source-doc",children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Abrir en pestaña"})]})]}),M.fileUrl.toLowerCase().endsWith(".pdf")?e.jsx("div",{className:"gestion-pdf-viewer-frame",children:e.jsx("iframe",{src:M.fileUrl,title:`Visor ${M.numero}`,style:{width:"100%",height:"480px",border:0,display:"block"}})}):e.jsx("div",{className:"gestion-pdf-viewer-frame",style:{padding:"0.75rem",textAlign:"center"},children:e.jsx("img",{src:M.fileUrl,alt:M.titulo,style:{maxWidth:"100%",maxHeight:"520px",margin:"0 auto",borderRadius:"6px"}})})]}),e.jsxs("div",{className:"resolucion-modal-footer",children:[e.jsxs("a",{href:M.fileUrl,download:!0,className:"btn btn-gold",style:{display:"inline-flex",alignItems:"center",gap:"8px"},children:[e.jsx(I,{size:16}),e.jsxs("span",{children:["Descargar Copia Digital (",M.fileSize,")"]})]}),e.jsx("button",{type:"button",className:"btn btn-outline-navy",onClick:()=>Ce(null),children:"Cerrar"})]})]})})]}),g==="resoluciones"&&e.jsxs("div",{className:"trans-panel",children:[e.jsxs("div",{className:"section-header-compact",children:[e.jsx("span",{className:"eyebrow-accent",children:"ACTOS ADMINISTRATIVOS Y EJECUTIVOS"}),e.jsx("h2",{children:"Resoluciones de la Intendencia Municipal"}),e.jsx("p",{children:"Repositorio oficial de disposiciones ejecutivas de la Comuna de Luque: actos administrativos, obras, convenios, licitaciones y el registro obligatorio de Altas y Bajas (Leyes 5282/14 y 7089/23)."})]}),e.jsxs("div",{className:"resoluciones-stats-banner",children:[e.jsxs("div",{className:"ord-stat-item",children:[e.jsx(Qe,{size:22,className:"ord-stat-icon"}),e.jsxs("div",{children:[e.jsxs("strong",{children:[_.length," Resoluciones Oficiales"]}),e.jsx("span",{children:"Disponibles en formato digital y descarga directa"})]})]}),e.jsxs("div",{className:"ord-stat-item",children:[e.jsx(Z,{size:22,className:"ord-stat-icon"}),e.jsxs("div",{children:[e.jsx("strong",{children:"Plena Validez Jurídica"}),e.jsx("span",{children:"Actos promulgados con firma y sello comunal"})]})]}),e.jsxs("div",{className:"ord-stat-item",children:[e.jsx(oe,{size:22,className:"ord-stat-icon"}),e.jsxs("div",{children:[e.jsx("strong",{children:"Repositorio Local Directo"}),e.jsx("span",{children:"Visualización y descarga dentro del portal municipal"})]})]})]}),e.jsxs("div",{className:"resoluciones-grid",children:[e.jsxs("div",{className:"resolucion-card featured-card",children:[e.jsxs("div",{className:"resolucion-card-badge",children:[e.jsx(Q,{size:12}),e.jsx("span",{children:"Año 2026 • Vigente"})]}),e.jsx("h3",{children:"Resoluciones Administrativas Ejercicio 2026"}),e.jsx("p",{children:"Compendio de resoluciones de intendencia del año en curso: bacheo intensivo en compañías, habilitación de ferias ciudadanas, actualización de tasas de rodados y contrataciones públicas."}),e.jsxs("div",{className:"resolucion-actions-stack",children:[e.jsxs("button",{className:"btn-res-action primary",onClick:()=>{Y("2026"),document.getElementById("tabla-resoluciones")?.scrollIntoView({behavior:"smooth"})},children:[e.jsx(T,{size:16}),e.jsxs("span",{children:["Consultar Resoluciones 2026 (",_.filter(s=>s.ejercicio==="2026").length,")"]})]}),e.jsxs("a",{href:"./resoluciones/compendio-resoluciones-2026.pdf",download:"Compendio_Resoluciones_2026_Municipalidad_Luque.pdf",className:"btn-res-action secondary",children:[e.jsx(I,{size:15}),e.jsx("span",{children:"Descargar Compendio 2026 (PDF)"})]}),e.jsxs("a",{href:"./resoluciones/altas-y-bajas-2026-ley-7089.pdf",target:"_blank",rel:"noopener noreferrer",className:"btn-res-action outline-gold",children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Abrir Altas y Bajas 2026 (PDF)"})]})]})]}),e.jsxs("div",{className:"resolucion-card featured-card",children:[e.jsxs("div",{className:"resolucion-card-badge badge-gold",children:[e.jsx(de,{size:12}),e.jsx("span",{children:"Año 2025 • Consolidado"})]}),e.jsx("h3",{children:"Resoluciones Administrativas Ejercicio 2025"}),e.jsx("p",{children:"Resoluciones promulgadas del ejercicio fiscal 2025: desagüe pluvial barrio Bella Vista, convenio marco con el MOPC, balance semestral, plan PAC y comisiones vecinales barriales."}),e.jsxs("div",{className:"resolucion-actions-stack",children:[e.jsxs("button",{className:"btn-res-action primary",onClick:()=>{Y("2025"),document.getElementById("tabla-resoluciones")?.scrollIntoView({behavior:"smooth"})},children:[e.jsx(T,{size:16}),e.jsxs("span",{children:["Consultar Resoluciones 2025 (",_.filter(s=>s.ejercicio==="2025").length,")"]})]}),e.jsxs("a",{href:"./resoluciones/compendio-resoluciones-2025.pdf",download:"Compendio_Resoluciones_2025_Municipalidad_Luque.pdf",className:"btn-res-action secondary",children:[e.jsx(I,{size:15}),e.jsx("span",{children:"Descargar Compendio 2025 (PDF)"})]}),e.jsxs("a",{href:"./resoluciones/altas-y-bajas-2025-ley-7089.pdf",target:"_blank",rel:"noopener noreferrer",className:"btn-res-action outline-gold",children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Abrir Altas y Bajas 2025 (PDF)"})]})]})]}),e.jsxs("div",{className:"resolucion-card featured-card",children:[e.jsxs("div",{className:"resolucion-card-badge badge-purple",children:[e.jsx(Ze,{size:12}),e.jsx("span",{children:"Resoluciones Especiales • Ley 7089/23"})]}),e.jsx("h3",{children:"Resoluciones de Altas y Bajas Ley 7089/23"}),e.jsx("p",{children:"Registro público de integridad y conflicto de intereses: actos administrativos de nombramientos, designaciones de cargos de confianza (altas) y ceses de funciones (bajas) con firma comunal."}),e.jsxs("div",{className:"resolucion-actions-stack",children:[e.jsxs("a",{href:"./resoluciones/altas-y-bajas-2026-ley-7089.pdf",download:"Altas_y_Bajas_2026_Ley_7089_Luque.pdf",className:"btn-res-action accent",children:[e.jsx(I,{size:15}),e.jsx("span",{children:"Descargar Altas y Bajas 2026 (PDF • 3.2 MB)"})]}),e.jsxs("a",{href:"./resoluciones/altas-y-bajas-2025-ley-7089.pdf",download:"Altas_y_Bajas_2025_Ley_7089_Luque.pdf",className:"btn-res-action secondary",children:[e.jsx(I,{size:15}),e.jsx("span",{children:"Descargar Altas y Bajas 2025 (PDF • 2.6 MB)"})]}),e.jsxs("button",{className:"btn-res-action outline-gold",onClick:()=>{Y("ley7089"),document.getElementById("tabla-resoluciones")?.scrollIntoView({behavior:"smooth"})},children:[e.jsx(Oa,{size:15}),e.jsx("span",{children:"Explorar Registro de Altas y Bajas"})]})]})]})]}),e.jsxs("div",{id:"tabla-resoluciones",className:"barrios-search-filter-wrap",style:{marginBottom:"1.75rem",scrollMarginTop:"120px"},children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"1rem",width:"100%"},children:[e.jsxs("div",{className:"search-field",style:{flex:"1 1 320px",maxWidth:"440px"},children:[e.jsx(U,{size:18,className:"search-field-icon"}),e.jsx("input",{type:"text",value:ie,onChange:s=>Oe(s.target.value),placeholder:"Buscar por N° de resolución, materia, beneficiario o palabra clave...","aria-label":"Buscar resolución municipal"}),ie&&e.jsx("button",{className:"clear-search-btn",onClick:()=>Oe(""),"aria-label":"Limpiar búsqueda",children:"×"})]}),e.jsxs("div",{className:"category-filters",role:"tablist",children:[e.jsxs("button",{className:`cat-pill ${J==="todas"?"active":""}`,onClick:()=>Y("todas"),children:[e.jsx("span",{children:"Todas"}),e.jsx("span",{className:"cat-count",children:_.length})]}),e.jsxs("button",{className:`cat-pill ${J==="2026"?"active":""}`,onClick:()=>Y("2026"),children:[e.jsx("span",{children:"Ejercicio 2026"}),e.jsx("span",{className:"cat-count",children:_.filter(s=>s.ejercicio==="2026").length})]}),e.jsxs("button",{className:`cat-pill ${J==="2025"?"active":""}`,onClick:()=>Y("2025"),children:[e.jsx("span",{children:"Ejercicio 2025"}),e.jsx("span",{className:"cat-count",children:_.filter(s=>s.ejercicio==="2025").length})]}),e.jsxs("button",{className:`cat-pill ${J==="ley7089"?"active":""}`,onClick:()=>Y("ley7089"),children:[e.jsx("span",{children:"Altas y Bajas (Ley 7089/23)"}),e.jsx("span",{className:"cat-count",children:_.filter(s=>s.tipo==="Especial").length})]})]})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.5rem",flexWrap:"wrap",marginTop:"1rem",paddingTop:"0.85rem",borderTop:"1px solid #f1f5f9"},children:[e.jsxs("span",{style:{fontSize:"0.8rem",fontWeight:"700",color:"#64748b",textTransform:"uppercase",display:"flex",alignItems:"center",gap:"4px"},children:[e.jsx(la,{size:13})," Filtrar Materia:"]}),ma.map(s=>{const j=ye===s;return e.jsx("button",{style:{padding:"3px 10px",fontSize:"0.78rem",borderRadius:"16px",border:j?"1px solid #0b2265":"1px solid #e2e8f0",background:j?"#0b2265":"#ffffff",color:j?"#ffffff":"#475569",fontWeight:j?"700":"500",cursor:"pointer",transition:"all 0.15s ease"},onClick:()=>He(s),children:s},s)})]})]}),Ye.length>0?e.jsx("div",{className:"docs-table-wrap",children:e.jsxs("table",{className:"docs-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{style:{width:"170px"},children:"Identificación"}),e.jsx("th",{children:"Disposición y Resumen Oficial"}),e.jsx("th",{style:{width:"180px"},children:"Materia"}),e.jsx("th",{style:{width:"95px",textAlign:"center"},children:"Año"}),e.jsx("th",{style:{width:"220px",textAlign:"center"},children:"Acciones"})]})}),e.jsx("tbody",{children:Ye.map(s=>e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{className:"ord-number-badge",children:s.numero}),e.jsx("span",{className:"ord-type-pill",children:s.fileType}),e.jsx("span",{className:"ord-size-pill",children:s.fileSize})]}),e.jsxs("td",{children:[e.jsx("b",{className:"ord-title-text",children:s.titulo}),e.jsx("div",{className:"ord-caption-text",children:s.tituloCompleto}),e.jsx("p",{className:"doc-desc-cell",children:s.descripcion}),s.dependencia&&e.jsxs("div",{style:{fontSize:"0.78rem",color:"#64748b",marginTop:"4px"},children:[e.jsx("strong",{children:"Dependencia:"})," ",s.dependencia]})]}),e.jsx("td",{children:e.jsx("span",{className:"doc-tag",children:s.categoria})}),e.jsx("td",{style:{textAlign:"center"},children:e.jsx("span",{className:"ord-year-badge",children:s.ejercicio})}),e.jsx("td",{children:e.jsxs("div",{className:"ord-actions-stack",children:[e.jsxs("button",{className:"btn-download-doc",style:{background:"#0b2265",color:"#ffffff",border:"none",cursor:"pointer"},onClick:()=>ve(s),title:`Visualizar resolución digital ${s.numero}`,children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Visualizar"})]}),e.jsxs("a",{href:s.fileUrl,download:!0,className:"btn-download-doc",title:`Descargar archivo PDF oficial de ${s.numero}`,children:[e.jsx(I,{size:14}),e.jsx("span",{children:"Descargar PDF"})]})]})})]},s.id))})]})}):e.jsxs("div",{className:"no-results-box",style:{padding:"3rem 1.5rem",textAlign:"center",background:"#f8fafc",borderRadius:"12px",border:"1px dashed #cbd5e1"},children:[e.jsx(Ne,{size:36,style:{color:"#94a3b8",marginBottom:"0.75rem"}}),e.jsx("h3",{style:{color:"#0b2265",marginBottom:"0.5rem"},children:"No se encontraron resoluciones"}),e.jsxs("p",{style:{color:"#64748b",fontSize:"0.9rem",marginBottom:"1.25rem"},children:["No hay resultados que coincidan con ",e.jsxs("strong",{children:['"',ie,'"']})," en el filtro seleccionado."]}),e.jsx("button",{className:"btn btn-navy",onClick:()=>{Oe(""),Y("todas"),He("Todas")},children:"Restablecer Filtros"})]})]}),z&&e.jsx("div",{className:"resolucion-modal-backdrop",onClick:s=>{s.target===s.currentTarget&&ve(null)},children:e.jsxs("div",{className:"resolucion-modal-container",children:[e.jsxs("div",{className:"resolucion-modal-header",children:[e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",gap:"8px",alignItems:"center"},children:[e.jsx("span",{style:{background:"#f5a623",color:"#0b2265",fontWeight:"800",fontSize:"0.75rem",padding:"3px 8px",borderRadius:"4px",textTransform:"uppercase"},children:z.numero}),e.jsxs("span",{style:{background:"rgba(255,255,255,0.2)",color:"#ffffff",fontSize:"0.75rem",padding:"3px 8px",borderRadius:"4px"},children:["Ejercicio ",z.ejercicio]})]}),e.jsx("h3",{children:z.titulo})]}),e.jsx("button",{className:"resolucion-modal-close",onClick:()=>ve(null),"aria-label":"Cerrar modal",children:e.jsx(k,{size:20})})]}),e.jsxs("div",{className:"resolucion-modal-body",children:[e.jsxs("div",{className:"resolucion-meta-grid",children:[e.jsxs("div",{className:"resolucion-meta-item",children:[e.jsx("strong",{children:"Materia / Área"}),e.jsx("span",{children:z.categoria})]}),e.jsxs("div",{className:"resolucion-meta-item",children:[e.jsx("strong",{children:"Fecha de Promulgación"}),e.jsx("span",{children:z.fecha})]}),e.jsxs("div",{className:"resolucion-meta-item",children:[e.jsx("strong",{children:"Dependencia Responsable"}),e.jsx("span",{children:z.dependencia})]}),e.jsxs("div",{className:"resolucion-meta-item",children:[e.jsx("strong",{children:"Formato y Tamaño"}),e.jsxs("span",{children:[z.fileType," (",z.fileSize,")"]})]})]}),e.jsxs("div",{className:"resolucion-decreto-box",children:[e.jsx("h4",{children:"Disposición Resolutiva Oficial"}),e.jsx("p",{children:z.tituloCompleto})]}),e.jsxs("div",{children:[e.jsx("h4",{style:{fontSize:"0.9rem",color:"#0b2265",marginBottom:"0.4rem",fontWeight:"700"},children:"Alcance y Detalle Administrativo:"}),e.jsx("p",{style:{fontSize:"0.9rem",color:"#475569",lineHeight:1.6,margin:0},children:z.descripcion})]}),e.jsxs("div",{children:[e.jsxs("h4",{style:{fontSize:"0.9rem",color:"#0b2265",marginBottom:"0.6rem",fontWeight:"700",display:"flex",alignItems:"center",gap:"6px"},children:[e.jsx(R,{size:16})," Visor Digital de Documento:"]}),e.jsx("iframe",{src:z.fileUrl,title:`Visor PDF ${z.numero}`,className:"resolucion-preview-frame"})]})]}),e.jsxs("div",{className:"resolucion-modal-footer",children:[e.jsxs("a",{href:z.fileUrl,download:!0,className:"btn btn-gold",style:{display:"inline-flex",alignItems:"center",gap:"8px"},children:[e.jsx(I,{size:16}),e.jsxs("span",{children:["Descargar Copia Digital (",z.fileSize,")"]})]}),e.jsxs("a",{href:z.fileUrl,target:"_blank",rel:"noopener noreferrer",className:"btn btn-navy",style:{display:"inline-flex",alignItems:"center",gap:"8px"},children:[e.jsx(T,{size:16}),e.jsx("span",{children:"Abrir PDF en pestaña"})]}),e.jsx("button",{className:"btn btn-outline-navy",onClick:()=>ve(null),children:"Cerrar"})]})]})}),g==="fonacide"&&!b&&e.jsxs("div",{className:"trans-panel",children:[e.jsxs("div",{className:"section-header-compact",children:[e.jsx("span",{className:"eyebrow-accent",children:"INVERSIÓN EN EDUCACIÓN PÚBLICA"}),e.jsx("h2",{children:"Consejo Municipal del FONACIDE"}),e.jsx("p",{children:"Destino, ejecución y rendición de cuentas de los recursos para infraestructura escolar y alimentación escolar."})]}),e.jsxs("div",{className:"fonacide-summary-grid",children:[e.jsxs("div",{className:"fonacide-card",children:[e.jsx("b",{children:"50% Infraestructura"}),e.jsx("span",{children:"Construcción de aulas, sanitarios sexados y tinglados en escuelas vulnerables de Luque."})]}),e.jsxs("div",{className:"fonacide-card",children:[e.jsx("b",{children:"30% Almuerzo Escolar"}),e.jsx("span",{children:"Distribución diaria de raciones alimentarias balanceadas a niños del nivel inicial y básico."})]}),e.jsxs("div",{className:"fonacide-card",children:[e.jsx("b",{children:"20% Proyectos Educativos"}),e.jsx("span",{children:"Equipamiento de salas de informática, mobiliario pedagógico y material didáctico."})]})]}),e.jsxs("div",{className:"fonacide-reports-list",children:[e.jsx("h3",{children:"Informes de Gestión y Actas del Consejo"}),e.jsxs("div",{className:"report-row",children:[e.jsx(R,{size:18}),e.jsxs("div",{className:"report-info",children:[e.jsx("b",{children:"Informe Trimestral de Ejecución FONACIDE - Cuarto Trimestre"}),e.jsx("small",{children:"Enviado a la Contraloría General de la República y Ministerio de Economía"})]}),e.jsxs("a",{href:"./resoluciones/ejecucion-gastos-cuatrimestre.pdf",download:"Informe_Ejecucion_FONACIDE_Luque.pdf",className:"btn-download-doc",children:[e.jsx(I,{size:14})," PDF Oficial"]})]}),e.jsxs("div",{className:"report-row",children:[e.jsx(R,{size:18}),e.jsxs("div",{className:"report-info",children:[e.jsx("b",{children:"Plan de Obras Priorizadas en Escuelas Públicas de Luque"}),e.jsx("small",{children:"Aprobado por el Consejo Comunal de Educación"})]}),e.jsxs("button",{type:"button",className:"btn-download-doc",onClick:da,children:[e.jsx(T,{size:14})," Ver Rendición de Cuentas"]})]})]})]}),g==="fonacide"&&b&&e.jsxs("div",{className:"trans-panel fonacide-portal-panel",children:[e.jsxs("div",{className:"fonacide-hero-banner",children:[e.jsxs("div",{className:"fonacide-hero-brand",children:[e.jsx("div",{className:"fonacide-hero-logo-box",children:e.jsx("img",{src:"./fonacide/FONACIDE.png",alt:"Consejo del FONACIDE Luque"})}),e.jsxs("div",{className:"fonacide-hero-text",children:[e.jsx("span",{className:"fonacide-hero-eyebrow",children:"CONSEJO DEL FONACIDE · RENDICIÓN DE CUENTAS"}),e.jsx("h2",{children:"Plan de Obras Priorizadas en Escuelas Públicas"}),e.jsx("p",{children:"Informes cuatrimestrales de ejecución de ingresos, ejecución de gastos y Anexos B 01-08 disponibles directamente dentro de nuestro portal municipal (Períodos 2020–2024)."})]})]}),e.jsxs("button",{type:"button",className:"btn btn-outline-navy fonacide-back-btn",onClick:()=>{C(!1),l(null),window.location.hash="#fonacide"},children:[e.jsx(X,{size:15}),e.jsx("span",{children:"Volver a FONACIDE"})]})]}),e.jsxs("div",{className:"fonacide-year-tabs",role:"tablist","aria-label":"Seleccionar período de FONACIDE",children:[e.jsx("button",{type:"button",className:y==="Todos"?"active":"",onClick:()=>A("Todos"),role:"tab","aria-selected":y==="Todos",children:"Todos los Períodos"}),ia.map(({year:s})=>e.jsxs("button",{type:"button",className:y===s?"active":"",onClick:()=>A(s),role:"tab","aria-selected":y===s,children:["Período ",s]},s))]}),ia.filter(({year:s})=>y==="Todos"||s===y).map(({year:s,periods:j})=>e.jsxs("div",{className:"fonacide-year-section",children:[e.jsxs("div",{className:"fonacide-year-heading",children:[e.jsxs("h3",{children:["Período ",s]}),e.jsx("span",{children:"3 Cuatrimestres · Documentación PDF Oficial"})]}),e.jsx("div",{className:"fonacide-period-grid",children:j.map(x=>e.jsxs("article",{className:"fonacide-period-card",children:[e.jsxs("div",{className:"fonacide-period-card-head",children:[e.jsx(de,{size:18}),e.jsx("h4",{children:x.name})]}),e.jsx("ul",{children:x.documents.map(([S,$],O)=>e.jsx("li",{children:e.jsxs("button",{type:"button",className:"fonacide-doc-btn",onClick:()=>l({year:s,periodName:x.name,title:S,url:$}),children:[e.jsxs("span",{className:"fonacide-doc-btn-main",children:[e.jsx(R,{size:16}),e.jsx("span",{children:S})]}),e.jsx("span",{className:"gestion-pdf-tag",children:"PDF"})]})},`${s}-${x.name}-${O}`))})]},x.name))})]},s)),e.jsxs("div",{className:"fonacide-portal-note",children:[e.jsx(Be,{size:18}),e.jsx("p",{children:"Todos los documentos del Consejo del FONACIDE están alojados localmente dentro de este portal para consulta directa en línea y descarga sin redireccionar a enlaces externos."})]}),a&&e.jsx("div",{className:"resolucion-modal-backdrop",role:"dialog","aria-modal":"true","aria-labelledby":"fonacide-pdf-modal-title",onClick:s=>{s.target===s.currentTarget&&l(null)},children:e.jsxs("div",{className:"resolucion-modal-container gestion-detail-modal",children:[e.jsxs("div",{className:"resolucion-modal-header",children:[e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",gap:"8px",alignItems:"center",flexWrap:"wrap"},children:[e.jsxs("span",{style:{background:"#f5a623",color:"#0b2265",fontWeight:"800",fontSize:"0.74rem",padding:"3px 9px",borderRadius:"4px",textTransform:"uppercase"},children:["Período ",a.year]}),e.jsx("span",{style:{background:"rgba(255,255,255,0.18)",color:"#ffffff",fontSize:"0.74rem",padding:"3px 9px",borderRadius:"4px",fontWeight:"600"},children:a.periodName})]}),e.jsx("h3",{id:"fonacide-pdf-modal-title",children:a.title})]}),e.jsx("button",{type:"button",className:"resolucion-modal-close",onClick:()=>l(null),"aria-label":"Cerrar visor PDF",children:e.jsx(k,{size:20})})]}),e.jsxs("div",{className:"resolucion-modal-body",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"0.75rem",marginBottom:"0.85rem"},children:[e.jsx("span",{style:{fontSize:"0.86rem",color:"#475569",fontWeight:600},children:"Rendición de Cuentas del Consejo del FONACIDE — Municipalidad de Luque"}),e.jsxs("div",{style:{display:"flex",gap:"0.6rem",flexWrap:"wrap"},children:[e.jsxs("a",{href:a.url,target:"_blank",rel:"noopener noreferrer",className:"btn-source-doc",children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Abrir PDF en pestaña"})]}),e.jsxs("a",{href:a.url,download:!0,className:"btn-download-doc",children:[e.jsx(I,{size:14}),e.jsx("span",{children:"Descargar PDF"})]})]})]}),e.jsx("div",{className:"gestion-pdf-viewer-frame",children:e.jsx("iframe",{src:a.url,title:`${a.title} (${a.year})`,style:{width:"100%",height:"500px",border:0,display:"block"}})})]}),e.jsxs("div",{className:"modal-footer",style:{padding:"1rem 1.5rem",background:"#f8fafc",borderTop:"1px solid #e2e8f0",marginTop:0},children:[e.jsxs("button",{type:"button",className:"btn btn-outline-dark",onClick:()=>l(null),children:[e.jsx(X,{size:15}),e.jsx("span",{children:"Volver a Períodos FONACIDE"})]}),e.jsxs("a",{href:a.url,download:!0,className:"btn btn-navy",children:[e.jsx(I,{size:15}),e.jsx("span",{children:"Descargar PDF Oficial"})]})]})]})})]}),g==="presupuesto"&&e.jsxs("div",{className:"trans-panel",children:[e.jsxs("div",{className:"section-header-compact",children:[e.jsx("span",{className:"eyebrow-accent",children:"EQUILIBRIO FISCAL Y RECURSOS"}),e.jsx("h2",{children:"Presupuesto General de la Municipalidad de Luque"}),e.jsx("p",{children:"Detalle de ingresos genuinos, transferencias del Estado paraguayo y destino del gasto social y de capital."})]}),e.jsxs("div",{className:"presupuesto-grid",children:[e.jsxs("div",{className:"presupuesto-box",children:[e.jsx("span",{className:"presupuesto-label",children:"Ingresos Genuinos Corrientes"}),e.jsx("b",{children:"+Gs. 115.000 Millones"}),e.jsx("small",{children:"Impuesto inmobiliario, patentes, rodados y tasas de servicios"})]}),e.jsxs("div",{className:"presupuesto-box",children:[e.jsx("span",{className:"presupuesto-label",children:"Inversión en Obras de Capital"}),e.jsx("b",{children:"+Gs. 45.000 Millones"}),e.jsx("small",{children:"Pavimentación asfáltica, empedrados, puentes y desagües pluviales"})]}),e.jsxs("div",{className:"presupuesto-box",children:[e.jsx("span",{className:"presupuesto-label",children:"Servicios Personales y Salud"}),e.jsx("b",{children:"Gs. 38.000 Millones"}),e.jsx("small",{children:"Cuadrillas de aseo urbano, policía de tránsito y centros USF"})]})]}),e.jsxs("div",{className:"presupuesto-download-cta",children:[e.jsx("p",{children:"Descargá el Balance General y Estado de Resultados consolidado dictaminado por auditoría externa."}),e.jsxs("a",{href:"/resoluciones/ejecucion-ingresos-cuatrimestre.pdf",download:"Ejecucion_Presupuestaria_Ingresos_Luque.pdf",className:"btn btn-navy",children:[e.jsx(I,{size:16}),e.jsx("span",{children:"Descargar Balance General y Cuadro de Ejecución Anual (PDF)"})]})]}),Re({titleId:"presupuesto-documents-title",eyebrow:"DOCUMENTACIÓN LOCAL · INFORME DE INGRESOS Y GASTOS",heading:"PRESUPUESTO GENERAL",lead:"Informes cuatrimestrales de ingresos y gastos y presupuestos generales disponibles localmente por período (2020–2026), sin redirecciones externas.",items:Si}),De("presupuesto-pdf-modal-title")]}),g==="patip"&&!q&&e.jsxs("div",{className:"trans-panel",children:[e.jsxs("div",{className:"section-header-compact",children:[e.jsx("span",{className:"eyebrow-accent",children:"INTEGRIDAD Y CONTROL INTERNO"}),e.jsx("h2",{children:"PATIP: Plan Anual de Transparencia e Integridad Pública"}),e.jsx("p",{children:"Monitoreo del MECIP y la Secretaría Nacional Anticorrupción (SENAC) para prevenir irregularidades."})]}),e.jsxs("div",{className:"patip-cards-row",children:[e.jsxs("div",{className:"patip-detail-card",children:[e.jsx(Z,{size:28,className:"patip-icon"}),e.jsx("h3",{children:"Matriz de Cumplimiento PATIP"}),e.jsx("p",{children:"Evaluación semestral de los 10 estándares de integridad pública, canales de denuncia y código de ética."}),e.jsxs("span",{className:"patip-local-badge",children:[Ue.length," documentos PDF disponibles localmente"]})]}),e.jsxs("div",{className:"patip-detail-card",children:[e.jsx(oe,{size:28,className:"patip-icon"}),e.jsx("h3",{children:"Control Interno Institucional MECIP"}),e.jsx("p",{children:"Manuales de procedimientos, mapas de riesgos operativos y protocolos de auditoría interna continua."}),e.jsxs("a",{href:"#patip/control-interno-mecip",className:"btn-link",children:[e.jsx("span",{children:"Ver Informes en Portal Comunal"})," →"]})]})]}),e.jsxs("div",{className:"patip-documents-section",children:[e.jsxs("div",{className:"patip-documents-heading",children:[e.jsxs("div",{children:[e.jsx("span",{className:"eyebrow-accent",children:"DOCUMENTACIÓN OFICIAL"}),e.jsx("h3",{children:"Documentos de Matriz de Cumplimiento PATIP"})]}),e.jsxs("span",{children:[Ue.length," archivos locales"]})]}),e.jsx("div",{className:"patip-documents-grid",children:Ue.map(s=>e.jsxs("a",{href:s.url,target:"_blank",rel:"noopener noreferrer",className:"patip-document-link",children:[e.jsx(R,{size:18}),e.jsx("span",{children:s.title}),e.jsx("span",{className:"gestion-pdf-tag",children:"PDF"})]},s.url))})]})]}),g==="patip"&&q&&e.jsxs("div",{className:"trans-panel mecip-portal-panel",children:[e.jsxs("div",{className:"section-header-compact",children:[e.jsx("span",{className:"eyebrow-accent",children:"CONTROL INTERNO INSTITUCIONAL"}),e.jsx("h2",{children:"Documentación MECIP"}),e.jsx("p",{children:"Políticas, resoluciones, planes y documentos oficiales del Sistema de Control Interno de la Municipalidad de Luque."})]}),e.jsx("div",{className:"mecip-sections",children:Ri.map(s=>e.jsxs("section",{className:"mecip-section",children:[e.jsx("h3",{children:s.title}),e.jsx("div",{className:"patip-documents-grid",children:s.files.map(j=>e.jsxs("a",{href:`./mecip/${j}`,target:"_blank",rel:"noopener noreferrer",className:"patip-document-link",children:[e.jsx(R,{size:18}),e.jsx("span",{children:Di(j)}),e.jsx("span",{className:"gestion-pdf-tag",children:"PDF"})]},`${s.title}-${j}`))})]},s.title))})]}),g==="ley5189"&&e.jsxs("div",{className:"trans-panel ley5189-intro-panel",children:[e.jsxs("div",{className:"section-header-compact",children:[e.jsx("span",{className:"eyebrow-accent",children:"TRANSPARENCIA RETRIBUTIVA"}),e.jsx("h2",{children:"Cumplimiento de la Ley 5189/2014"}),e.jsx("p",{children:"Publicación periódica y obligatoria de la estructura orgánica, nómina completa y salarios de funcionarios."})]}),e.jsxs("div",{className:"ley-info-banner",children:[e.jsx(We,{size:24}),e.jsxs("div",{children:[e.jsx("b",{children:"Publicación Actualizada Mensualmente"}),e.jsx("p",{children:"Contiene la lista nominal de funcionarios nombrados y contratados, cargo, dependencia y remuneración bruta/neta percibida."})]})]}),e.jsxs("div",{className:"salary-month-buttons",children:[e.jsxs("a",{href:"#ley-5189/nomina-salarial-vigente",className:"btn btn-outline-navy",children:[e.jsx(T,{size:15})," Nómina Salarial Vigente"]}),e.jsxs("a",{href:"/resoluciones/altas-y-bajas-2026-ley-7089.pdf",download:"Estructura_Personal_Directivo_2026.pdf",className:"btn btn-outline-navy",children:[e.jsx(I,{size:15})," Estructura y Cuadro de Personal Directivo 2026 (PDF)"]}),e.jsxs("a",{href:"https://informacionpublica.paraguay.gov.py/#!/solicitud/list",target:"_blank",rel:"noopener noreferrer",className:"btn btn-outline-navy",children:[e.jsx(W,{size:15})," Portal Unificado de Datos Abiertos"]})]}),Re({titleId:"ley5189-incisos-title",eyebrow:"DOCUMENTACIÓN LOCAL · ARTÍCULOS E INCISOS",heading:"Información Pública Obligatoria — Ley 5189/2014",lead:"Que establece la obligatoriedad de la provisión de informaciones en el uso de los recursos públicos sobre remuneraciones y otras retribuciones asignadas al servidor público de la República del Paraguay.",items:Oi}),De("ley5189-pdf-modal-title")]}),g==="ley5189"&&i&&e.jsxs("div",{className:"trans-panel fonacide-portal-panel",children:[e.jsx("div",{className:"fonacide-hero-banner",children:e.jsxs("div",{className:"fonacide-hero-brand",children:[e.jsx("div",{className:"fonacide-hero-logo-box",children:e.jsx("img",{src:"./Logo_nuevo_muni_.png",alt:"Municipalidad de Luque - Ley 5189/2014"})}),e.jsxs("div",{className:"fonacide-hero-text",children:[e.jsx("span",{className:"fonacide-hero-eyebrow",children:"CUMPLIMIENTO DE LA LEY 5189/2014 · TRANSPARENCIA RETRIBUTIVA"}),e.jsx("h2",{children:"Nómina Salarial Vigente"}),e.jsx("p",{children:"Planillas mensuales y resúmenes anuales de salarios de funcionarios disponibles directamente dentro de nuestro portal municipal (Períodos 2022–2026)."})]})]})}),e.jsxs("div",{className:"fonacide-year-tabs",role:"tablist","aria-label":"Seleccionar período de Nómina Salarial",children:[e.jsx("button",{type:"button",className:f==="Todos"?"active":"",onClick:()=>N("Todos"),role:"tab","aria-selected":f==="Todos",children:"Todos los Períodos"}),sa.map(({period:s})=>e.jsx("button",{type:"button",className:f===s?"active":"",onClick:()=>N(s),role:"tab","aria-selected":f===s,children:s},s))]}),sa.filter(({period:s})=>f==="Todos"||s===f).map(({period:s,subtitle:j,columns:x})=>e.jsxs("div",{className:"fonacide-year-section",children:[e.jsxs("div",{className:"fonacide-year-heading",children:[e.jsx("h3",{children:s}),e.jsx("span",{children:j})]}),e.jsx("div",{className:"ley5282-documents-groups",children:x.map(S=>e.jsxs("details",{className:"ley5282-document-group",children:[e.jsxs("summary",{children:[e.jsx("span",{children:S.name}),e.jsxs("small",{children:[S.documents.length," documento",S.documents.length!==1?"s":""]})]}),e.jsx("div",{className:"ley5282-document-list",children:S.documents.map(([$,O],ue)=>e.jsxs("button",{type:"button",className:"ley5282-document-button",onClick:()=>c({period:s,year:S.year,columnName:S.name,title:$,url:O}),children:[e.jsx(R,{size:18,"aria-hidden":"true"}),e.jsx("span",{children:$}),e.jsx(T,{size:17,"aria-hidden":"true"})]},`${s}-${S.year}-${ue}`))})]},S.name))})]},s)),e.jsxs("div",{className:"fonacide-portal-note",children:[e.jsx(Be,{size:18}),e.jsx("p",{children:"Todas las planillas de Nómina Salarial Vigente de la Ley 5189/2014 están alojadas localmente dentro de este portal para consulta directa en línea y descarga sin redireccionar a enlaces externos."})]}),E&&e.jsx("div",{className:"resolucion-modal-backdrop",role:"dialog","aria-modal":"true","aria-labelledby":"nomina-pdf-modal-title",onClick:s=>{s.target===s.currentTarget&&c(null)},children:e.jsxs("div",{className:"resolucion-modal-container gestion-detail-modal",children:[e.jsxs("div",{className:"resolucion-modal-header",children:[e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",gap:"8px",alignItems:"center",flexWrap:"wrap"},children:[e.jsx("span",{style:{background:"#f5a623",color:"#0b2265",fontWeight:"800",fontSize:"0.74rem",padding:"3px 9px",borderRadius:"4px",textTransform:"uppercase"},children:E.period}),e.jsx("span",{style:{background:"rgba(255,255,255,0.18)",color:"#ffffff",fontSize:"0.74rem",padding:"3px 9px",borderRadius:"4px",fontWeight:"600"},children:E.columnName})]}),e.jsx("h3",{id:"nomina-pdf-modal-title",children:E.title})]}),e.jsx("button",{type:"button",className:"resolucion-modal-close",onClick:()=>c(null),"aria-label":"Cerrar visor PDF",children:e.jsx(k,{size:20})})]}),e.jsxs("div",{className:"resolucion-modal-body",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"0.75rem",marginBottom:"0.85rem"},children:[e.jsx("span",{style:{fontSize:"0.86rem",color:"#475569",fontWeight:600},children:"Nómina Salarial Vigente · Ley 5189/2014 — Municipalidad de Luque"}),e.jsxs("div",{style:{display:"flex",gap:"0.6rem",flexWrap:"wrap"},children:[e.jsxs("a",{href:E.url,target:"_blank",rel:"noopener noreferrer",className:"btn-source-doc",children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Abrir PDF en pestaña"})]}),e.jsxs("a",{href:E.url,download:!0,className:"btn-download-doc",children:[e.jsx(I,{size:14}),e.jsx("span",{children:"Descargar PDF"})]})]})]}),e.jsx("div",{className:"gestion-pdf-viewer-frame",children:e.jsx("iframe",{src:E.url,title:`${E.title} (${E.year})`,style:{width:"100%",height:"500px",border:0,display:"block"}})})]}),e.jsxs("div",{className:"modal-footer",style:{padding:"1rem 1.5rem",background:"#f8fafc",borderTop:"1px solid #e2e8f0",marginTop:0},children:[e.jsxs("button",{type:"button",className:"btn btn-outline-dark",onClick:()=>c(null),children:[e.jsx(X,{size:15}),e.jsx("span",{children:"Volver a Nómina Salarial"})]}),e.jsxs("a",{href:E.url,download:!0,className:"btn btn-navy",children:[e.jsx(I,{size:15}),e.jsx("span",{children:"Descargar PDF Oficial"})]})]})]})})]}),g==="ley5282"&&e.jsxs("div",{className:"trans-panel",children:[e.jsxs("div",{className:"section-header-compact",children:[e.jsx("span",{className:"eyebrow-accent",children:"DERECHO CIUDADANO FUNDAMENTAL"}),e.jsx("h2",{children:"Ley 5282/2014 de Libre Acceso Ciudadano a la Información"}),e.jsx("p",{children:"Toda persona tiene derecho a solicitar y recibir información completa, veraz, adecuada y oportuna de las fuentes públicas."})]}),e.jsxs("div",{className:"ley5282-steps-card",children:[e.jsx("h3",{children:"¿Cómo realizar una solicitud formal bajo la Ley 5282?"}),e.jsxs("ol",{children:[e.jsx("li",{children:"Ingresá al Portal Nacional de Información Pública del Paraguay o presentá una nota física en Mesa de Entrada de Luque."}),e.jsx("li",{children:"Describí con claridad el documento, presupuesto o resolución que necesitás consultar."}),e.jsx("li",{children:"La Municipalidad de Luque tiene un plazo legal máximo improrrogable de 15 días hábiles para dar respuesta formal."}),e.jsx("li",{children:"El trámite es completamente gratuito en formato digital (PDF / Datos Abiertos)."})]}),e.jsxs("a",{href:"https://informacionpublica.paraguay.gov.py/#!/solicitud/list",target:"_blank",rel:"noreferrer",className:"btn btn-navy",children:[e.jsx("span",{children:"Ir al Portal Unificado de Información Pública (informacionpublica.paraguay.gov.py)"}),e.jsx(W,{size:16})]})]}),Re({titleId:"ley5282-documents-title",eyebrow:"DOCUMENTACIÓN LOCAL",heading:"Información pública disponible",lead:"Articulo 8° Regla general. Las fuentes públicas deben mantener actualizadas y a disposición del público en forma constante, como mínimo, las siguientes informaciones:",items:Pi}),De("ley5282-pdf-modal-title")]}),g==="ley7089"&&e.jsxs("div",{className:"trans-panel",children:[e.jsxs("div",{className:"section-header-compact",children:[e.jsx("span",{className:"eyebrow-accent",children:"RÉGIMEN DE INTEGRIDAD"}),e.jsx("h2",{children:"Ley N° 7089/2023 de Conflicto de Intereses"}),e.jsx("p",{children:"Mecanismos de prevención, control y sanción de conflictos de intereses en la función pública municipal."})]}),e.jsxs("div",{className:"ley7089-content-box",children:[e.jsxs("div",{className:"ley7089-item",children:[e.jsx("b",{children:"Declaraciones Juradas de Intereses"}),e.jsx("p",{children:"Presentadas ante la Contraloría General de la República por el Intendente, Concejales y Directores."})]}),e.jsxs("div",{className:"ley7089-item",children:[e.jsx("b",{children:"Registro de Altas y Bajas"}),e.jsx("p",{children:"Publicación de resoluciones de designación, cese y parentesco conforme al artículo 14 de la Ley 7089."})]}),e.jsxs("div",{className:"ley7089-actions",children:[e.jsxs("a",{href:"./resoluciones/altas-y-bajas-2026-ley-7089.pdf",download:"Altas_y_Bajas_2026_Ley_7089_Luque.pdf",className:"btn btn-navy",children:[e.jsx(I,{size:15}),e.jsx("span",{children:"Descargar Altas y Bajas 2026 (PDF Oficial • 3.2 MB)"})]}),e.jsxs("a",{href:"./resoluciones/altas-y-bajas-2025-ley-7089.pdf",download:"Altas_y_Bajas_2025_Ley_7089_Luque.pdf",className:"btn btn-outline-navy",children:[e.jsx(I,{size:15}),e.jsx("span",{children:"Descargar Altas y Bajas 2025 (PDF Oficial • 2.6 MB)"})]}),e.jsxs("button",{className:"btn btn-gold",onClick:()=>L("resoluciones"),children:[e.jsx(T,{size:15}),e.jsx("span",{children:"Ver Repositorio Completo en Resoluciones"})]})]})]})]})]})]})})]})}function Mi({selectedItemSlug:t="",onBackToHome:n}){const[u,p]=d.useState(""),[h,g]=d.useState("Todas"),[o,b]=d.useState(null),[C,y]=d.useState(0);d.useEffect(()=>{if(!t){b(null);return}for(const r of ne){const f=r.items.find(N=>N.id===t);if(f){b({direccion:r,item:f}),y(0);return}}b(null)},[t]),d.useEffect(()=>{const r=f=>{f.key==="Escape"&&o&&a()};return window.addEventListener("keydown",r),()=>window.removeEventListener("keydown",r)},[o]);const A=(r,f)=>{b({direccion:r,item:f}),y(0);const N=`#gestiones-municipales/${f.id}`;window.location.hash!==N&&(window.location.hash=N)},a=()=>{b(null),window.location.hash!=="#gestiones-municipales"&&(window.location.hash="#gestiones-municipales")},l=d.useMemo(()=>ne.reduce((r,f)=>r+f.items.length,0),[]),i=d.useMemo(()=>{const r=u.trim().toLowerCase();return ne.filter(f=>h==="Todas"||f.id===h).map(f=>{if(!r)return f;const N=f.title.toLowerCase().includes(r),E=f.items.filter(c=>(c.title+" "+c.subtitle+" "+c.summary+" "+(c.badge||"")).toLowerCase().includes(r));return{...f,items:N&&E.length===0?f.items:E}}).filter(f=>f.items.length>0)},[u,h]);return e.jsxs("div",{className:"subpage-view",children:[e.jsx(H,{eyebrow:"PORTAL DE ATENCIÓN CIUDADANA",title:"Gestiones Municipales",subtitle:"Accedé directamente a los requisitos, aranceles, calendarios y formularios PDF oficiales de cada dirección de la Municipalidad de Luque dentro de este portal.",category:"Gestiones",badge:`${ne.length} Direcciones · ${l} Trámites Oficiales`,onBackToHome:n}),e.jsx("section",{className:"section-pad",children:e.jsxs("div",{className:"container",children:[e.jsx("div",{className:"barrios-search-filter-wrap",style:{marginBottom:"2rem"},children:e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"1rem",width:"100%"},children:[e.jsxs("div",{className:"search-field",style:{flex:"1 1 300px",maxWidth:"440px"},children:[e.jsx(U,{size:18,className:"search-field-icon"}),e.jsx("input",{type:"text",value:u,onChange:r=>p(r.target.value),placeholder:"Buscar trámite, registro, patente o plano...","aria-label":"Buscar gestión municipal"}),u&&e.jsx("button",{className:"clear-search-btn",onClick:()=>p(""),"aria-label":"Limpiar búsqueda",children:"×"})]}),e.jsxs("div",{className:"category-filters",role:"tablist","aria-label":"Filtrar por dirección",children:[e.jsxs("button",{className:`cat-pill ${h==="Todas"?"active":""}`,onClick:()=>g("Todas"),role:"tab","aria-selected":h==="Todas",children:[e.jsx("span",{children:"Todas"}),e.jsx("span",{className:"cat-count",children:l})]}),ne.map(r=>{const f=h===r.id;return e.jsxs("button",{className:`cat-pill ${f?"active":""}`,onClick:()=>g(r.id),role:"tab","aria-selected":f,children:[e.jsx("span",{children:r.shortTitle}),e.jsx("span",{className:"cat-count",children:r.items.length})]},r.id)})]})]})}),i.length>0?e.jsx("div",{className:`gestiones-direcciones-grid ${i.length===1?"single-dir":""}`,children:i.map(r=>e.jsxs("article",{className:"gestion-dir-card",children:[e.jsx("div",{className:"gestion-dir-accent",style:{backgroundColor:r.accentColor}}),e.jsx("div",{className:"gestion-dir-logo-box",children:e.jsx("img",{src:r.logo,alt:r.title,className:"gestion-dir-logo-img",loading:"lazy"})}),e.jsxs("div",{className:"gestion-dir-header",children:[e.jsx("h3",{children:r.title}),e.jsxs("span",{className:"gestion-dir-count-pill",children:[r.items.length," ",r.items.length===1?"trámite disponible":"trámites disponibles"]})]}),e.jsx("ul",{className:"gestion-dir-menu",children:r.items.map(f=>{const N=!!f.pdfUrl;return e.jsx("li",{children:e.jsxs("a",{href:`#gestiones-municipales/${f.id}`,className:"gestion-menu-link",onClick:E=>{E.preventDefault(),A(r,f)},children:[e.jsxs("span",{className:"gestion-menu-link-main",children:[N?e.jsx(R,{size:15,className:"gestion-menu-icon pdf"}):e.jsx(P,{size:15,className:"gestion-menu-icon"}),e.jsx("span",{children:f.title})]}),N&&e.jsx("span",{className:"gestion-pdf-tag",children:"PDF"})]})},f.id)})}),e.jsxs("div",{className:"gestion-dir-footer",children:[e.jsxs("div",{children:[e.jsx(Q,{size:13}),e.jsx("span",{children:r.schedule})]}),e.jsxs("div",{children:[e.jsx(ce,{size:13}),e.jsx("span",{children:r.phone})]})]})]},r.id))}):e.jsxs("div",{className:"no-results-box",style:{padding:"3rem 1.5rem",textAlign:"center",background:"#ffffff",borderRadius:"12px",border:"1px dashed #cbd5e1"},children:[e.jsx(oe,{size:36,style:{color:"#94a3b8",margin:"0 auto 0.75rem"}}),e.jsx("h3",{style:{color:"#0b2265",marginBottom:"0.5rem"},children:"No se encontraron trámites"}),e.jsxs("p",{style:{color:"#64748b",fontSize:"0.9rem",marginBottom:"1.25rem"},children:["No hay coincidencias para ",e.jsxs("strong",{children:['"',u,'"']})," en la dirección seleccionada."]}),e.jsx("button",{className:"btn btn-navy",onClick:()=>{p(""),g("Todas")},children:"Ver todas las direcciones"})]}),e.jsxs("div",{className:"vecinos-participation-card",style:{marginTop:"2.5rem"},children:[e.jsx("div",{className:"vecinos-card-icon",children:e.jsx(F,{size:30})}),e.jsxs("div",{className:"vecinos-card-text",children:[e.jsx("h3",{children:"Sede Central y Mesa de Entrada Municipal"}),e.jsxs("p",{children:["Todos los trámites presenciales y presentaciones de expedientes se realizan en la Sede Central:",e.jsx("strong",{children:" Avda. Guillermo Leoz esq. Pasaje Santa Catalina, Luque"})," · Horario: Lunes a viernes de 07:00 a 13:00 hs y sábados de 07:00 a 11:00 hs · Central Telefónica: +59521 642-215."]})]})]})]})}),o&&e.jsx("div",{className:"resolucion-modal-backdrop",role:"dialog","aria-modal":"true","aria-labelledby":"gestion-detail-title",onClick:r=>{r.target===r.currentTarget&&a()},children:e.jsxs("div",{className:"resolucion-modal-container gestion-detail-modal",children:[e.jsxs("div",{className:"resolucion-modal-header",children:[e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",gap:"8px",alignItems:"center",flexWrap:"wrap"},children:[e.jsx("span",{style:{background:"#f5a623",color:"#0b2265",fontWeight:"800",fontSize:"0.74rem",padding:"3px 9px",borderRadius:"4px",textTransform:"uppercase"},children:o.direccion.title}),o.item.badge&&e.jsx("span",{style:{background:"rgba(255,255,255,0.18)",color:"#ffffff",fontSize:"0.74rem",padding:"3px 9px",borderRadius:"4px",fontWeight:"600"},children:o.item.badge})]}),e.jsx("h3",{id:"gestion-detail-title",children:o.item.title})]}),e.jsx("button",{className:"resolucion-modal-close",onClick:a,"aria-label":"Cerrar detalle del trámite",children:e.jsx(k,{size:20})})]}),e.jsxs("div",{className:"resolucion-modal-body",children:[e.jsx("p",{style:{fontSize:"0.96rem",color:"#334155",lineHeight:1.6,marginBottom:"1.25rem"},children:o.item.summary}),e.jsxs("div",{className:"resolucion-meta-grid",style:{marginBottom:"1.4rem"},children:[e.jsxs("div",{className:"resolucion-meta-item",children:[e.jsx("strong",{children:"Dependencia"}),e.jsx("span",{children:o.direccion.title})]}),e.jsxs("div",{className:"resolucion-meta-item",children:[e.jsx("strong",{children:"Lugar de Atención"}),e.jsx("span",{children:o.direccion.address})]}),e.jsxs("div",{className:"resolucion-meta-item",children:[e.jsx("strong",{children:"Horario"}),e.jsx("span",{children:o.direccion.schedule})]}),e.jsxs("div",{className:"resolucion-meta-item",children:[e.jsx("strong",{children:"Teléfono / Interno"}),e.jsx("span",{children:o.direccion.phone})]})]}),o.item.scheduleRows&&e.jsxs("div",{className:"gestion-detail-section",children:[e.jsxs("h4",{children:[e.jsx(de,{size:16}),e.jsx("span",{children:o.item.scheduleTableTitle||"Calendario Oficial"})]}),e.jsx("div",{className:"gestion-cost-table-wrap",children:e.jsxs("table",{className:"gestion-cost-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Terminación de Chapa"}),e.jsx("th",{children:"Mes de Vencimiento"})]})}),e.jsx("tbody",{children:o.item.scheduleRows.map(r=>e.jsxs("tr",{children:[e.jsx("td",{children:r.label}),e.jsx("td",{children:e.jsx("strong",{children:r.value})})]},r.label))})]})})]}),o.item.categories&&e.jsxs("div",{className:"gestion-detail-section",children:[e.jsxs("h4",{children:[e.jsx(te,{size:16}),e.jsx("span",{children:"Requisitos por Categoría de Licencia"})]}),e.jsx("div",{className:"gestion-cat-tabs",role:"tablist",children:o.item.categories.map((r,f)=>e.jsx("button",{type:"button",role:"tab","aria-selected":C===f,className:`gestion-cat-tab-btn ${C===f?"active":""}`,onClick:()=>y(f),children:r.name},r.name))}),e.jsx("ul",{className:"requirements-list",style:{marginTop:"0.9rem"},children:o.item.categories[C].items.map((r,f)=>e.jsxs("li",{children:[e.jsx(te,{size:16,className:"req-icon"}),e.jsx("span",{children:r})]},f))})]}),o.item.requirements&&o.item.requirements.length>0&&e.jsxs("div",{className:"gestion-detail-section",children:[e.jsxs("h4",{children:[e.jsx(te,{size:16}),e.jsx("span",{children:"Requisitos y Documentación"})]}),e.jsx("ul",{className:"requirements-list",children:o.item.requirements.map((r,f)=>e.jsxs("li",{children:[e.jsx(te,{size:16,className:"req-icon"}),e.jsx("span",{children:r})]},f))})]}),o.item.costs&&e.jsxs("div",{className:"gestion-detail-section",children:[e.jsxs("h4",{children:[e.jsx(Ra,{size:16}),e.jsx("span",{children:o.item.costsTitle||"Costos del Trámite"})]}),e.jsx("div",{className:"gestion-cost-table-wrap",children:e.jsxs("table",{className:"gestion-cost-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Categoría / Concepto"}),e.jsx("th",{children:"Arancel Oficial"})]})}),e.jsx("tbody",{children:o.item.costs.map(r=>e.jsxs("tr",{children:[e.jsx("td",{children:r.label}),e.jsx("td",{children:e.jsx("strong",{children:r.amount})})]},r.label))})]})})]}),o.item.notes&&o.item.notes.length>0&&e.jsxs("div",{className:"gestion-notes-box",children:[e.jsx(Be,{size:18,style:{flexShrink:0,marginTop:"2px",color:"#0b2265"}}),e.jsx("div",{children:o.item.notes.map((r,f)=>e.jsx("p",{children:r},f))})]}),o.item.pdfUrl&&e.jsxs("div",{className:"gestion-detail-section",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"0.75rem",marginBottom:"0.75rem"},children:[e.jsxs("h4",{style:{marginBottom:0},children:[e.jsx(R,{size:16}),e.jsx("span",{children:o.item.pdfLabel||"Documento PDF Oficial"})]}),e.jsxs("div",{style:{display:"flex",gap:"0.6rem",flexWrap:"wrap"},children:[e.jsxs("a",{href:o.item.pdfUrl,target:"_blank",rel:"noopener noreferrer",className:"btn-source-doc",children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Abrir PDF en pestaña"})]}),e.jsxs("a",{href:o.item.pdfUrl,download:!0,className:"btn-download-doc",children:[e.jsx(I,{size:14}),e.jsx("span",{children:"Descargar PDF"})]})]})]}),e.jsx("div",{className:"gestion-pdf-viewer-frame",children:e.jsx("iframe",{src:o.item.pdfUrl,title:o.item.title,style:{width:"100%",height:"460px",border:0,display:"block"}})})]})]}),e.jsxs("div",{className:"modal-footer",style:{padding:"1rem 1.5rem",background:"#f8fafc",borderTop:"1px solid #e2e8f0",marginTop:0},children:[e.jsxs("button",{type:"button",className:"btn btn-outline-dark",onClick:a,children:[e.jsx(X,{size:15}),e.jsx("span",{children:"Volver a Gestiones"})]}),o.item.pdfUrl&&e.jsxs("a",{href:o.item.pdfUrl,download:!0,className:"btn btn-navy",children:[e.jsx(I,{size:15}),e.jsx("span",{children:"Descargar Documento PDF"})]})]})]})})]})}function Ti(){const[t,n]=d.useState(()=>window.location.hash||"#inicio"),[u,p]=d.useState(""),[h,g]=d.useState("Todos"),[o,b]=d.useState(null),[C,y]=d.useState(!1),[A,a]=d.useState(!1),[l,i]=d.useState(!1),r=d.useRef(null);d.useEffect(()=>{const m=()=>{const v=window.location.hash||"#inicio";if(n(v),["#historia","#lugares-historicos","#lugares-y-edificios-historicos","#barrios","#recreacion","#recreacion-y-espacios-publicos","#eventos","#mercados-ferias","#mercados-y-ferias","#intendente","#intendente-municipal","#junta-municipal","#concejales","#concejales-municipales","#directores","#directores-municipales","#gabinete","#denuncias-consultas","#denuncias","#formulario-transparencia","#ordenanzas-municipales","#ordenanzas","#normativas-legales-vigentes","#normativas","#resoluciones-municipales","#resoluciones","#fonacide","#fonacide/plan-obras-priorizadas","#consejo-del-fonacide","#presupuesto-general","#presupuesto","#patip","#matriz-patip","#plan-anual-patip","#ley-5189","#ley-5189/nomina-salarial-vigente","#salarios-de-funcionarios","#estructura-remuneraciones","#ley-5282","#informacion-publica","#ley-7089","#conflicto-de-intereses","#gestiones-municipales"].includes(v)||v.startsWith("#gestiones-municipales/")||v==="#inicio"||!v)window.scrollTo({top:0,behavior:"smooth"});else if(v==="#licencia-conducir"||v==="#registro-conducir"){const D=re.find(L=>L.id==="licencia-conducir");D&&b(D),setTimeout(()=>{const L=document.getElementById("gestiones");L&&L.scrollIntoView({behavior:"smooth"})},100)}else if(v==="#habilitacion-vehicular"||v==="#habilitacion-rodados"){const D=re.find(L=>L.id==="habilitacion-vehicular");D&&b(D),setTimeout(()=>{const L=document.getElementById("gestiones");L&&L.scrollIntoView({behavior:"smooth"})},100)}else if(v==="#gestiones")setTimeout(()=>{const D=document.getElementById("gestiones");D&&D.scrollIntoView({behavior:"smooth"})},100);else try{const D=document.querySelector(v);D&&D.scrollIntoView({behavior:"smooth"})}catch{}};return m(),window.addEventListener("hashchange",m),()=>window.removeEventListener("hashchange",m)},[]),d.useEffect(()=>{const m=v=>{(v.ctrlKey&&v.key==="k"||v.key==="/"&&document.activeElement.tagName!=="INPUT")&&(v.preventDefault(),a(!0))};return window.addEventListener("keydown",m),()=>window.removeEventListener("keydown",m)},[]),d.useEffect(()=>{let m=!1;const v=()=>{m||(window.requestAnimationFrame(()=>{i(window.scrollY>400),m=!1}),m=!0)};return window.addEventListener("scroll",v,{passive:!0}),()=>window.removeEventListener("scroll",v)},[]);const f=d.useMemo(()=>{const m=u.trim().toLowerCase();return re.filter(v=>h==="Todos"||v.tag.toLowerCase()===h.toLowerCase()?m?(v.title+" "+v.description+" "+v.tag).toLowerCase().includes(m):!0:!1)},[u,h]),N=d.useCallback(()=>{window.scrollTo({top:0,behavior:"smooth"})},[]),E=d.useCallback(()=>{window.location.hash="#inicio",window.scrollTo({top:0,behavior:"smooth"})},[]),c=()=>{if(t==="#gestiones-municipales"||t.startsWith("#gestiones-municipales/")){const m=t.startsWith("#gestiones-municipales/")?t.slice(23):"";return e.jsx(Mi,{selectedItemSlug:m,onBackToHome:E})}switch(t){case"#historia":return e.jsx(Ni,{onBackToHome:E});case"#lugares-historicos":case"#lugares-y-edificios-historicos":return e.jsx(Ai,{onBackToHome:E});case"#barrios":return e.jsx(ji,{onBackToHome:E});case"#recreacion":case"#recreacion-y-espacios-publicos":return e.jsx(xi,{onBackToHome:E});case"#eventos":return e.jsx(Ii,{onBackToHome:E});case"#mercados-ferias":case"#mercados-y-ferias":return e.jsx(Li,{onBackToHome:E});case"#intendente":case"#intendente-municipal":case"#biografia-intendente":return e.jsx(we,{defaultTab:"intendente",onBackToHome:E},t);case"#junta-municipal":case"#junta":case"#concejales":case"#concejales-municipales":return e.jsx(we,{defaultTab:"junta",onBackToHome:E},t);case"#directores":case"#directores-municipales":case"#gabinete":return e.jsx(we,{defaultTab:"directores",onBackToHome:E},t);case"#denuncias-consultas":case"#denuncias":case"#formulario-transparencia":return e.jsx(w,{defaultTab:"denuncias",onBackToHome:E},t);case"#ordenanzas-municipales":case"#ordenanzas":case"#normativas-legales-vigentes":case"#normativas":return e.jsx(w,{defaultTab:"ordenanzas",onBackToHome:E},t);case"#resoluciones-municipales":case"#resoluciones":return e.jsx(w,{defaultTab:"resoluciones",onBackToHome:E},t);case"#fonacide":case"#consejo-del-fonacide":return e.jsx(w,{defaultTab:"fonacide",onBackToHome:E},t);case"#fonacide/plan-obras-priorizadas":return e.jsx(w,{defaultTab:"fonacide",defaultFonacideView:!0,onBackToHome:E},t);case"#presupuesto-general":case"#presupuesto":return e.jsx(w,{defaultTab:"presupuesto",onBackToHome:E},t);case"#patip":case"#matriz-patip":case"#plan-anual-patip":return e.jsx(w,{defaultTab:"patip",onBackToHome:E},t);case"#patip/control-interno-mecip":return e.jsx(w,{defaultTab:"patip",defaultMecipView:!0,onBackToHome:E},t);case"#ley-5189":case"#salarios-de-funcionarios":case"#estructura-remuneraciones":return e.jsx(w,{defaultTab:"ley5189",onBackToHome:E},t);case"#ley-5189/nomina-salarial-vigente":return e.jsx(w,{defaultTab:"ley5189",defaultNominaView:!0,onBackToHome:E},t);case"#ley-5282":case"#informacion-publica":return e.jsx(w,{defaultTab:"ley5282",onBackToHome:E},t);case"#ley-7089":case"#conflicto-de-intereses":return e.jsx(w,{defaultTab:"ley7089",onBackToHome:E},t);default:return e.jsxs(e.Fragment,{children:[e.jsx(Ha,{}),e.jsx("section",{className:"featured-docs-section","aria-label":"Documentos y normativas de interés",children:e.jsxs("div",{className:"container",children:[e.jsxs("div",{className:"section-header-compact",children:[e.jsx("span",{className:"eyebrow-accent",children:"PORTAL MUNICIPAL DE LUQUE"}),e.jsx("h2",{children:"Documentos y Disposiciones Oficiales"}),e.jsx("p",{children:"Acceso directo a las normativas, organigramas y reglamentos de la administración pública municipal."})]}),e.jsxs("div",{className:"grid-cards",children:[e.jsxs("div",{className:"card",children:[e.jsx("div",{className:"card-top-icon",children:e.jsx(Da,{size:24})}),e.jsx("h3",{children:"📋 Manual de Funciones"}),e.jsx("p",{children:"Descripciones de las actividades que desarrollan cada puesto en todas las unidades misionales y de asesoramiento de la Municipalidad de Luque."}),e.jsxs("button",{type:"button",className:"btn-link",onClick:()=>y(!0),style:{background:"transparent",border:0,padding:0,cursor:"pointer"},children:[e.jsx("span",{children:"VER MANUAL"}),e.jsx("span",{className:"arrow-sym",children:"→"})]})]}),e.jsxs("div",{className:"card",children:[e.jsx("div",{className:"card-top-icon",children:e.jsx(Ma,{size:24})}),e.jsx("h3",{children:"🏢 Organigrama Municipal"}),e.jsx("p",{children:"Representación gráfica de la estructura municipal y esquema sobre las relaciones jerárquicas, secretarías y direcciones en vigor."}),e.jsxs("a",{className:"btn-link",href:"#directores",children:[e.jsx("span",{children:"VER ORGANIGRAMA"}),e.jsx("span",{className:"arrow-sym",children:"→"})]})]}),e.jsxs("div",{className:"card",children:[e.jsx("div",{className:"card-top-icon",children:e.jsx(Ta,{size:24})}),e.jsx("h3",{children:"🚦 Ordenanza de Tránsito 05/2024"}),e.jsx("p",{children:"Actualización del Reglamento General de Tránsito con el fin de mejorar la seguridad, el estacionamiento y el bienestar común en Luque."}),e.jsxs("a",{className:"btn-link",href:"#ordenanzas-municipales",children:[e.jsx("span",{children:"VER ORDENANZA"}),e.jsx("span",{className:"arrow-sym",children:"→"})]})]})]}),e.jsx("div",{className:"services-external-cta",children:e.jsxs("a",{href:"#gestiones-municipales",className:"btn btn-navy",children:[e.jsx("span",{children:"Ver Portal Completo de Gestiones por Dirección"}),e.jsx(P,{size:16})]})})]})}),e.jsx("section",{className:"services-section section-pad",id:"gestiones",children:e.jsxs("div",{className:"container",children:[e.jsx(qe,{eyebrow:"ATENCIÓN AL CONTRIBUYENTE",title:"Gestiones y Trámites Municipales",description:"Conocé los requisitos, aranceles, formularios y lugares de gestión para cada trámite en Luque."}),e.jsxs("div",{className:"search-box-wrap",id:"buscar",children:[e.jsxs("div",{className:"search-field",children:[e.jsx(U,{size:20,className:"search-field-icon"}),e.jsx("input",{id:"search-input",ref:r,type:"text",value:u,onChange:m=>p(m.target.value),placeholder:"¿Qué trámite estás buscando? (ej. registro de conducir, habilitación, obras, patentes...)","aria-label":"Buscar trámite municipal"}),u&&e.jsx("button",{className:"clear-search-btn",onClick:()=>p(""),"aria-label":"Borrar búsqueda",children:"×"})]}),e.jsx("div",{className:"category-filters",role:"tablist","aria-label":"Filtrar trámites por dependencia",children:di.map(m=>{const v=m==="Todos"?re.length:re.filter(D=>D.tag.toLowerCase()===m.toLowerCase()).length,q=h===m;return e.jsxs("button",{className:`cat-pill ${q?"active":""}`,onClick:()=>g(m),role:"tab","aria-selected":q,children:[e.jsx("span",{children:m}),e.jsx("span",{className:"cat-count",children:v})]},m)})})]}),e.jsxs("div",{className:"search-results-bar",children:[e.jsxs("span",{children:["Mostrando ",e.jsx("strong",{children:f.length})," ",f.length===1?"gestión":"gestiones",h!=="Todos"&&` en "${h}"`,u&&` para "${u}"`]}),(u||h!=="Todos")&&e.jsx("button",{className:"btn-reset",onClick:()=>{p(""),g("Todos")},children:"Ver todas las gestiones"})]}),e.jsx("div",{className:"services-grid",children:f.map(m=>e.jsxs("div",{className:"service-item-card",onClick:()=>b(m),role:"button",tabIndex:0,onKeyDown:v=>{(v.key==="Enter"||v.key===" ")&&(v.preventDefault(),b(m))},children:[e.jsxs("div",{className:"service-card-top",children:[e.jsx("span",{className:"service-icon-emoji","aria-hidden":"true",children:m.icon}),e.jsx("span",{className:"service-category-badge",children:m.tag})]}),e.jsx("h3",{children:m.title}),e.jsx("p",{children:m.description}),e.jsx("div",{className:"service-card-bottom",children:e.jsxs("span",{className:"service-action-link",children:[e.jsx("span",{children:"Ver requisitos y horarios"}),e.jsx(G,{size:15})]})})]},m.id))}),e.jsx("div",{className:"services-external-cta",children:e.jsxs("a",{href:"#gestiones-municipales",className:"btn btn-navy",children:[e.jsx("span",{children:"Ver Portal Completo de Gestiones por Dirección"}),e.jsx(P,{size:16})]})})]})}),e.jsx("section",{className:"mayor-section",id:"gobierno","aria-label":"Intendencia Municipal de Luque",children:e.jsxs("div",{className:"container mayor-container",children:[e.jsxs("div",{className:"mayor-photo-wrap",children:[e.jsx("img",{src:V.image,alt:`Foto oficial de ${V.name}`,className:"mayor-photo",width:"280",height:"340",loading:"lazy",decoding:"async"}),e.jsxs("div",{className:"mayor-badge-seal",children:[e.jsx("img",{src:"/escudo-luque.png",alt:"Sello de Luque",width:"28",height:"28"}),e.jsx("span",{children:"ADMINISTRACIÓN MUNICIPAL"})]})]}),e.jsxs("div",{className:"mayor-content",children:[e.jsx("span",{className:"eyebrow-accent",children:"GOBIERNO LOCAL · CIUDAD DE LUQUE"}),e.jsx("h2",{children:V.name}),e.jsx("span",{className:"mayor-position",children:V.title}),e.jsx("blockquote",{className:"mayor-quote",children:V.quote}),e.jsxs("div",{className:"mayor-commitments",children:[e.jsxs("div",{className:"commitment-item",children:[e.jsx(za,{size:18,className:"commitment-icon"}),e.jsxs("div",{children:[e.jsx("strong",{children:"Gobierno Transparente"}),e.jsx("small",{children:"Rendición de cuentas continua y control interno MECIP"})]})]}),e.jsxs("div",{className:"commitment-item",children:[e.jsx(ca,{size:18,className:"commitment-icon"}),e.jsxs("div",{children:[e.jsx("strong",{children:"Cercanía con los Barrios"}),e.jsx("small",{children:"Atención a comisiones vecinales y presencia en territorio"})]})]})]}),e.jsxs("div",{className:"mayor-actions",children:[e.jsxs("a",{href:"#junta-municipal",className:"btn btn-navy",children:[e.jsx("span",{children:"Ver Junta Municipal de Luque"}),e.jsx(P,{size:15})]}),e.jsxs("a",{href:"#directores",className:"btn btn-outline-navy",children:[e.jsx("span",{children:"Gabinete de Directores"}),e.jsx(P,{size:15})]})]})]}),e.jsx("div",{className:"services-external-cta",children:e.jsxs("a",{href:"#gestiones-municipales",className:"btn btn-navy",children:[e.jsx("span",{children:"Ver Portal Completo de Gestiones por Dirección"}),e.jsx(P,{size:16})]})})]})}),e.jsx("section",{className:"city-heritage-section",id:"ciudad",children:e.jsxs("div",{className:"heritage-grid",children:[e.jsxs("div",{className:"heritage-image-box",children:[e.jsx("img",{src:"/santuario-luque-opt.jpg",alt:"Santuario Nuestra Señora del Rosario en el centro de Luque",loading:"lazy",decoding:"async",width:"900",height:"600"}),e.jsxs("div",{className:"heritage-image-caption",children:[e.jsx("b",{children:"SANTUARIO NUESTRA SEÑORA DEL ROSARIO"}),e.jsx("span",{children:"Patrimonio arquitectónico, histórico y cultural de Luque"})]})]}),e.jsxs("div",{className:"heritage-text-box",children:[e.jsx("span",{className:"eyebrow-accent",children:"IDENTIDAD, HISTORIA Y CULTURA"}),e.jsx("h2",{children:"Luque: Cuna de la música, el arte de la filigrana y la tradición"}),e.jsx("p",{children:"Sede de la histórica primera estación de tren del Paraguay en 1861 y cuna de maestros artesanos, Luque es la tercera ciudad más importante de la República."}),e.jsxs("p",{children:["Reconocida por sus orfebres en ",e.jsx("strong",{children:"filigrana de oro y plata"}),", la fabricación artesanal de",e.jsx("strong",{children:" arpas y guitarras"}),", y la inquebrantable pasión auriazul de su pueblo."]}),e.jsx("div",{className:"stats-cards-grid",children:mi.map(m=>e.jsxs("div",{className:"stat-box",children:[e.jsx("b",{children:m.value}),e.jsx("span",{className:"stat-title",children:m.label}),e.jsx("small",{children:m.desc})]},m.label))}),e.jsxs("div",{style:{marginTop:"1.8rem",display:"flex",gap:"1rem",flexWrap:"wrap"},children:[e.jsxs("a",{href:"#historia",className:"btn btn-navy",children:[e.jsx("span",{children:"Ver Historia Completa"}),e.jsx(P,{size:15})]}),e.jsxs("a",{href:"#lugares-historicos",className:"btn btn-outline-navy",children:[e.jsx("span",{children:"Lugares y Monumentos"}),e.jsx(P,{size:15})]})]})]}),e.jsx("div",{className:"services-external-cta",children:e.jsxs("a",{href:"#gestiones-municipales",className:"btn btn-navy",children:[e.jsx("span",{children:"Ver Portal Completo de Gestiones por Dirección"}),e.jsx(P,{size:16})]})})]})}),e.jsx("section",{className:"news-municipal-section section-pad",id:"noticias",children:e.jsxs("div",{className:"container",children:[e.jsx(qe,{eyebrow:"COMUNICACIÓN CIUDADANA",title:"Noticias y Actualidad Municipal",description:"Proyectos en marcha, avisos a la comunidad y actividades culturales en los barrios de Luque."}),e.jsx("div",{className:"news-articles-grid",children:ui.map(m=>e.jsxs("article",{className:"news-item-card",children:[e.jsxs("a",{href:m.link||"#noticias",className:"news-item-image-wrap","aria-label":`Leer artículo: ${m.title}`,children:[e.jsx("img",{src:m.image,alt:m.title,loading:"lazy",decoding:"async",width:"600",height:"380"}),e.jsx("span",{className:"news-read-pill",children:m.category})]}),e.jsxs("div",{className:"news-item-body",children:[e.jsxs("div",{className:"news-date-row",children:[e.jsx(qa,{size:13}),e.jsxs("small",{children:[m.date," · ",m.readTime]})]}),e.jsx("h3",{children:m.title}),e.jsx("p",{children:m.summary}),e.jsxs("a",{className:"news-read-more",href:m.link||"#noticias",children:[e.jsx("span",{children:"Leer comunicado"}),e.jsx(P,{size:15})]})]})]},m.title))}),e.jsx("div",{className:"services-external-cta",children:e.jsxs("a",{href:"#gestiones-municipales",className:"btn btn-navy",children:[e.jsx("span",{children:"Ver Portal Completo de Gestiones por Dirección"}),e.jsx(P,{size:16})]})})]})}),e.jsx("section",{className:"transparency-gov-section",id:"transparencia",children:e.jsxs("div",{className:"container transparency-container",children:[e.jsxs("div",{className:"transparency-intro",children:[e.jsxs("div",{className:"transparency-badge",children:[e.jsx(Z,{size:18}),e.jsx("span",{children:"GOBIERNO ABIERTO Y TRANSPARENCIA ACTIVA"})]}),e.jsx("h2",{children:"Control Institucional y Acceso a la Información"}),e.jsxs("p",{children:["Garantizamos el cumplimiento de la ",e.jsx("strong",{children:"Ley 5282/2014"})," de Libre Acceso Ciudadano a la Información, el destino de los fondos del ",e.jsx("strong",{children:"FONACIDE"})," y la rendición periódica del presupuesto municipal."]}),e.jsxs("div",{className:"transparency-buttons",children:[e.jsxs("a",{className:"btn btn-gold",href:"#patip",children:[e.jsx("span",{children:"Portal MECIP y Auditorías"}),e.jsx(P,{size:15})]}),e.jsxs("a",{className:"btn btn-transparency",href:"#fonacide",children:[e.jsx("span",{children:"Consejo FONACIDE"}),e.jsx(G,{size:16})]})]})]}),e.jsxs("div",{className:"transparency-links-panel",children:[e.jsxs("a",{href:"#patip",className:"transparency-row",children:[e.jsxs("div",{className:"transparency-row-text",children:[e.jsx("b",{children:"Control Interno MECIP"}),e.jsx("small",{children:"Informes del Modelo Estándar de Control Interno para Instituciones Públicas"})]}),e.jsx(G,{className:"transparency-row-arrow",size:18})]}),e.jsxs("a",{href:"#ley-5189",className:"transparency-row",children:[e.jsxs("div",{className:"transparency-row-text",children:[e.jsx("b",{children:"Ley 5189/14 (Nóminas y Salarios)"}),e.jsx("small",{children:"Publicación mensual de remuneraciones, viáticos y nómina de funcionarios"})]}),e.jsx(G,{className:"transparency-row-arrow",size:18})]}),e.jsxs("a",{href:"https://www.contrataciones.gov.py/",target:"_blank",rel:"noreferrer",className:"transparency-row",children:[e.jsxs("div",{className:"transparency-row-text",children:[e.jsx("b",{children:"Licitaciones y Contrataciones (DNCP)"}),e.jsx("small",{children:"Procesos de compras públicas transparentes para obras y suministros ↗"})]}),e.jsx(W,{className:"transparency-row-arrow",size:18})]}),e.jsxs("a",{href:"#ordenanzas-municipales",className:"transparency-row",children:[e.jsxs("div",{className:"transparency-row-text",children:[e.jsx("b",{children:"Ordenanzas y Resoluciones"}),e.jsx("small",{children:"Normativas de tránsito, ordenamiento territorial y tributos vigentes"})]}),e.jsx(G,{className:"transparency-row-arrow",size:18})]})]}),e.jsx("div",{className:"services-external-cta",children:e.jsxs("a",{href:"#gestiones-municipales",className:"btn btn-navy",children:[e.jsx("span",{children:"Ver Portal Completo de Gestiones por Dirección"}),e.jsx(P,{size:16})]})})]})}),e.jsx("section",{className:"contact-gov-section section-pad",id:"contacto",children:e.jsxs("div",{className:"container",children:[e.jsx(qe,{eyebrow:"ATENCIÓN AL VECINO",title:"Sede Municipal y Horarios de Atención",description:"Conocé las vías oficiales de contacto, mesa de entrada y ubicación de la Municipalidad de Luque."}),e.jsxs("div",{className:"contact-boxes-grid",children:[e.jsxs("a",{href:"https://maps.google.com/?q=Municipalidad+de+Luque+Guillermo+Leoz",target:"_blank",rel:"noreferrer",className:"contact-box contact-box-link",children:[e.jsx("div",{className:"contact-box-icon",children:e.jsx(F,{size:22})}),e.jsxs("div",{className:"contact-box-content",children:[e.jsx("b",{children:"Sede Central"}),e.jsx("small",{children:"Avda. Guillermo Leoz esq. Pasaje Santa Catalina, Luque"}),e.jsx("span",{className:"contact-link-action",children:"Abrir mapa en Google Maps ↗"})]})]}),e.jsxs("div",{className:"contact-box",children:[e.jsx("div",{className:"contact-box-icon",children:e.jsx(wa,{size:22})}),e.jsxs("div",{className:"contact-box-content",children:[e.jsx("b",{children:"Horario de Atención y Cajas"}),e.jsx("small",{children:"Lunes a viernes de 07:00 a 13:00 hs | Sábados de 07:00 a 11:00 hs"}),e.jsx("span",{className:"contact-note-tag",children:"Mesa de Entrada y Tránsito abiertas"})]})]}),e.jsxs("a",{href:"tel:+59521642215",className:"contact-box contact-box-link",children:[e.jsx("div",{className:"contact-box-icon",children:e.jsx(ce,{size:22})}),e.jsxs("div",{className:"contact-box-content",children:[e.jsx("b",{children:"Central Telefónica"}),e.jsx("small",{children:"+59521 642-215 int.161 / (021) 642 217"}),e.jsx("span",{className:"contact-link-action",children:"Llamar a la central ↗"})]})]}),e.jsxs("div",{className:"contact-box",children:[e.jsx("div",{className:"contact-box-icon",children:e.jsx(Ge,{size:22})}),e.jsxs("div",{className:"contact-box-content",children:[e.jsx("b",{children:"Mesa de Entrada y Correo"}),e.jsx("small",{children:"Consultas y expedientes institucionales"}),e.jsx("span",{className:"contact-note-tag",children:"contacto@luque.gov.py"})]})]})]}),e.jsx("div",{className:"services-external-cta",children:e.jsxs("a",{href:"#gestiones-municipales",className:"btn btn-navy",children:[e.jsx("span",{children:"Ver Portal Completo de Gestiones por Dirección"}),e.jsx(P,{size:16})]})})]})})]})}};return e.jsxs(e.Fragment,{children:[e.jsx(_a,{onOpenSearch:()=>a(!0)}),e.jsx("main",{id:"main-content",children:c()}),e.jsxs("footer",{className:"footer-gov",children:[e.jsxs("div",{className:"container footer-gov-top",children:[e.jsxs("div",{className:"footer-brand-column",children:[e.jsxs("div",{className:"footer-brand-header",children:[e.jsx("img",{src:"/escudo-luque.png",alt:"Escudo Municipal de Luque",className:"footer-escudo",width:"48",height:"48"}),e.jsxs("div",{className:"footer-brand-title",children:[e.jsx("b",{children:"SOMOS LUQUE"}),e.jsx("small",{children:"Municipalidad de Luque · República del Paraguay"})]})]}),e.jsx("p",{className:"footer-text",children:"Portal ciudadano de la Municipalidad de Luque. Comprometidos con el desarrollo urbano, la preservación de nuestra cultura y la transparencia al servicio de cada habitante luqueño."})]}),e.jsxs("div",{className:"footer-links-column",children:[e.jsx("h4",{children:"Secciones del Portal"}),e.jsxs("ul",{children:[e.jsx("li",{children:e.jsx("a",{href:"#historia",children:"Historia de Luque"})}),e.jsx("li",{children:e.jsx("a",{href:"#lugares-historicos",children:"Lugares Históricos"})}),e.jsx("li",{children:e.jsx("a",{href:"#barrios",children:"Barrios y Compañías"})}),e.jsx("li",{children:e.jsx("a",{href:"#recreacion",children:"Espacios Públicos"})}),e.jsx("li",{children:e.jsx("a",{href:"#eventos",children:"Eventos y Festividades"})}),e.jsx("li",{children:e.jsx("a",{href:"#mercados-ferias",children:"Mercados y Ferias"})}),e.jsx("li",{children:e.jsx("a",{href:"#intendente",children:"Intendente Municipal"})}),e.jsx("li",{children:e.jsx("a",{href:"#junta-municipal",children:"Junta Municipal"})}),e.jsx("li",{children:e.jsx("a",{href:"#ordenanzas-municipales",children:"Transparencia y FONACIDE"})})]})]}),e.jsxs("div",{className:"footer-links-column",children:[e.jsx("h4",{children:"Enlaces del Estado"}),e.jsxs("ul",{children:[e.jsx("li",{children:e.jsx("a",{href:"https://informacionpublica.paraguay.gov.py/",target:"_blank",rel:"noreferrer",children:"Portal de Información Pública ↗"})}),e.jsx("li",{children:e.jsx("a",{href:"https://www.contrataciones.gov.py/",target:"_blank",rel:"noreferrer",children:"Contrataciones Públicas (DNCP) ↗"})}),e.jsx("li",{children:e.jsx("a",{href:"https://www.contraloria.gov.py/",target:"_blank",rel:"noreferrer",children:"Contraloría General (CGR) ↗"})}),e.jsx("li",{children:e.jsx("a",{href:"https://www.policianacional.gov.py/",target:"_blank",rel:"noreferrer",children:"Policía Nacional ↗"})})]})]})]}),e.jsx("div",{className:"footer-gov-bottom",children:e.jsxs("div",{className:"container footer-gov-bottom-inner",children:[e.jsxs("span",{children:["© ",new Date().getFullYear()," Municipalidad de Luque. Portal Ciudadano Optimizado."]}),e.jsx("span",{children:"Luque, Departamento Central · Paraguay"})]})})]}),e.jsx(vi,{isOpen:A,onClose:()=>a(!1),onSelectService:m=>b(m)}),o&&e.jsx(Ei,{service:o,onClose:()=>b(null)}),C&&e.jsx("div",{className:"resolucion-modal-backdrop",role:"dialog","aria-modal":"true","aria-labelledby":"manual-funciones-title",onClick:m=>{m.target===m.currentTarget&&y(!1)},children:e.jsxs("div",{className:"resolucion-modal-container gestion-detail-modal",children:[e.jsxs("div",{className:"resolucion-modal-header",children:[e.jsxs("div",{children:[e.jsx("span",{style:{background:"#f5a623",color:"#0b2265",fontWeight:"800",fontSize:"0.74rem",padding:"3px 9px",borderRadius:"4px",textTransform:"uppercase"},children:"DOCUMENTO INSTITUCIONAL"}),e.jsx("h3",{id:"manual-funciones-title",children:"Manual de Funciones de la Municipalidad de Luque"})]}),e.jsx("button",{type:"button",className:"resolucion-modal-close",onClick:()=>y(!1),"aria-label":"Cerrar Manual de Funciones",children:e.jsx(k,{size:20})})]}),e.jsxs("div",{className:"resolucion-modal-body",children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"0.75rem",marginBottom:"0.85rem"},children:[e.jsx("span",{style:{fontSize:"0.86rem",color:"#475569",fontWeight:600},children:"Descripciones de cargos y funciones — Repositorio local del portal"}),e.jsxs("div",{style:{display:"flex",gap:"0.6rem",flexWrap:"wrap"},children:[e.jsxs("a",{href:"./documentos/manual-de-funciones.pdf",target:"_blank",rel:"noopener noreferrer",className:"btn-source-doc",children:[e.jsx(T,{size:14}),e.jsx("span",{children:"Abrir PDF en pestaña"})]}),e.jsxs("a",{href:"./documentos/manual-de-funciones.pdf",download:"Manual_de_Funciones_Municipalidad_Luque.pdf",className:"btn-download-doc",children:[e.jsx(I,{size:14}),e.jsx("span",{children:"Descargar PDF"})]})]})]}),e.jsx("div",{className:"gestion-pdf-viewer-frame",children:e.jsx("iframe",{src:"./documentos/manual-de-funciones.pdf",title:"Manual de Funciones de la Municipalidad de Luque",style:{width:"100%",height:"500px",border:0,display:"block"}})})]}),e.jsxs("div",{className:"modal-footer",style:{padding:"1rem 1.5rem",background:"#f8fafc",borderTop:"1px solid #e2e8f0",marginTop:0},children:[e.jsx("button",{type:"button",className:"btn btn-outline-dark",onClick:()=>y(!1),children:"Cerrar"}),e.jsxs("a",{href:"./documentos/manual-de-funciones.pdf",download:"Manual_de_Funciones_Municipalidad_Luque.pdf",className:"btn btn-navy",children:[e.jsx(I,{size:15}),e.jsx("span",{children:"Descargar Manual de Funciones"})]})]})]})}),l&&e.jsx("button",{className:"scroll-top-floating",onClick:N,"aria-label":"Volver arriba",title:"Volver arriba",children:e.jsx(Pe,{size:22})})]})}Va.createRoot(document.getElementById("root")).render(e.jsx(Ua.StrictMode,{children:e.jsx(Ti,{})}));
