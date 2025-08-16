// function init(){
//     gsap.registerPlugin(ScrollTrigger);

// const locoScroll = new LocomotiveScroll({
//   el: document.querySelector(".main"),
//   smooth: true
// });
// locoScroll.on("scroll", ScrollTrigger.update);
// ScrollTrigger.scrollerProxy(".main", {
//   scrollTop(value) {
//     return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
//   },
//   getBoundingClientRect() {
//     return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
//   },
//   pinType: document.querySelector(".main").style.transform ? "transform" : "fixed"
// });
// ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
// ScrollTrigger.refresh();
// }
// init()
// var curs = document.querySelector(".cursor")
// var main = document.querySelector(".main")
// main.addEventListener("mousemove",function(dets){
//   curs.style.left=dets.x+"pxc"
//   curs.style.top=dets.y + "pxc"
// })
// var tl = gsap.timeline({
//   scrollTrigger:{
//     trigger:".banner h1",
//     scroller:".main",
//     markers:true,
//     start:"top 12%",
//     end:"top -2%",
//     scrub:3
// }
// })
// tl.to(".banner h1",{
//     x:-100,
// }, "heh")
// tl.to(".banner h2",{
//     x:70,
// }, "heh")
// // var tl2 = gsap.timeline({
// //   scrollTrigger:{
// //     trigger:".banner h1",
// //     scroller:".main",
// //     markers:true,
// //     start:"top -220%",
// //     end:"top -302%",
// //     scrub:3
// }
// })
// // tl .to(".page3",{
// //   backgroundColor:" #fff"
// // })
// var path = "M 10 100 Q 500 100 990 100"
// var finalpath = "M 10 100 Q 500 100 990 100"
// var string = document.querySelector(".string")
 
// string.addEventListener("mousemove",function(dets){
//    path = `M 10 100 Q ${dets.x} ${dets.y} 990 100`
//     gsap.to("svg path",{
//     attr:{d:path},
//     duration: .3,
//     ease: "power3.out"
//    })
// })
// string.addEventListener("mouseleave",function(){
//   gsap.to("svg path",{
//     attr:{d:finalpath},
//     duration: 1.5,
//     ease: "elastic.out(1,.2)"
//   })
// })
//  var tl3 = gsap.timeline({
//   scrollTrigger:{
//   trigger:".page4 h1",
//   scroller:".main",
//   markers:true,
//   start:"top 60%",
//   end:"top 40%",
//   scrub:2,
//   pin:true
//  }
// });
//  tl3
//  .to(".page4 h1",{
//   x:"-70",
//  },"a")
//  tl3
//  .to(".page4 h2",{
//   x:"-70",
//  },"a")
//  .to("#revcar1",{
//   top:"100%",
//  },"a")
//  .to("#revcar2",{
//   top:"90%",
//  },"a")
//  .to("#revcar2",{
//   top:"42%",
//  },"b")
//  .to("#revcar1",{
//   width:"70%",
//   height:"65vh"
//  },"b")
//  .to("#revcar3",{
//   top:"100%",
//  },"b")
//  .to("#revcar3",{
//   top:"30%",
//  },"c")
//  .to("#revcar2",{
//   height:"70vh",
//   with:"70%"
//  },"c")