import { useEffect, useState } from "react";
import { ArrowRight, Check, Gift, ChevronLeft, ChevronRight } from "lucide-react";
import { getResultProfile, type QuizAnswers } from "@/lib/quiz";
import p1 from "@/assets/bolsa-resultado-01.png.asset.json";
import p2 from "@/assets/bolsa-resultado-02.png.asset.json";
import p3 from "@/assets/bolsa-resultado-03.png.asset.json";
import p4 from "@/assets/bolsa-resultado-04.png.asset.json";
import p5 from "@/assets/bolsa-resultado-05.png.asset.json";
import p6 from "@/assets/bolsa-resultado-06.png.asset.json";
import p7 from "@/assets/bolsa-resultado-07.png.asset.json";
import p8 from "@/assets/bolsa-resultado-08.png.asset.json";
import p9 from "@/assets/bolsa-resultado-09.png.asset.json";
import p10 from "@/assets/bolsa-resultado-10.png.asset.json";
const photos=[p1,p2,p3,p4,p5,p6,p7,p8,p9,p10];
const bonuses = [
  { title: "Catálogo com 30 Modelos de Bolsas", description: "Inspiração para suas próximas peças.", cover: "/bonus/catalogo.webp" },
  { title: "Guia de Materiais para Iniciantes", description: "Conheça os fios, agulhas e acessórios.", cover: "/bonus/materiais.webp" },
  { title: "Calculadora de Precificação", description: "Calcule custos e valorize seu trabalho.", cover: "/bonus/precificacao.webp" },
  { title: "Guia para Divulgar suas Criações", description: "Aprenda a apresentar e divulgar suas bolsas.", cover: "/bonus/divulgacao.webp" },
];

