import { useEffect, useState } from "react";
import { ArrowRight, Check, Gift, ChevronLeft, ChevronRight } from "lucide-react";
import { getResultProfile, type QuizAnswers } from "@/lib/quiz";
import p1 from "@/assets/croche-criadora-1.jpeg.asset.json";
import p2 from "@/assets/croche-criadora-2.jpeg.asset.json";
import p3 from "@/assets/croche-criadora-3.jpeg.asset.json";
import p4 from "@/assets/croche-criadora-4.jpeg.asset.json";
import p5 from "@/assets/croche-criadora-5.jpeg.asset.json";
import p6 from "@/assets/croche-criadora-6.jpeg.asset.json";
import p7 from "@/assets/croche-criadora-7.jpeg.asset.json";
import p8 from "@/assets/croche-criadora-8.jpeg.asset.json";
const photos=[p1,p2,p3,p4,p5,p6,p7,p8];
const bonuses=[["Catálogo com 30 Modelos de Bolsas","Inspiração para suas próximas peças."],["Guia de Materiais para Iniciantes","Conheça os fios, agulhas e acessórios."],["Calculadora de Precificação","Calcule custos e valorize seu trabalho."],["Guia para Divulgar suas Criações","Aprenda a apresentar e divulgar suas bolsas."]];
export function TrainingPreviewScreen({answers}:{answers:QuizAnswers}) {
 const profile=getResultProfile(answers);
 const [current,setCurrent]=useState(0);
 useEffect(() => {
   if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
   const layer = document.createElement("div");
   layer.setAttribute("aria-hidden", "true");
   Object.assign(layer.style, {position:"fixed", inset:"0", zIndex:"100", pointerEvents:"none", overflow:"hidden"});
   document.body.appendChild(layer);
   const animations: Animation[] = [];
   const colors = ["#602C40","#BC7D91","#D9A441","#E8A9BB","#99536C"];
   for (let i=0;i<120;i++) {
     const piece=document.createElement("span");
     const left=i%2===0;
     const x=(left?1:-1)*(window.innerWidth*(0.15+Math.random()*0.65));
     const y=window.innerHeight*(0.25+Math.random()*0.4);
     Object.assign(piece.style,{position:"absolute",left:left?"5%":"95%",top:"35%",width:`${6+Math.random()*5}px`,height:`${8+Math.random()*7}px`,background:colors[i%colors.length],borderRadius:i%3===0?"50%":"2px",opacity:"0"});
     layer.appendChild(piece);
     animations.push(piece.animate([
       {transform:"translate(0,0) rotate(0deg)",opacity:0},
       {transform:"translate(0,0) rotate(0deg)",opacity:1,offset:0.03},
       {transform:`translate(${x}px,-${y}px) rotate(220deg)`,opacity:1,offset:0.35},
       {transform:`translate(${x*1.2}px,${window.innerHeight}px) rotate(900deg)`,opacity:0}
     ],{duration:2800+Math.random()*900,delay:200+(i%3)*350+Math.random()*180,easing:"ease-out",fill:"both"}));
   }
   const timer=window.setTimeout(()=>layer.remove(),4900);
   return ()=>{window.clearTimeout(timer);animations.forEach(a=>a.cancel());layer.remove();};
 },[]);
 const move=(n:number)=>setCurrent(i=>(i+n+photos.length)%photos.length);
 return <><main className="min-h-screen bg-background px-4 pt-5 pb-28"><div className="mx-auto max-w-md space-y-7">
 <div className="h-1 rounded-full bg-primary" aria-hidden="true"/>
 <header className="quiz-celebration rounded-xl border border-primary/20 p-6 text-center shadow-sm"><h1 className="text-5xl italic leading-tight tracking-tight text-primary font-heading font-normal">Parabéns!</h1><p className="mt-3 text-sm leading-relaxed">Seu plano está pronto!</p><p className="mt-2 font-bold text-primary">{profile.focus}</p><p className="mt-2 text-sm">Aprenda no seu ritmo e comece a criar suas próprias bolsas.</p></header>
 <section><h2 className="mb-4 text-center  text-2xl text-primary font-heading font-normal">Olha tudo que você terá acesso na formação Fio &amp; Forma</h2><ul className="space-y-2">{["Formação completa do zero à bolsa pronta","Videoaulas passo a passo","Modelos para dia a dia, festa e estilo tote","Estruturação e acabamento profissional","Lista de fornecedores, fios e materiais","Guia de vendas e precificação"].map(f=><li key={f} className="flex gap-2 rounded-lg bg-secondary p-3 text-sm"><Check className="size-5 shrink-0 text-cta"/>{f}</li>)}</ul></section>
 <section className="space-y-3 text-center"><h2 className="text-2xl text-primary font-heading font-normal">Inspire-se com lindas bolsas de crochê</h2><div className="relative overflow-hidden rounded-xl"><img src={photos[current]!.url} alt={`Inspiração de bolsa ${current+1} de 8`} className="aspect-[3/4] w-full object-cover"/><button type="button" aria-label="Modelo anterior" onClick={()=>move(-1)} className="absolute left-2 top-1/2 rounded-full bg-card p-2"><ChevronLeft/></button><button type="button" aria-label="Próximo modelo" onClick={()=>move(1)} className="absolute right-2 top-1/2 rounded-full bg-card p-2"><ChevronRight/></button></div><div className="flex justify-center">{photos.map((p,i)=><button key={p.asset_id} type="button" aria-label={`Ver modelo ${i+1}`} aria-current={i===current?"true":undefined} onClick={()=>setCurrent(i)} className="flex size-8 items-center justify-center"><span className={`h-2 rounded-full ${i===current?"w-5 bg-primary":"w-2 bg-primary/20"}`}/></button>)}</div></section>
 <section className="space-y-4"><h2 className="text-center text-2xl leading-tight text-primary font-heading font-normal"><Gift className="mr-2 inline-block size-5 align-middle" aria-hidden="true"/>4 bônus exclusivos na<br/><em className="text-primary-light">formação completa</em></h2>{bonuses.map(([title,desc],i)=><article key={title} className="rounded-xl border-2 border-primary bg-card p-4 shadow-soft"><span className="text-xs font-bold text-primary-light">BÔNUS {i+1}</span><h3 className="font-bold text-primary">{title}</h3><p className="text-sm text-muted-foreground">{desc}</p></article>)}</section>
 <div className="space-y-3"><section id="oferta" className="quiz-offer scroll-mt-4 overflow-hidden rounded-xl border border-primary p-3 text-center shadow-hero"><p className="bg-primary p-3 text-xs font-bold text-primary-foreground">PAGAMENTO ÚNICO • SEM MENSALIDADES</p><div className="rounded-lg bg-card p-5"><p className="font-serif text-xl text-primary">Formação Completa + 4 Bônus</p><p className="font-serif text-4xl text-primary">R$ 47,00</p><a href="#checkout-completo" className="mt-4 flex min-h-14 items-center justify-center rounded-full bg-cta px-4 font-bold text-cta-foreground">QUERO COMPRAR A FORMAÇÃO</a></div></section>
 <img src="/seguranca-oferta.webp" alt="Compra segura e formas de pagamento: cartões, boleto e Pix" width={700} height={100} className="mx-auto block h-auto w-full max-w-[380px] object-contain" loading="lazy" decoding="async"/></div>
 <section className="flex items-center gap-3 rounded-xl border border-gold/40 bg-card p-4"><img src="/garantia-7-dias.webp" alt="Selo de garantia de 7 dias" width={2046} height={2048} className="block h-auto w-24 shrink-0 object-contain sm:w-28" loading="lazy" decoding="async"/><div><h2 className="text-xl text-primary font-heading font-normal">7 dias de garantia</h2><p className="text-sm">Solicite reembolso em até 7 dias após a compra.</p></div></section>
 <section><h2 className="text-center  text-2xl text-primary font-heading font-normal">Dúvidas frequentes</h2>{[["Preciso ter experiência?","Não, a formação começa do zero."],["As aulas são em vídeo?","Sim, com orientações passo a passo."],["Posso estudar no meu ritmo?","Sim, adapte a prática à sua rotina."],["Existe garantia?","Sim, 7 dias após a compra."]].map(([q,a])=><details key={q} className="mb-2 rounded-lg border border-primary/10 bg-card px-3 py-3"><summary className="cursor-pointer font-bold text-sm">{q}</summary><p className="mt-2 text-sm">{a}</p></details>)}</section>
 <footer className="text-center text-xs text-muted-foreground">Os resultados variam conforme a dedicação individual. © 2026 Fio &amp; Forma.</footer></div>
 </main><div className="fixed inset-x-0 bottom-0 z-50 border-t border-primary/10 bg-background px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))]"><a href="#oferta" className="mx-auto flex min-h-14 w-full max-w-md items-center justify-center gap-2 rounded-full bg-cta px-4 text-sm font-extrabold text-cta-foreground">QUERO COMEÇAR AGORA <ArrowRight className="size-4"/></a></div></>;
}
