(() => {
  const pages=[...document.querySelectorAll(".page")];
  const nav=[...document.querySelectorAll(".nav-link")];
  const wipe=document.querySelector(".transition-wipe");
  let active=0, busy=false;

  function goTo(index){
    index=Math.max(0,Math.min(pages.length-1,index));
    if(index===active || busy) return;
    busy=true;
    const old=pages[active], target=pages[index];
    wipe.classList.remove("go"); void wipe.offsetWidth; wipe.classList.add("go");
    old.classList.remove("active"); old.classList.add("leaving");
    window.setTimeout(()=>{
      old.classList.remove("leaving");
      target.classList.add("active");
      target.querySelector(".page-scroll").scrollTo({top:0,behavior:"instant"});
      active=index;
      nav.forEach((n,i)=>n.classList.toggle("active",i===active));
      document.title=["Kochi Padel Club — About","Kochi Padel Open — Kochi Padel Club","Our Vision — Kochi Padel Club","Partners — Kochi Padel Club","Contact — Kochi Padel Club"][active];
      if(active===1) document.querySelectorAll(".event-video").forEach(v=>{v.play().catch(()=>{});});
      busy=false;
    },270);
  }
  // Let each page scroll naturally. When one scroll gesture reaches
  // the page edge, stop there; only a new gesture after the pause advances.
  const scrollPanels=pages.map(page=>page.querySelector(".page-scroll"));
  // Move the home background image gently with the scroll, without moving its content.
  const homePanel=scrollPanels[0];
  if(homePanel){
    let homeMotionFrame=0;
    homePanel.addEventListener("scroll",()=>{
      if(homeMotionFrame) cancelAnimationFrame(homeMotionFrame);
      homeMotionFrame=requestAnimationFrame(()=>{
        const shift=Math.max(-18,Math.min(24,homePanel.scrollTop*0.10));
        pages[0].style.setProperty("--home-image-shift",`${shift.toFixed(1)}px`);
        homeMotionFrame=0;
      });
    },{passive:true});
  }
  // Give the Page 3 court photo the same gentle parallax movement as the home image.
  const visionPanel=scrollPanels[2];
  if(visionPanel){
    let visionMotionFrame=0;
    visionPanel.addEventListener("scroll",()=>{
      if(visionMotionFrame) cancelAnimationFrame(visionMotionFrame);
      visionMotionFrame=requestAnimationFrame(()=>{
        const shift=Math.max(-18,Math.min(24,visionPanel.scrollTop*0.10));
        pages[2].style.setProperty("--vision-image-shift",`${shift.toFixed(1)}px`);
        visionMotionFrame=0;
      });
    },{passive:true});
  }
  const WHEEL_IDLE_MS=15;
  let edgeArmedDirection=0;
  let wheelGestureActive=false;
  let wheelDirection=0;
  let wheelIdleTimer=null;
  let pageChangeLock=false;
  let touchStartY=0;

  function pageEdgeDirection(panel){
    const atBottom=panel.scrollTop+panel.clientHeight>=panel.scrollHeight-4;
    const atTop=panel.scrollTop<=1;
    if(atBottom) return 1;
    if(atTop) return -1;
    return 0;
  }
  function armEdgeIfReached(panel){
    const edge=pageEdgeDirection(panel);
    if(edge && wheelGestureActive && wheelDirection===edge){
      edgeArmedDirection=edge;
    }else if(!edge){
      edgeArmedDirection=0;
    }
  }
  function startWheelGesture(direction){
    wheelGestureActive=true;
    wheelDirection=direction;
    if(wheelIdleTimer) window.clearTimeout(wheelIdleTimer);
    wheelIdleTimer=window.setTimeout(()=>{
      wheelGestureActive=false;
      wheelDirection=0;
      wheelIdleTimer=null;
    },WHEEL_IDLE_MS);
  }
  function changePageFromEdge(direction){
    if(pageChangeLock) return;
    pageChangeLock=true;
    edgeArmedDirection=0;
    goTo(active+direction);
    window.setTimeout(()=>{pageChangeLock=false;},290);
  }

  scrollPanels.forEach((panel,index)=>{
    if(!panel) return;

    // Detect the moment the natural scroll settles at the top or bottom.
    panel.addEventListener("scroll",()=>{
      if(index!==active) return;
      armEdgeIfReached(panel);
    },{passive:true});

    panel.addEventListener("wheel",event=>{
      if(index!==active || busy) return;

      const direction=event.deltaY>0?1:-1;
      const edge=pageEdgeDirection(panel);
      const atEdge=(direction>0&&edge===1)||(direction<0&&edge===-1);

      if(!atEdge){
        // Normal in-page scrolling; this gesture may be the one that reaches the edge.
        startWheelGesture(direction);
        return;
      }

      // Hold at the edge. First gesture only stops; a fresh gesture navigates.
      event.preventDefault();
      event.stopPropagation();

      if(edgeArmedDirection===direction && !wheelGestureActive){
        changePageFromEdge(direction);
        startWheelGesture(direction);
        return;
      }

      if(edgeArmedDirection!==direction){
        edgeArmedDirection=direction;
      }
      startWheelGesture(direction);
    },{passive:false});

    panel.addEventListener("touchstart",event=>{
      if(index===active) touchStartY=event.changedTouches[0].clientY;
    },{passive:true});

    panel.addEventListener("touchend",event=>{
      if(index!==active || busy) return;
      const delta=touchStartY-event.changedTouches[0].clientY;
      const direction=delta>65?1:(delta< -65?-1:0);
      const edge=pageEdgeDirection(panel);
      const atEdge=(direction>0&&edge===1)||(direction<0&&edge===-1);

      if(!atEdge){
        if(direction) edgeArmedDirection=0;
      }else if(edgeArmedDirection===direction){
        changePageFromEdge(direction);
      }else{
        edgeArmedDirection=direction;
      }
      touchStartY=0;
    },{passive:true});
  });
  nav.forEach((n)=>n.addEventListener("click",()=>goTo(Number(n.dataset.go))));
  document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>goTo(Number(b.dataset.go))));
  document.querySelectorAll("[data-next]").forEach(b=>b.addEventListener("click",()=>goTo(active+1)));
  window.addEventListener("keydown",e=>{
    if(["ArrowRight","PageDown"].includes(e.key)){e.preventDefault();goTo(active+1);}
    if(["ArrowLeft","PageUp"].includes(e.key)){e.preventDefault();goTo(active-1);}
  });
  // Custom cursor with a smooth trailing ring on desktop.
  if(window.matchMedia("(pointer:fine)").matches){
    document.body.classList.add("cursor-ready");
    const ring=document.querySelector(".cursor-ring"),dot=document.querySelector(".cursor-dot");
    let rx=innerWidth/2,ry=innerHeight/2,tx=rx,ty=ry;
    window.addEventListener("pointermove",e=>{
      tx=e.clientX;ty=e.clientY;
      dot.style.left=tx+"px";dot.style.top=ty+"px";
    },{passive:true});
    function follow(){rx+=(tx-rx)*.18;ry+=(ty-ry)*.18;ring.style.left=rx+"px";ring.style.top=ry+"px";requestAnimationFrame(follow);}
    follow();
    document.querySelectorAll("a,button").forEach(el=>{
      el.addEventListener("pointerenter",()=>document.body.classList.add("cursor-hover"));
      el.addEventListener("pointerleave",()=>document.body.classList.remove("cursor-hover"));
    });
  }
  // Scroll-triggered reveal animations across every page and its content.
  if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window){
    document.querySelectorAll(".page-scroll").forEach(scroller=>{
      const targets=scroller.querySelectorAll(
        ":scope > *, .page-kicker, .about-hero > *, .about-copy > *, .event-content > *, " +
        ".event-story > *, .stats-grid > *, .event-gallery > *, .vision-hero > *, " +
        ".vision-card, .vision-copy > *, .sponsor-hero > *, .title-sponsor-card > *, " +
        ".sponsor-group, .contact-hero > *, .contact-grid > *, .contact-bottom > *, " +
        ".gallery-grid > *, .gallery-item, img, video"
      );
      const unique=[...new Set(targets)].filter(el=>
        !el.matches(".page-scroll") && !el.classList.contains("no-reveal")
      );
      unique.forEach((el,i)=>{
        el.classList.add("scroll-reveal");
        el.style.setProperty("--reveal-delay",`${Math.min(i%4,3)*75}ms`);
      });
      const observer=new IntersectionObserver(entries=>{
        entries.forEach(entry=>{
          if(entry.isIntersecting){
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },{root:scroller,threshold:.08,rootMargin:"0px 0px -5% 0px"});
      unique.forEach(el=>observer.observe(el));
    });
  }
  // Start event video muted, inline and autoplay; retry after first user interaction if browser delays it.
  document.querySelectorAll(".event-video,.event-video-blur").forEach(v=>{
    v.muted=true;v.loop=true;v.playsInline=true;
    v.play().catch(()=>{document.addEventListener("pointerdown",()=>v.play().catch(()=>{}),{once:true});});
  });
})();
