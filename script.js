(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // text reveals
  var io=new IntersectionObserver(function(es){var n=0;es.forEach(function(e){if(e.isIntersecting){e.target.style.transitionDelay=Math.min(n++*55,220)+'ms';e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.2});
  document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
  // sound bars (decorative, no data)
  var bars=document.querySelector('.bars');
  for(var i=0;i<48;i++){bars.appendChild(document.createElement('i'))}
  if(typeof gsap==='undefined'){document.querySelectorAll('.rv').forEach(function(e){e.classList.add('in')});return}
  gsap.registerPlugin(ScrollTrigger);
  // mobile: the URL bar showing/hiding fires resize events; don't rebuild the pin mid-scroll
  ScrollTrigger.config({ignoreMobileResize:true});
  var mm=gsap.matchMedia();
  var cw=function(){return document.documentElement.clientWidth};
  var vw=function(n){return cw()*n/100};
  var img='.story-img';

  function story(phone){
    var k=phone?1.5:1.5; // final zoom on the cushion
    var tl=gsap.timeline({defaults:{ease:'power2.inOut'},scrollTrigger:{trigger:'#story',start:'top top',end:phone?'+=300%':'+=420%',pin:'.stage',scrub:phone?.3:.8,anticipatePin:phone?0:1,invalidateOnRefresh:true}});
    gsap.set(img,{xPercent:0,yPercent:0,force3D:true});
    // step 1 -> 2: product shifts, new message
    tl.to('.s1',{opacity:0,y:-20,duration:.5},0)
      .to(img,{x:function(){return phone?0:vw(22)},y:function(){return phone?-vw(10):0},scale:phone?1.05:1.08,duration:1},0)
      .fromTo('.s2',{opacity:0,y:24},{opacity:1,y:0,duration:.6},.6)
    // step 2 -> 3
      .to('.s2',{opacity:0,y:-20,duration:.5},1.9)
      .to(img,{x:function(){return phone?0:-vw(27)},y:0,scale:phone?1.1:1.12,rotation:-4,duration:1},1.7)
      .fromTo('.s3',{opacity:0,y:24},{opacity:1,y:0,duration:.6},2.4)
    // step 3 -> 4: close on the cushion
      .to('.s3',{opacity:0,y:-20,duration:.5},3.7)
      .to(img,{x:function(){var el=document.querySelector(img);return .197*el.offsetWidth*k},y:function(){var el=document.querySelector(img);return -.174*el.offsetHeight*k},scale:k,rotation:0,duration:1.1},3.5)
      .fromTo('.s4',{opacity:0,y:24},{opacity:1,y:0,duration:.6},4.2)
    // release: product settles back to centre
      .to('.s4',{opacity:0,duration:.4},5.4)
      .to(img,{x:0,y:0,scale:1,duration:.9},5.3);
  }
  function common(phone){
    // sound bars
    gsap.to('.bars i',{scaleY:function(){return .1+Math.random()*.9},stagger:{each:.02,from:'center'},ease:'none',scrollTrigger:{trigger:'.sound',start:'top 70%',end:'bottom 60%',scrub:true}});
    gsap.fromTo('.sound-img',{yPercent:-4},{yPercent:4,ease:'none',scrollTrigger:{trigger:'.sound',start:'top bottom',end:'bottom top',scrub:true}});
    // hero parallax (desktop only: on phones it fights the layout and the URL bar)
    if(!phone) gsap.to('.hero-img',{yPercent:8,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  }
  mm.add({
    phone:'(max-width:820px) and (prefers-reduced-motion: no-preference)',
    desktop:'(min-width:821px) and (prefers-reduced-motion: no-preference)'
  },function(ctx){var phone=ctx.conditions.phone;if(!phone)story(false);common(phone)});
  mm.add('(prefers-reduced-motion: reduce)',function(){
    // static alternative: show every story message stacked
    document.querySelector('.story').style.height='auto';
    document.querySelectorAll('.st').forEach(function(t){t.style.position='static';t.style.opacity=1;t.style.translate='none';t.style.padding='2rem var(--pad)';t.style.textAlign='left'});
    var s=document.querySelector('.stage');s.style.height='auto';s.style.paddingTop='7rem';
    var im=document.querySelector('.story-img');im.style.position='static';im.style.translate='none';im.style.margin='0 auto';
    
  });
  addEventListener('load',function(){ScrollTrigger.refresh()});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){ScrollTrigger.refresh()});
})();
