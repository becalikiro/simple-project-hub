import "./zuno-admin.css";
import { useMemo, useState } from "react";
import {
  Activity, AlertCircle, ArrowUpRight, Bell, Bot, Building2, CalendarDays,
  CheckCircle2, ChevronDown, ChevronRight, CreditCard, Download, Ellipsis,
  FileText, Filter, Headphones, LayoutDashboard, LockKeyhole, Menu, MessageCircle,
  MoreHorizontal, Network, Plus, Search, Settings, ShieldCheck, Smartphone,
  Sparkles, Users, Wallet, Webhook, X, Zap, Globe2, CircleHelp
} from "lucide-react";
import {
  Area, AreaChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer,
  Tooltip, XAxis, YAxis
} from "recharts";

const nav = [
  ["VISÃO GERAL", [["Dashboard", LayoutDashboard]]],
  ["GESTÃO DA PLATAFORMA", [["Empresas", Building2], ["Utilizadores", Users], ["Administradores", ShieldCheck], ["WhatsApp", MessageCircle], ["Inteligência Artificial", Sparkles], ["Agentes de IA", Bot], ["Conversas", MessageCircle]]],
  ["GESTÃO COMERCIAL", [["Planos e subscrições", CreditCard], ["Pagamentos", Wallet], ["Financeiro", Activity]]],
  ["CONTROLO E SEGURANÇA", [["Monitorização", Activity], ["Registos de atividades", FileText], ["Segurança e permissões", LockKeyhole]]],
  ["CONFIGURAÇÕES", [["Configurações gerais", Settings], ["Integrações", Network], ["Notificações", Bell], ["Perfil administrativo", Users]]]
] as const;

const companies = [
  ["Nova Era Comércio", "admin@novaera.ao", "Business", "Chat, Faturação", "Ativa"],
  ["Kiala Solutions", "geral@kiala.ao", "Enterprise", "Todos os módulos", "Ativa"],
  ["Mundo Digital AO", "suporte@mundodigital.ao", "Starter", "Agendamentos", "Pendente"],
  ["Ango Prime", "contacto@angoprime.ao", "Business", "Chat, IA", "Ativa"],
  ["Luz & Linha", "hello@luzlinha.ao", "Starter", "Faturação", "Suspensa"]
];
const users = [
  ["Carlos Manuel", "carlos@novaera.ao", "Nova Era Comércio", "Proprietário", "Ativo"],
  ["Ana Domingos", "ana@kiala.ao", "Kiala Solutions", "Administradora", "Ativo"],
  ["Paulo Afonso", "paulo@mundodigital.ao", "Mundo Digital AO", "Utilizador", "Pendente"],
  ["Marta João", "marta@angoprime.ao", "Ango Prime", "Utilizador", "Ativo"]
];
const growth = [
  { month: "Jun", companies: 28 }, { month: "Jul", companies: 34 },
  { month: "Ago", companies: 41 }, { month: "Set", companies: 48 },
  { month: "Out", companies: 57 }, { month: "Nov", companies: 68 }
];
const modules = [{ name: "Zuno Chat", value: 48 }, { name: "Faturação", value: 31 }, { name: "Agendamentos", value: 21 }];
const colors = ["#178a4a", "#75bd91", "#c8e8d4"];

function Badge({ value }: { value: string }) {
  const good = ["Ativa", "Ativo", "Conectado", "Saudável", "Entregue"].includes(value);
  const warn = ["Pendente", "Atenção", "Em análise"].includes(value);
  return <span className={"status " + (good ? "good" : warn ? "warn" : "muted")}><i />{value}</span>;
}
function Metric({ title, value, change, icon: Icon }: { title: string; value: string; change: string; icon: any }) {
  return <article className="metric"><div className="metric-top"><span>{title}</span><i><Icon size={18}/></i></div><strong>{value}</strong><small><span><ArrowUpRight size={13}/>{change}</span> vs. mês anterior</small></article>;
}
function Table({ headers, rows, onAction }: { headers: string[]; rows: string[][]; onAction: (v: string) => void }) {
  return <section className="panel table-panel"><div className="table-tools"><div className="search-field"><Search size={16}/><input placeholder="Pesquisar registos..."/></div><div><button className="btn outline" onClick={() => onAction("Filtros demonstrativos aplicados.")}><Filter size={15}/>Filtrar</button><button className="btn primary" onClick={() => onAction("Formulário de criação demonstrativo.")}><Plus size={15}/>Adicionar</button></div></div><div className="table-scroll"><table><thead><tr>{headers.map(h=><th key={h}>{h}</th>)}<th/></tr></thead><tbody>{rows.map((row,i)=><tr key={i}>{row.map((cell,j)=><td key={j}>{j===0?<b>{cell}</b>:j===row.length-1?<Badge value={cell}/>:cell}</td>)}<td><button className="icon-btn" onClick={()=>onAction("Detalhes de "+row[0]+".")}><Ellipsis size={18}/></button></td></tr>)}</tbody></table></div><div className="table-foot">A apresentar {rows.length} registos demonstrativos <span>1 <ChevronRight size={14}/></span></div></section>;
}

