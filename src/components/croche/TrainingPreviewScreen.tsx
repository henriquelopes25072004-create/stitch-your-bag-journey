import { useEffect, useState, type CSSProperties } from "react";
import { ArrowRight, Check, Gift, ShieldCheck, ChevronLeft, ChevronRight } from "lucide-react";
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
 const [celebrate,setCelebrate]=useState(true);
 useEffect(() => {
   const timer=window.setTimeout(()=>setCelebrate(false),3000);
   return ()=>window.clearTimeout(timer);
 },[]);
 const move=(n:number)=>setCurrent(i=>(i+n+photos.length)%photos.length);
 return <main className="min-h-screen bg-background px-4 pt-5 pb-28"><div className="mx-auto max-w-md space-y-7">
 {celebrate && <div aria-hidden="true" className="quiz-confetti pointer-events-none fixed inset-0 z-30 overflow-hidden motion-reduce:hidden">{Array.from({length:64},(_,i)=>{const angle=(i%32)*Math.PI/31;const distance=100+(i*47)%260;return <span key={i} className="quiz-confetti-piece" style={{left:i<32?"12%":"88%",top:"28%",backgroundColor:["#06402A","#A48648","#FFFFFF","#75A98A"][i%4], "--confetti-x":`${Math.cos(angle)*distance*(i<32?1:-1)}px`,"--confetti-y":`${-Math.sin(angle)*distance}px`,"--confetti-fall":`${180+(i*23)%250}px`,"--confetti-spin":`${360+(i*73)%720}deg`,animationDelay:`${(i%8)*35}ms`} as CSSProperties}/>;})}</div>}
 <div className="h-1 rounded-full bg-primary" aria-hidden="true"/>
 <header className="rounded-xl border border-primary/20 bg-secondary p-6 text-center shadow-sm"><h1 className="text-4xl leading-tight tracking-tight text-primary font-heading font-bold uppercase">Parabéns!</h1><p className="mt-3 text-sm leading-relaxed">Você está a um passo de começar sua jornada com <strong>Bolsas de Crochê!</strong></p><p className="mt-3 font-bold text-primary">Seu foco: {profile.focus}</p><p className="mt-2 text-sm">{profile.intro}</p><p className="mt-2 text-sm">Comece com {profile.style.toLowerCase()}, no ritmo de {profile.rhythm.toLowerCase()}.</p></header>
 <section><h2 className="mb-4 text-center  text-2xl text-primary font-heading font-bold uppercase">Olha tudo que você terá acesso na formação Fio &amp; Forma</h2><ul className="space-y-2">{["Formação completa do zero à bolsa pronta","Videoaulas passo a passo","Modelos para dia a dia, festa e estilo tote","Estruturação e acabamento profissional","Lista de fornecedores, fios e materiais","Guia de vendas e precificação"].map(f=><li key={f} className="flex gap-2 rounded-lg bg-secondary p-3 text-sm"><Check className="size-5 shrink-0 text-cta"/>{f}</li>)}</ul></section>
 <section className="space-y-3 text-center"><h2 className="text-2xl text-primary font-heading font-bold uppercase">Inspire-se com lindas bolsas de crochê</h2><div className="relative overflow-hidden rounded-xl"><img src={photos[current]!.url} alt={`Inspiração de bolsa ${current+1} de 8`} className="aspect-[3/4] w-full object-cover"/><button type="button" aria-label="Modelo anterior" onClick={()=>move(-1)} className="absolute left-2 top-1/2 rounded-full bg-card p-2"><ChevronLeft/></button><button type="button" aria-label="Próximo modelo" onClick={()=>move(1)} className="absolute right-2 top-1/2 rounded-full bg-card p-2"><ChevronRight/></button></div><div className="flex justify-center">{photos.map((p,i)=><button key={p.asset_id} type="button" aria-label={`Ver modelo ${i+1}`} aria-current={i===current?"true":undefined} onClick={()=>setCurrent(i)} className="flex size-8 items-center justify-center"><span className={`h-2 rounded-full ${i===current?"w-5 bg-primary":"w-2 bg-primary/20"}`}/></button>)}</div></section>
 <section className="space-y-4"><h2 className="flex items-center justify-center gap-2 text-center  text-2xl text-primary font-heading font-bold uppercase"><Gift className="shrink-0"/> 4 bônus exclusivos na formação completa</h2>{bonuses.map(([title,desc],i)=><article key={title} className="rounded-xl border-2 border-primary p-4"><span className="text-xs font-bold text-cta">BÔNUS {i+1}</span><h3 className="font-bold text-primary">{title}</h3><p className="text-sm text-muted-foreground">{desc}</p></article>)}</section>
 <section id="oferta" className="scroll-mt-4 overflow-hidden rounded-xl border border-primary text-center"><p className="bg-primary p-3 text-xs font-bold text-primary-foreground">PAGAMENTO ÚNICO • SEM MENSALIDADES</p><div className="p-5"><p className="font-serif text-xl text-primary">Formação Completa + 4 Bônus</p><p className="font-serif text-4xl text-primary">R$ 47,00</p><a href="#checkout-completo" className="mt-4 flex min-h-14 items-center justify-center rounded-full bg-primary px-4 font-bold text-primary-foreground">QUERO COMPRAR A FORMAÇÃO</a></div></section>
 <section className="flex items-center gap-3 rounded-xl border border-gold/40 p-4"><ShieldCheck className="size-12 shrink-0 text-gold"/><div><h2 className="text-xl text-primary font-heading font-bold uppercase">7 dias de garantia</h2><p className="text-sm">Solicite reembolso em até 7 dias após a compra.</p></div></section>
 <section><h2 className="text-center  text-2xl text-primary font-heading font-bold uppercase">Dúvidas frequentes</h2>{[["Preciso ter experiência?","Não, a formação começa do zero."],["As aulas são em vídeo?","Sim, com orientações passo a passo."],["Posso estudar no meu ritmo?","Sim, adapte a prática à sua rotina."],["Existe garantia?","Sim, 7 dias após a compra."]].map(([q,a])=><details key={q} className="border-b border-primary/10 py-3"><summary className="cursor-pointer font-bold text-sm">{q}</summary><p className="mt-2 text-sm">{a}</p></details>)}</section>
 <footer className="text-center text-xs text-muted-foreground">Os resultados variam conforme a dedicação individual. © 2026 Fio &amp; Forma.</footer></div>
 <div className="fixed inset-x-0 bottom-0 z-20 border-t bg-background p-3"><a href="#oferta" className="mx-auto flex min-h-14 w-full max-w-md items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-extrabold text-primary-foreground">QUERO COMEÇAR AGORA <ArrowRight className="size-4"/></a></div></main>;
}
