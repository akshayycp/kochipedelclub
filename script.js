document.addEventListener("DOMContentLoaded",()=>{
  const loader=document.querySelector(".loader");
  const menu=document.querySelector(".menu-toggle");
  if(menu){menu.addEventListener("click",()=>{const opened=document.body.classList.toggle("menu-open");menu.setAttribute("aria-expanded",String(opened));});}
  document.querySelectorAll(".mobile-menu a").forEach(a=>a.addEventListener("click",()=>{document.body.classList.remove("menu-open");menu?.setAttribute("aria-expanded","false");}));
  if(window.gsap){
    gsap.registerPlugin(ScrollTrigger);
    gsap.to(loader,{autoAlpha:0,duration:.55,delay:.65,onComplete:()=>loader.remove()});
    gsap.from(".hero-title .line>span",{yPercent:115,opacity:0,duration:1.15,stagger:.16,ease:"power4.out",delay:.8});
    gsap.from(".hero-topline,.hero-content .eyebrow,.hero-bottom",{y:24,opacity:0,duration:.8,stagger:.12,ease:"power3.out",delay:1.05});
    gsap.utils.toArray(".reveal").forEach((el)=>{
      if(el.closest(".hero")) return;
      gsap.fromTo(el,{y:42,opacity:0},{y:0,opacity:1,duration:.9,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 88%",once:true}});
    });
    gsap.to(".feature-photo",{yPercent:12,ease:"none",scrollTrigger:{trigger:".feature-image",start:"top bottom",end:"bottom top",scrub:true}});
    gsap.to(".community-bg",{yPercent:10,ease:"none",scrollTrigger:{trigger:".community",start:"top bottom",end:"bottom top",scrub:true}});
    gsap.fromTo(".service-card",{opacity:0},{opacity:1,duration:.7,ease:"power2.out",stagger:0,scrollTrigger:{trigger:".service-grid",start:"top 90%",once:true}});
    gsap.from(".gallery-item",{y:50,opacity:0,stagger:.15,duration:.8,ease:"power3.out",scrollTrigger:{trigger:".gallery-grid",start:"top 82%",once:true}});
    gsap.to(".manifesto-text",{xPercent:-4,ease:"none",scrollTrigger:{trigger:".manifesto",start:"top bottom",end:"bottom top",scrub:true}});
  }else{loader?.remove();}
  if(window.Lenis && window.gsap && window.ScrollTrigger){
    const lenis=new Lenis({duration:1.15,smoothWheel:true,orientation:"vertical",gestureOrientation:"vertical"});
    lenis.on("scroll",ScrollTrigger.update);
    gsap.ticker.add((time)=>lenis.raf(time*1000));
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(link=>{
      link.addEventListener("click",e=>{
        const target=document.querySelector(link.getAttribute("href"));
        if(target){e.preventDefault();lenis.scrollTo(target,{offset:0,duration:1.25});}
      });
    });
  }
  // Smooth custom cursor: a crisp dot with a softly trailing ring.
  const cursorRing=document.querySelector(".custom-cursor-ring");
  const cursorDot=document.querySelector(".custom-cursor-dot");
  const finePointer=window.matchMedia("(pointer:fine)").matches;
  if(finePointer && cursorRing && cursorDot){
    document.body.classList.add("has-custom-cursor");
    let pointerX=window.innerWidth/2, pointerY=window.innerHeight/2;
    const moveDot=(x,y)=>{cursorDot.style.transform=`translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;};
    moveDot(pointerX,pointerY);
    if(window.gsap){
      const ringX=gsap.quickTo(cursorRing,"x",{duration:.34,ease:"power3.out"});
      const ringY=gsap.quickTo(cursorRing,"y",{duration:.34,ease:"power3.out"});
      window.addEventListener("pointermove",e=>{
        pointerX=e.clientX; pointerY=e.clientY;
        moveDot(pointerX,pointerY);
        ringX(pointerX); ringY(pointerY);
      },{passive:true});
    }else{
      window.addEventListener("pointermove",e=>{
        moveDot(e.clientX,e.clientY);
        cursorRing.style.left=e.clientX+"px";
        cursorRing.style.top=e.clientY+"px";
      },{passive:true});
    }
    document.querySelectorAll("a,button").forEach(el=>{
      el.addEventListener("pointerenter",()=>document.body.classList.add("cursor-hover"));
      el.addEventListener("pointerleave",()=>document.body.classList.remove("cursor-hover"));
    });
  }
});