export function ZunoAdmin() {
  const [page, setPage] = useState("Dashboard");
  const [mobile, setMobile] = useState(false);
  const [toast, setToast] = useState("");
  const [modal, setModal] = useState("");
  const [tab, setTab] = useState("Visão geral");
  const [query, setQuery] = useState("");
  const [period, setPeriod] = useState("Últimos 6 meses");
  const notify = (message: string) => { setToast(message); window.setTimeout(() => setToast(""), 2500); };
  const descriptions: Record<string,string> = {
    Dashboard: "Acompanhe o desempenho e a saúde de toda a plataforma.",
    Empresas: "Consulte e acompanhe as organizações registadas na ZUNO.",
    Utilizadores: "Gestão centralizada dos utilizadores das empresas.",
    WhatsApp: "Contas e números ligados através da WhatsApp Business Platform.",
    "Inteligência Artificial": "Consumo, modelos e desempenho dos serviços de IA.",
    "Planos e subscrições": "Gestão demonstrativa de planos e subscrições.",
    Pagamentos: "Acompanhe pagamentos recebidos e pendentes.",
    Financeiro: "Indicadores financeiros consolidados em Kwanza.",
    Monitorização: "Estado operacional dos serviços da plataforma."
  };
  const filtered = useMemo(() => companies.filter(r=>r.join(" ").toLowerCase().includes(query.toLowerCase())),[query]);

  const dashboard = <div className="stack">
    <section className="welcome"><div><small>CENTRO DE CONTROLO ZUNO</small><h2>Bom dia, Administrador.</h2><p>Esta é a visão geral da operação da sua plataforma.</p><div className="live"><i/> Todos os sistemas operacionais <span>·</span> 29 de novembro de 2026</div></div><div className="welcome-mark"><span><Zap size={31}/></span><i/><i/></div></section>
    <div className="section-title"><div><h3>Indicadores principais</h3><p>Resumo da atividade da plataforma</p></div><button className="btn outline" onClick={()=>notify("Relatório demonstrativo preparado.")}><Download size={15}/>Exportar</button></div>
    <div className="metrics">
      <Metric title="Empresas registadas" value="1.284" change="+12,8%" icon={Building2}/>
      <Metric title="Utilizadores" value="8.492" change="+8,4%" icon={Users}/>
      <Metric title="Números WhatsApp" value="936" change="+6,2%" icon={Smartphone}/>
      <Metric title="Conversas realizadas" value="248,6 mil" change="+18,6%" icon={MessageCircle}/>
      <Metric title="Mensagens enviadas" value="1,82 M" change="+14,2%" icon={Activity}/>
      <Metric title="Consumo de IA" value="4,8 M" change="+9,1%" icon={Sparkles}/>
      <Metric title="Subscrições ativas" value="1.106" change="+7,5%" icon={CreditCard}/>
      <Metric title="Receita total" value="18,4 M Kz" change="+11,3%" icon={Wallet}/>
    </div>
    <div className="charts">
      <section className="panel chart-panel"><div className="panel-heading"><div><h3>Crescimento da plataforma</h3><p>Novas empresas registadas ao longo do tempo</p></div><select value={period} onChange={e=>setPeriod(e.target.value)}><option>Últimos 6 meses</option><option>Últimos 12 meses</option><option>Este ano</option></select></div><div className="chart-area"><ResponsiveContainer width="100%" height="100%"><AreaChart data={growth}><defs><linearGradient id="areaGreen" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#178a4a" stopOpacity={0.22}/><stop offset="100%" stopColor="#178a4a" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="#edf1ee" vertical={false}/><XAxis dataKey="month" axisLine={false} tickLine={false}/><YAxis axisLine={false} tickLine={false}/><Tooltip/><Area dataKey="companies" type="monotone" stroke="#178a4a" strokeWidth={2.5} fill="url(#areaGreen)"/></AreaChart></ResponsiveContainer></div></section>
      <section className="panel chart-panel"><div className="panel-heading"><div><h3>Utilização dos módulos</h3><p>Distribuição de utilização</p></div><button className="icon-btn" onClick={()=>notify("Dados atualizados (demonstração).")}><MoreHorizontal size={18}/></button></div><div className="donut"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={modules} dataKey="value" nameKey="name" innerRadius={57} outerRadius={82} paddingAngle={3} stroke="none">{modules.map((m,i)=><Cell key={m.name} fill={colors[i]}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer><div><b>100%</b><small>Utilização</small></div></div><div className="legend">{modules.map((m,i)=><div key={m.name}><span><i style={{background:colors[i]}}/>{m.name}</span><b>{m.value}%</b></div>)}</div></section>
    </div>
    <div className="lower"><section className="panel"><div className="panel-heading"><div><h3>Atividade recente</h3><p>Últimos eventos registados</p></div><button className="link-btn" onClick={()=>setPage("Registos de atividades")}>Ver todos <ChevronRight size={14}/></button></div>{[["Nova empresa registada","Nova Era Comércio · Plano Business","Há 12 min",Building2],["Número WhatsApp conectado","+244 923 000 412 · Kiala Solutions","Há 38 min",Smartphone],["Pagamento recebido","125.000 Kz · Ango Prime","Há 1 h",Wallet],["Agente de IA ativado","Assistente de vendas · Mundo Digital AO","Há 2 h",Bot]].map(([title,detail,time,Icon]:any)=><div className="activity-row" key={title}><i><Icon size={16}/></i><div><b>{title}</b><p>{detail}</p></div><time>{time}</time></div>)}</section><section className="panel alerts"><div className="panel-heading"><div><h3>Alertas e notificações</h3><p>Itens que requerem atenção</p></div><b className="alert-count">2</b></div><div className="alert-row"><AlertCircle size={18}/><div><b>Verificação pendente</b><p>3 contas WhatsApp aguardam verificação.</p><button onClick={()=>setPage("WhatsApp")}>Consultar contas <ChevronRight size={13}/></button></div></div><div className="alert-row"><AlertCircle size={18}/><div><b>Limite de utilização próximo</b><p>2 empresas estão próximas do limite de IA.</p><button onClick={()=>setPage("Inteligência Artificial")}>Ver utilização <ChevronRight size={13}/></button></div></div></section></div>
  </div>;

  const whatsapp = <div className="stack"><section className="wa-banner"><MessageCircle size={27}/><div><b>WhatsApp Business Platform</b><p>Gestão centralizada através da Cloud API oficial da Meta.</p></div><span><CheckCircle2 size={14}/> API oficial</span></section><div className="metrics three"><Metric title="Contas WABA" value="42" change="+4 este mês" icon={Building2}/><Metric title="Números conectados" value="936" change="+6,2%" icon={Smartphone}/><Metric title="Qualidade saudável" value="98,2%" change="+1,4%" icon={ShieldCheck}/></div><section className="panel"><div className="panel-heading"><div><h3>Contas WhatsApp Business</h3><p>Informações demonstrativas das contas empresariais</p></div><button className="btn primary" onClick={()=>setModal("Adicionar conta WhatsApp")}><Plus size={15}/>Adicionar conta</button></div><div className="tabs">{["Visão geral","Números","Modelos de mensagens","Webhooks","Registos de API"].map(t=><button className={tab===t?"selected":""} onClick={()=>setTab(t)} key={t}>{t}</button>)}</div>{tab==="Visão geral"||tab==="Números"?[["Nova Era Comércio","+244 923 000 412","WABA · 1029384756","Phone ID · 1092837465","Alta","Conectado"],["Kiala Solutions","+244 924 100 820","WABA · 2039485761","Phone ID · 2093847561","Alta","Conectado"],["Ango Prime","+244 925 230 111","WABA · 3049586721","Phone ID · 3094857621","Média","Pendente"]].map(r=><div className="wa-row" key={r[0]}><i><MessageCircle size={18}/></i><div><b>{r[0]}</b><p>{r[1]}</p><small>{r[2]} · {r[3]}</small></div><div className="quality"><small>Qualidade</small><b>{r[4]}</b></div><Badge value={r[5]}/><button className="btn outline" onClick={()=>setModal("Detalhes da conta · "+r[0])}>Detalhes <ChevronRight size={14}/></button></div>):<div className="empty"><Webhook size={26}/><b>{tab}</b><p>Área preparada para dados demonstrativos desta funcionalidade.</p><button className="btn outline" onClick={()=>notify("Nenhuma ligação real configurada.")}>Consultar demonstração</button></div>}</section><div className="notice"><ShieldCheck size={18}/><div><b>Integração segura por desenho</b><p>Esta interface não recolhe tokens, não inicia sessões WhatsApp Web e não executa chamadas à Meta. A integração futura deverá utilizar autorização oficial e serviços seguros no servidor.</p></div></div></div>;

  const tablePage = () => {
    if(page==="Empresas") return <Table headers={["Empresa","E-mail principal","Plano","Módulos","Estado"]} rows={filtered} onAction={notify}/>;
    if(page==="Utilizadores") return <Table headers={["Utilizador","E-mail","Empresa","Perfil","Estado"]} rows={users.filter(r=>r.join(" ").toLowerCase().includes(query.toLowerCase()))} onAction={notify}/>;
    if(page==="Administradores") return <Table headers={["Administrador","E-mail","Perfil","Último acesso","Estado"]} rows={[["Adão Bernardo","admin@zuno.ao","Proprietário","Hoje, 09:42","Ativo"],["Helena Costa","helena@zuno.ao","Superadministrador","Hoje, 08:15","Ativo"],["Miguel Pedro","miguel@zuno.ao","Suporte","Ontem, 16:30","Ativo"]]} onAction={notify}/>;
    if(page==="WhatsApp") return whatsapp;
    if(page==="Inteligência Artificial") return <div className="stack"><div className="metrics three"><Metric title="Solicitações de IA" value="4,8 M" change="+9,1%" icon={Sparkles}/><Metric title="Tokens processados" value="82,4 M" change="+12,6%" icon={Zap}/><Metric title="Modelos ativos" value="4" change="Sem alterações" icon={Bot}/></div><Table headers={["Empresa","Modelo principal","Solicitações","Utilização","Estado"]} rows={[["Nova Era Comércio","Zuno AI Standard","128.400","78%","Ativo"],["Kiala Solutions","Zuno AI Pro","96.210","62%","Ativo"],["Mundo Digital AO","Zuno AI Standard","82.100","94%","Atenção"]]} onAction={notify}/></div>;
    if(page==="Planos e subscrições"||page==="Pagamentos"||page==="Financeiro") return <div className="stack"><div className="metrics three"><Metric title="Receita este mês" value="18,4 M Kz" change="+11,3%" icon={Wallet}/><Metric title="Pagamentos pendentes" value="1,2 M Kz" change="12 pagamentos" icon={AlertCircle}/><Metric title="Taxa de sucesso" value="96,8%" change="+2,4%" icon={CheckCircle2}/></div><Table headers={["Referência","Empresa","Método","Valor","Estado"]} rows={[["PAY-009821","Nova Era Comércio","Multicaixa Express","85.000 Kz","Entregue"],["PAY-009820","Kiala Solutions","Transferência","150.000 Kz","Pendente"],["PAY-009819","Ango Prime","Multicaixa Express","65.000 Kz","Entregue"]]} onAction={notify}/></div>;
    if(page==="Monitorização") return <div className="stack"><div className="system-ok"><i/> <b>Todos os sistemas operacionais</b><Badge value="Saudável"/></div><Table headers={["Serviço","Disponibilidade","Latência média","Última verificação","Estado"]} rows={[["API da aplicação","99,98%","124 ms","Agora","Saudável"],["Mensageria","99,95%","182 ms","Agora","Saudável"],["Processamento IA","99,91%","640 ms","Agora","Saudável"]]} onAction={notify}/></div>;
    const rows = page==="Registos de atividades" ? [["Empresa criada","Sistema","Nova Era Comércio","29 Nov · 09:30","Ativo"],["Número WhatsApp conectado","Helena Costa","Kiala Solutions","29 Nov · 08:42","Ativo"],["Plano atualizado","Adão Bernardo","Ango Prime","28 Nov · 17:10","Ativo"]] : [["WhatsApp Cloud API","Meta · API oficial","Preparação visual","Pendente","Pendente"],["Serviço de IA","Zuno AI","Simulação local","Disponível","Ativo"],["Notificações","Serviço interno","Não configurado","A configurar","Pendente"]];
    return <div className="stack"><Table headers={["Item","Responsável / Serviço","Origem","Data / Estado","Estado"]} rows={rows} onAction={notify}/><div className="notice"><CircleHelp size={18}/><div><b>Modo de demonstração</b><p>As alterações são apenas visuais e não são persistidas num servidor.</p></div></div></div>;
  };

  return <div className="admin-shell">
    {mobile&&<button className="scrim" onClick={()=>setMobile(false)} aria-label="Fechar menu"/>}
    <aside className={"sidebar "+(mobile?"open":"")}><div className="brand"><div className="brand-mark">Z</div><div><b>zuno<span>.</span></b><small>SUPER ADMIN</small></div><button className="mobile-close" onClick={()=>setMobile(false)}><X size={19}/></button></div><div className="workspace"><ShieldCheck size={17}/><div><b>Administração central</b><small>Ambiente principal</small></div><ChevronDown size={15}/></div><nav>{nav.map(group=><div className="nav-group" key={group[0]}><small>{group[0]}</small>{group[1].map(([label,Icon]:any)=><button className={"nav-link "+(page===label?"active":"")} key={label} onClick={()=>{setPage(label);setMobile(false);setQuery("");}}><Icon size={17}/><span>{label}</span>{label==="WhatsApp"&&<i className="nav-count">3</i>}</button>)}</div>)}</nav><div className="sidebar-bottom"><div className="help"><CircleHelp size={17}/><b>Precisa de ajuda?</b><p>Consulte o centro de suporte ZUNO.</p><button onClick={()=>notify("Centro de suporte demonstrativo.")}>Aceder ao suporte <ChevronRight size={13}/></button></div><div className="admin-user"><i>AB</i><div><b>Adão Bernardo</b><small>Proprietário</small></div><button className="icon-btn" onClick={()=>setPage("Perfil administrativo")}><MoreHorizontal size={18}/></button></div></div></aside>
    <main><header className="topbar"><div><button className="mobile-menu" onClick={()=>setMobile(true)}><Menu size={21}/></button><div className="crumb">ZUNO <ChevronRight size={14}/><b>{page}</b></div></div><div className="top-actions"><span className="demo"><i/> Ambiente de demonstração</span><button className="icon-btn" onClick={()=>notify("Não existem novas notificações.")}><Bell size={19}/></button><span className="top-divider"/><button className="user-top" onClick={()=>setPage("Perfil administrativo")}><i>AB</i><span><b>Adão Bernardo</b><small>Proprietário</small></span><ChevronDown size={14}/></button></div></header><div className="content"><div className="page-heading"><div><small>PAINEL ADMINISTRATIVO</small><h1>{page}</h1><p>{descriptions[page]||"Gestão e acompanhamento centralizado da plataforma ZUNO."}</p></div><span className="date"><CalendarDays size={15}/> Domingo, 29 de novembro de 2026</span></div>{page==="Dashboard"?dashboard:tablePage()}<footer>© 2026 ZUNO Technologies. Todos os direitos reservados. <span><i/> Interface demonstrativa · v1.0</span></footer></div></main>
    {toast&&<div className="toast"><CheckCircle2 size={17}/>{toast}</div>}
    {modal&&<div className="modal-shade" onClick={()=>setModal("")}><section className="modal" onClick={e=>e.stopPropagation()}><div className="modal-title"><div><small>ZUNO SUPER ADMIN</small><h3>{modal}</h3></div><button className="icon-btn" onClick={()=>setModal("")}><X size={19}/></button></div><p>Esta ação está disponível apenas como demonstração nesta fase do frontend.</p>{modal.includes("WhatsApp")&&<div className="form-demo"><label>Nome da empresa<input placeholder="Nome da empresa"/></label><label>WhatsApp Business Account ID<input placeholder="ID da conta WABA"/></label><label>Phone Number ID<input placeholder="ID do número"/></label><small>Não introduza tokens ou credenciais reais nesta interface.</small></div>}<div className="modal-actions"><button className="btn outline" onClick={()=>setModal("")}>Cancelar</button><button className="btn primary" onClick={()=>{setModal("");notify("Ação simulada com sucesso.");}}>Confirmar demonstração</button></div></section></div>}
  </div>;
}