export function TrainingPreviewScreen({answers}:{answers:QuizAnswers}) {
 const profile=getResultProfile(answers);
 const [current,setCurrent]=useState(0);
 const [touchStart,setTouchStart]=useState<{x:number;y:number}|null>(null);
 useEffect(() => {
   const canvas=document.createElement("canvas");
   canvas.setAttribute("aria-hidden","true");
   Object.assign(canvas.style,{position:"fixed",top:"0",left:"0",width:"100vw",height:"100vh",pointerEvents:"none",zIndex:"2147483647"});
   const ctx=canvas.getContext("2d");
   if(!ctx) return;
   document.body.appendChild(canvas);
   const w=window.innerWidth,h=window.innerHeight;
   const dpr=Math.min(window.devicePixelRatio||1,2);
   canvas.width=w*dpr;canvas.height=h*dpr;ctx.scale(dpr,dpr);
   const colors=["#602C40","#C44F79","#D9A441","#E8A9BB","#99536C","#F2C45B"];
   const particles=Array.from({length:180},(_,i)=>{
     const side=i%2===0?1:-1;
     return {x:side===1?w*.06:w*.94,y:h*.48,vx:side*(90+Math.random()*w*.65),vy:-180-Math.random()*h*.85,spin:Math.random()*8-4,angle:Math.random()*6,size:7+Math.random()*7,color:colors[i%colors.length]!,delay:0.25+(i%3)*.65+Math.random()*.15};
   });
   let frame=0;
   const started=performance.now();
   function draw(now:number){
     const t=(now-started)/1000;
     ctx!.clearRect(0,0,w,h);
     for(const p of particles){
       const age=t-p.delay;
       if(age<0||age>4) continue;
       const x=p.x+p.vx*age/(1+age*.65);
       const y=p.y+p.vy*age+230*age*age;
       ctx!.save();ctx!.translate(x,y);ctx!.rotate(p.angle+p.spin*age);
       ctx!.globalAlpha=Math.min(1,(4-age)*2);
       ctx!.fillStyle=p.color;ctx!.fillRect(-p.size/2,-p.size/2,p.size,p.size*1.4);ctx!.restore();
     }
     if(t<6) frame=requestAnimationFrame(draw);else canvas.remove();
   }
   frame=requestAnimationFrame(draw);
   return ()=>{cancelAnimationFrame(frame);canvas.remove();};
 },[]);
 const move=(n:number)=>setCurrent(i=>(i+n+photos.length)%photos.length);
 return <><main className="min-h-screen bg-background px-4 pt-5 pb-28"><div className="mx-auto max-w-md space-y-7">
 <div className="h-1 rounded-full bg-primary" aria-hidden="true"/>
 <header className="quiz-celebration rounded-xl border border-primary/20 p-6 text-center shadow-sm"><h1 className="text-5xl italic leading-tight tracking-tight text-primary font-heading font-normal">Parabéns!</h1><p className="mt-3 text-sm leading-relaxed">Seu plano está pronto!</p><p className="mt-2 font-bold text-primary">{profile.focus}</p><p className="mt-2 text-sm">Aprenda no seu ritmo e comece a criar suas próprias bolsas.</p></header>
 <section><h2 className="mb-4 text-center  text-2xl text-primary font-heading font-normal">Olha tudo que você terá acesso na formação Fio &amp; Forma</h2><ul className="space-y-2">{["Formação completa do zero à bolsa pronta","Videoaulas passo a passo","Modelos para dia a dia, festa e estilo tote","Estruturação e acabamento profissional","Lista de fornecedores, fios e materiais","Guia de vendas e precificação"].map(f=><li key={f} className="flex gap-2 rounded-lg bg-secondary p-3 text-sm"><Check className="size-5 shrink-0 text-cta"/>{f}</li>)}</ul></section>
 <section className="space-y-3 text-center"><h2 className="text-2xl text-primary font-heading font-normal">Inspire-se com lindas bolsas de crochê</h2><div className="relative mx-auto aspect-[4/5] w-full max-w-[280px] overflow-hidden rounded-xl bg-secondary/40" style={{touchAction:"pan-y"}}
 onTouchStart={event=>{const touch=event.touches[0];setTouchStart(touch?{x:touch.clientX,y:touch.clientY}:null);}}
 onTouchEnd={event=>{const touch=event.changedTouches[0];if(touchStart&&touch){const dx=touch.clientX-touchStart.x;const dy=touch.clientY-touchStart.y;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))move(dx<0?1:-1);}setTouchStart(null);}}
 onTouchCancel={()=>setTouchStart(null)}><img src={photos[current]!.url} alt={`Inspiração de bolsa ${current+1} de ${photos.length}`} loading="lazy" decoding="async" className="block h-full w-full rounded-xl object-cover object-center"/><button type="button" aria-label="Modelo anterior" onClick={()=>move(-1)} className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-card p-2 shadow-sm"><ChevronLeft/></button><button type="button" aria-label="Próximo modelo" onClick={()=>move(1)} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-card p-2 shadow-sm"><ChevronRight/></button></div><div className="mx-auto flex max-w-[280px] justify-center">{photos.map((p,i)=><button key={p.asset_id} type="button" aria-label={`Ver modelo ${i+1}`} aria-current={i===current?"true":undefined} onClick={()=>setCurrent(i)} className="flex h-8 min-w-0 flex-1 items-center justify-center"><span className={`h-2 rounded-full ${i===current?"w-5 bg-primary":"w-2 bg-primary/20"}`}/></button>)}</div></section>
 <section aria-labelledby="bonus-title" className="space-y-4">
   <h2 id="bonus-title" className="text-center text-2xl leading-tight text-primary font-heading font-normal">
     <Gift className="mr-2 inline-block size-5 align-middle" aria-hidden="true" />
     4 bônus exclusivos na<br /><em className="text-primary-light">formação completa</em>
   </h2>
   <div className="grid auto-rows-fr gap-4">
     {bonuses.map(({ title, description, cover }, i) => (
       <article key={title} className="grid grid-cols-[clamp(4.75rem,24vw,7rem)_1fr] items-center gap-3 rounded-xl border-2 border-primary bg-card p-3 shadow-soft sm:gap-5 sm:p-4">
         <img
           src={cover}
           alt=""
           width={360}
           height={504}
           loading="lazy"
           decoding="async"
           className="block h-auto w-full object-contain drop-shadow-md"
         />
         <div className="min-w-0 space-y-1">
           <span className="block text-xs font-bold tracking-wider text-primary-light">BÔNUS {i + 1}</span>
           <h3 className="max-w-[12.5em] text-balance font-bold leading-tight text-primary max-[365px]:text-[15px] min-[420px]:text-lg">{title}</h3>
           <p className="max-w-[16em] text-balance text-sm leading-snug text-muted-foreground">{description}</p>
         </div>
       </article>
     ))}
   </div>
 </section>
 <div className="space-y-3">
   <section id="oferta" className="quiz-offer scroll-mt-4 overflow-hidden rounded-xl border border-primary p-3 text-center shadow-hero">
     <p className="bg-primary p-3 text-xs font-bold text-primary-foreground max-[365px]:px-1">PAGAMENTO ÚNICO • SEM MENSALIDADES</p>
     <div className="rounded-lg bg-card p-5 max-[365px]:py-3">
       <img
         src="/formacao-bolsas-croche.webp"
         alt="Área de membros de Bolsas de Crochê no computador, tablet e celular"
         width={1254}
         height={1254}
         className="mx-auto mb-4 block h-auto w-full rounded-lg"
         loading="lazy"
         decoding="async"
       />
       <p className="font-serif text-xl text-primary max-[365px]:text-base">Formação Completa + 4 Bônus</p>
       <p className="font-serif text-4xl text-primary">R$ 37,90</p>
       <a href="#checkout-completo" className="mt-4 flex min-h-14 items-center justify-center rounded-full bg-cta px-4 font-bold text-cta-foreground">
         QUERO COMPRAR A FORMAÇÃO
       </a>
     </div>
   </section>
   <img src="/seguranca-oferta.webp" alt="Compra segura e formas de pagamento: cartões, boleto e Pix" width={700} height={100} className="mx-auto block h-auto w-full max-w-[380px] object-contain" loading="lazy" decoding="async"/>
 </div>
 <section className="flex items-center gap-3 rounded-xl border border-gold/40 bg-card p-4"><img src="/garantia-7-dias.webp" alt="Selo de garantia de 7 dias" width={2046} height={2048} className="block h-auto w-24 shrink-0 object-contain sm:w-28" loading="lazy" decoding="async"/><div><h2 className="text-xl text-primary font-heading font-normal">7 dias de garantia</h2><p className="text-sm">Solicite reembolso em até 7 dias após a compra.</p></div></section>
 <section><h2 className="text-center  text-2xl text-primary font-heading font-normal">Dúvidas frequentes</h2>{[["Preciso ter experiência?","Não, a formação começa do zero."],["As aulas são em vídeo?","Sim, com orientações passo a passo."],["Posso estudar no meu ritmo?","Sim, adapte a prática à sua rotina."],["Existe garantia?","Sim, 7 dias após a compra."]].map(([q,a])=><details key={q} className="mb-2 rounded-lg border border-primary/10 bg-card px-3 py-3"><summary className="cursor-pointer font-bold text-sm">{q}</summary><p className="mt-2 text-sm">{a}</p></details>)}</section>
 <footer className="text-center text-xs text-muted-foreground">Os resultados variam conforme a dedicação individual. © 2026 Fio &amp; Forma.</footer></div>
 </main><div className="fixed inset-x-0 bottom-0 z-50 border-t border-primary/10 bg-background px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))]"><a href="#oferta" className="mx-auto flex min-h-14 w-full max-w-md items-center justify-center gap-2 rounded-full bg-cta px-4 text-sm font-extrabold text-cta-foreground">QUERO COMEÇAR AGORA <ArrowRight className="size-4"/></a></div></>;
}
