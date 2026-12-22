import React, { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard, Users, Megaphone, Wallet, Radar, ShieldCheck,
  BarChart3, Mail, Sparkles, MessageCircle, Send, X, Bot, ChevronRight, CircleDot, Target, TrendingUp, Heart, Bell, Menu
} from "lucide-react";
import {
  ResponsiveContainer, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell
} from "recharts";
import "./App.css";

const creators = [
  { id: 1, name: "Aarav Mehta", handle: "@aaravcreates", niche: "Lifestyle", platform: "Instagram", followers: 248000, engagement: 4.8, score: 96, trust: 94, city: "Mumbai", language: "Hindi", fee: 42000, risk: "Low", growth: 12 },
  { id: 2, name: "Ananya Rao", handle: "@ananyarao", niche: "Beauty", platform: "Instagram", followers: 182000, engagement: 6.2, score: 93, trust: 97, city: "Bengaluru", language: "English", fee: 35000, risk: "Low", growth: 18 },
  { id: 3, name: "Rishabh Verma", handle: "@techwithrishabh", niche: "Technology", platform: "YouTube", followers: 520000, engagement: 3.9, score: 89, trust: 91, city: "Delhi", language: "Hindi", fee: 78000, risk: "Low", growth: 9 },
  { id: 4, name: "Sana Khan", handle: "@sanastyle", niche: "Fashion", platform: "Instagram", followers: 96000, engagement: 5.7, score: 88, trust: 86, city: "Hyderabad", language: "Hindi", fee: 22000, risk: "Medium", growth: 14 },
  { id: 5, name: "Kabir Shah", handle: "@kabirfooddiary", niche: "Food", platform: "Instagram", followers: 310000, engagement: 4.1, score: 84, trust: 89, city: "Pune", language: "Marathi", fee: 46000, risk: "Low", growth: 8 },
  { id: 6, name: "Meera Iyer", handle: "@meeramoments", niche: "Lifestyle", platform: "Instagram", followers: 74000, engagement: 7.1, score: 91, trust: 96, city: "Chennai", language: "Tamil", fee: 18000, risk: "Low", growth: 21 },
  { id: 7, name: "Dev Malhotra", handle: "@devtravels", niche: "Travel", platform: "Instagram", followers: 135000, engagement: 5.2, score: 87, trust: 90, city: "Goa", language: "English", fee: 28000, risk: "Low", growth: 11 },
  { id: 8, name: "Isha Kapoor", handle: "@ishaeats", niche: "Food", platform: "YouTube", followers: 89000, engagement: 6.8, score: 92, trust: 95, city: "Mumbai", language: "Hindi", fee: 24000, risk: "Low", growth: 17 }
];

const initialCampaign = {
  name: "", brand: "", product: "", description: "",
  type: "One-time", priority: "High",
  objective: ["Brand Awareness"],
  startDate: "", endDate: "", outreachDate: "",
  confirmationDate: "", submissionDate: "", approvalDate: "",
  launchDate: "", reportDate: "",
  occasion: "Regular Campaign",
  audienceAge: ["18–24", "25–34"],
  gender: "All", cities: ["Mumbai", "Pune"],
  region: "National", languages: ["English", "Hindi"],
  interests: "", audienceSegment: "Students",
  audienceSize: "100000",
  categories: ["Lifestyle", "Fashion"],
  platforms: ["Instagram"],
  tiers: ["Micro", "Macro"],
  minFollowers: "10000", maxFollowers: "500000",
  minEngagement: "3", minTrust: "75",
  maxRisk: "Medium", creatorLocation: "Any",
  creatorCount: "5", formats: ["Reels", "Stories"],
  exclusivity: "No", previousCollab: "Preferred",
  budget: "200000", creatorBudget: "65",
  productionBudget: "10", promotionBudget: "15",
  managementBudget: "5", contingencyBudget: "5",
  theme: "", keyMessage: "", tone: "Premium",
  hashtags: "", mentions: "", cta: "Shop Now",
  revisions: "2",
  deliverables: "2 Reels + 3 Stories per creator",
  approvalWorkflow: "Brand approval required",
  kpis: ["Reach", "Impressions", "Engagement Rate", "Clicks"]
};

const objectives = [
  "Brand Awareness", "Engagement", "Conversions",
  "Product Launch", "App Installs", "Sales Growth",
  "Lead Generation", "Community Building", "Website Traffic"
];

const categories = [
  "Lifestyle", "Fashion", "Beauty", "Food", "Technology",
  "Travel", "Fitness", "Gaming", "Finance", "Education",
  "Parenting", "Entertainment"
];

const platforms = ["Instagram", "YouTube", "Both"];
const tiers = ["Nano", "Micro", "Macro", "Mega"];
const formats = ["Reels", "Stories", "Static Posts", "Carousel", "YouTube Video", "Shorts", "Live"];
const cities = ["Mumbai", "Pune", "Delhi", "Bengaluru", "Chennai", "Hyderabad", "Kolkata", "Ahmedabad", "Jaipur", "Goa"];
const languages = ["English", "Hindi", "Marathi", "Tamil", "Telugu", "Kannada", "Bengali", "Gujarati"];
const ages = ["13–17", "18–24", "25–34", "35–44", "45+"];

const navItems = [
  ["Overview", "⌂"],
  ["Creator Discovery", "◎"],
  ["Campaign Studio", "◈"],
  ["Budget Optimizer", "₹"],
  ["Audience Intelligence", "◉"],
  ["Trust & Safety", "◇"],
  ["Analytics & Reports", "▥"],
  ["Outreach Assistant", "✉"],
  ["AI Campaign Assistant", "✦"]
];

const trendData = [
  { month: "Jan", reach: 22000, engagement: 3200 },
  { month: "Feb", reach: 28000, engagement: 4100 },
  { month: "Mar", reach: 25000, engagement: 3800 },
  { month: "Apr", reach: 39000, engagement: 5700 },
  { month: "May", reach: 46000, engagement: 6900 },
  { month: "Jun", reach: 58000, engagement: 8400 },
  { month: "Jul", reach: 67000, engagement: 10200 }
];

const money = n => "₹" + Number(n || 0).toLocaleString("en-IN");
const compact = n => n >= 1000000 ? (n / 1000000).toFixed(1) + "M" : n >= 1000 ? (n / 1000).toFixed(1) + "K" : n;

function Field({ label, children, hint }) {
  return <div className="field"><label>{label}</label>{children}{hint && <small>{hint}</small>}</div>;
}

function ToggleGroup({ options, selected = [], onChange }) {
  return (
    <div className="toggle-grid">
      {options.map(option => (
        <button type="button" key={option}
          className={`toggle-chip ${selected.includes(option) ? "selected" : ""}`}
          onClick={() => onChange(selected.includes(option) ? selected.filter(x => x !== option) : [...selected, option])}>
          <span>{selected.includes(option) ? "✓" : "+"}</span>{option}
        </button>
      ))}
    </div>
  );
}

function Input({ value, onChange, ...props }) {
  return <input value={value ?? ""} onChange={e => onChange(e.target.value)} {...props} />;
}

function Select({ value, onChange, options }) {
  return <select value={value} onChange={e => onChange(e.target.value)}>
    {options.map(x => <option key={x} value={x}>{x}</option>)}
  </select>;
}

function StatCard({ label, value, change, icon }) {
  const glyphs = { "◎": CircleDot, "◈": Target, "↗": TrendingUp, "♡": Heart, "✓": ShieldCheck, "◇": ShieldCheck };
  const Glyph = glyphs[icon] || Sparkles;
  return <div className="stat-card">
    <div className="stat-top"><span>{label}</span><span className="stat-icon"><Glyph size={17} strokeWidth={1.7}/></span></div>
    <strong>{value}</strong>
    <small className="positive">↗ {change}</small>
  </div>;
}

function CreatorCard({ creator, onSelect, selected }) {
  return (
    <article className={`creator-card ${selected ? "creator-selected" : ""}`}>
      <div className="creator-top">
        <div className="avatar">{creator.name.split(" ").map(x => x[0]).join("")}</div>
        <span className={`risk ${creator.risk.toLowerCase()}`}>{creator.risk} risk</span>
      </div>
      <h3>{creator.name}</h3>
      <p className="handle">{creator.handle} · {creator.platform}</p>
      <div className="creator-stats">
        <div><strong>{compact(creator.followers)}</strong><small>Followers</small></div>
        <div><strong>{creator.engagement}%</strong><small>Engagement</small></div>
        <div><strong>{creator.trust}</strong><small>Trust score</small></div>
      </div>
      <div className="creator-meta"><span>{creator.niche}</span><span>{creator.city}</span></div>
      <div className="creator-footer">
        <div><small>Indicative fee</small><strong>{money(creator.fee)}</strong></div>
        <button className={selected ? "btn-selected" : "btn-outline"} onClick={() => onSelect(creator)}>
          {selected ? "Selected ✓" : "Shortlist +"}
        </button>
      </div>
    </article>
  );
}

function Overview({ setPage, campaigns }) {
  return (
    <>
      <div className="welcome-row">
        <div><span className="eyebrow">YOUR INFLUENCE COMMAND CENTRE</span>
          <h1>Good morning. <em>Let's grow influence.</em></h1>
          <p>Your creator ecosystem, campaign intelligence and performance — in one place.</p>
        </div>
        <button className="btn-primary" onClick={() => setPage("Campaign Studio")}>＋ Create Campaign</button>
      </div>

      <div className="stats-grid">
        <StatCard label="Creator Network" value="1,284" change="12.8% this month" icon="◎" />
        <StatCard label="Active Campaigns" value={campaigns.filter(c => c.status === "Active").length + 12} change="3 new this week" icon="◈" />
        <StatCard label="Total Campaign Reach" value="2.8M" change="18.4% this month" icon="↗" />
        <StatCard label="Avg. Engagement Rate" value="5.42%" change="0.8% this month" icon="♡" />
      </div>

      <div className="dashboard-grid">
        <section className="panel chart-panel">
          <div className="panel-heading"><div><span className="eyebrow">PERFORMANCE OVERVIEW</span><h2>Reach & engagement</h2></div><span className="soft-tag">Last 7 months</span></div>
          <ResponsiveContainer width="100%" height={270}>
            <AreaChart data={trendData}>
              <defs><linearGradient id="reachFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8a765e" stopOpacity=".25" /><stop offset="100%" stopColor="#8a765e" stopOpacity="0" /></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee9e1" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip />
              <Area type="monotone" dataKey="reach" stroke="#8a765e" fill="url(#reachFill)" strokeWidth={2.5} />
              <Area type="monotone" dataKey="engagement" stroke="#89927b" fill="none" strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="legend"><span><i className="brown-dot" /> Reach</span><span><i className="olive-dot" /> Engagement</span></div>
        </section>

        <section className="panel">
          <div className="panel-heading"><div><span className="eyebrow">CREATOR INTELLIGENCE</span><h2>Top creators</h2></div><button className="text-link" onClick={() => setPage("Creator Discovery")}>View all →</button></div>
          {creators.slice(0, 4).map(c => (
            <div className="mini-creator" key={c.id}>
              <div className="avatar small">{c.name.split(" ").map(x => x[0]).join("")}</div>
              <div className="mini-info"><strong>{c.name}</strong><small>{c.niche} · {compact(c.followers)} followers</small></div>
              <strong className="score">{c.score}</strong>
            </div>
          ))}
        </section>
      </div>

      <div className="dashboard-grid lower-grid">
        <section className="panel">
          <div className="panel-heading"><div><span className="eyebrow">CAMPAIGN PIPELINE</span><h2>Recent campaigns</h2></div><button className="text-link" onClick={() => setPage("Campaign Studio")}>Open studio →</button></div>
          {["Summer Unfiltered", "The Everyday Edit", "Tech Forward"].map((name, i) => (
            <div className="campaign-row" key={name}><div><strong>{name}</strong><small>{["Brand Awareness", "Engagement", "Product Launch"][i]}</small></div><span className="status-pill">{["Active", "Planning", "Completed"][i]}</span></div>
          ))}
          {campaigns.slice(0, 2).map(c => <div className="campaign-row" key={c.id}><div><strong>{c.name}</strong><small>{c.brand}</small></div><span className="status-pill">{c.status}</span></div>)}
        </section>
        <section className="panel">
          <div className="panel-heading"><div><span className="eyebrow">INTELLIGENCE BRIEF</span><h2>What needs attention?</h2></div></div>
          <div className="insight-item"><span className="insight-symbol">✦</span><div><strong>Micro creator opportunity</strong><p>Micro creators may provide efficient engagement for niche campaigns.</p></div></div>
          <div className="insight-item"><span className="insight-symbol">◇</span><div><strong>Trust-first shortlisting</strong><p>Review audience quality and engagement patterns before final selection.</p></div></div>
          <div className="insight-item"><span className="insight-symbol">↗</span><div><strong>Festival planning</strong><p>Plan creator outreach and content approvals ahead of seasonal launches.</p></div></div>
        </section>
      </div>
      <p className="demo-disclaimer">Dashboard metrics and creator profiles are illustrative demo data, not live platform analytics.</p>
    </>
  );
}

function CreatorDiscovery() {
  const [search, setSearch] = useState("");
  const [niche, setNiche] = useState("All");
  const [platform, setPlatform] = useState("All");
  const [sort, setSort] = useState("score");
  const [shortlist, setShortlist] = useState([]);

  const filtered = useMemo(() => creators.filter(c =>
    (niche === "All" || c.niche === niche) &&
    (platform === "All" || c.platform === platform) &&
    `${c.name} ${c.handle} ${c.city}`.toLowerCase().includes(search.toLowerCase())
  ).sort((a, b) => sort === "fee" ? a.fee - b.fee : sort === "followers" ? b.followers - a.followers : b.score - a.score), [search, niche, platform, sort]);

  const toggle = creator => setShortlist(prev => prev.some(x => x.id === creator.id) ? prev.filter(x => x.id !== creator.id) : [...prev, creator]);

  return (
    <>
      <div className="page-heading"><span className="eyebrow">DISCOVER & EVALUATE</span><h1>Creator Discovery</h1><p>Find creators who match your audience, brand and campaign goals.</p></div>
      <div className="stats-grid compact-stats">
        <StatCard label="Creators indexed" value="1,284" change="Demo database" icon="◎" />
        <StatCard label="Shortlisted" value={shortlist.length} change="Your selections" icon="✓" />
        <StatCard label="Avg. trust score" value="92/100" change="Illustrative data" icon="◇" />
      </div>
      <section className="panel filter-panel">
        <div className="filter-row">
          <input placeholder="Search creator, handle or city..." value={search} onChange={e => setSearch(e.target.value)} />
          <Select value={niche} onChange={setNiche} options={["All", ...categories]} />
          <Select value={platform} onChange={setPlatform} options={["All", "Instagram", "YouTube"]} />
          <Select value={sort} onChange={setSort} options={["score", "followers", "fee"]} />
        </div>
      </section>
      <div className="creator-grid">{filtered.map(c => <CreatorCard key={c.id} creator={c} selected={shortlist.some(x => x.id === c.id)} onSelect={toggle} />)}</div>
      {shortlist.length > 0 && <section className="panel shortlist-panel"><strong>{shortlist.length} creators shortlisted</strong><p>Indicative combined fees: {money(shortlist.reduce((a, c) => a + c.fee, 0))}</p><button className="btn-primary" onClick={() => alert("Shortlist ready. Connect the campaign workspace to assign creators.")}>Continue with shortlist →</button></section>}
      <p className="demo-disclaimer">Creator profiles, scores, fees and metrics are fictional illustrative records for demonstration.</p>
    </>
  );
}

function CampaignStudio({ campaigns, setCampaigns }) {
  const [data, setData] = useState(() => {
    try { return { ...initialCampaign, ...JSON.parse(localStorage.getItem("influence_campaign_draft") || "{}") }; }
    catch { return { ...initialCampaign }; }
  });
  const [step, setStep] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const [tab, setTab] = useState("Overview");
  const [notice, setNotice] = useState("");

  useEffect(() => { localStorage.setItem("influence_campaign_draft", JSON.stringify(data)); }, [data]);

  const update = (key, value) => setData(prev => ({ ...prev, [key]: value }));
  const toggle = (key, value) => update(key, data[key].includes(value) ? data[key].filter(x => x !== value) : [...data[key], value]);

  const steps = ["Campaign Brief", "Timeline & Occasion", "Audience Targeting", "Creator Requirements", "Budget & Deliverables", "Content Strategy", "Review & Launch"];
  const allocation = [
    ["Creator Fees", "creatorBudget"],
    ["Production", "productionBudget"],
    ["Paid Promotion", "promotionBudget"],
    ["Management", "managementBudget"],
    ["Contingency", "contingencyBudget"]
  ];
  const totalAllocation = allocation.reduce((sum, [, key]) => sum + (Number(data[key]) || 0), 0);
  const budget = Number(data.budget) || 0;
  const creatorBudget = budget * Number(data.creatorBudget || 0) / 100;
  const count = Math.max(1, Number(data.creatorCount) || 1);
  const estimatedReach = count * 25000 * (data.objective.includes("Brand Awareness") ? 1.35 : 1);
  const estimatedEngagement = estimatedReach * .045;
  const selectedCampaign = campaigns.find(c => c.id === selectedId);

  const recommendations = [
    ...(data.objective.includes("Brand Awareness") ? ["Use a balanced mix of micro and macro creators to expand reach."] : []),
    ...(data.objective.includes("Engagement") ? ["Prioritise creators with strong comments, saves and shares."] : []),
    ...(data.objective.includes("Conversions") || data.objective.includes("Sales Growth") ? ["Use trackable links, discount codes and clear purchase CTAs."] : []),
    ...(data.platforms.includes("Instagram") ? ["Reels and Stories can support discovery and frequency."] : []),
    ...(data.platforms.includes("YouTube") ? ["Use integrated storytelling and product demonstrations on YouTube."] : []),
    [`Indicative creator budget: ${money(creatorBudget)}.`],
    ...(totalAllocation !== 100 ? [`Budget allocation currently totals ${totalAllocation}%. Adjust it to 100%.`] : []),
    ...(!data.startDate || !data.endDate ? ["Add campaign dates to complete your timeline."] : [])
  ];

  const create = () => {
    if (!data.name.trim() || !data.brand.trim()) {
      setNotice("Campaign name and brand name are required.");
      setStep(0);
      return;
    }
    if (totalAllocation !== 100) {
      setNotice("Budget allocation must total exactly 100%.");
      setStep(4);
      return;
    }
    const campaign = {
      ...data,
      id: Date.now(),
      status: "Planning",
      createdAt: new Date().toLocaleDateString("en-IN"),
      estimatedReach: Math.round(estimatedReach),
      estimatedEngagement: Math.round(estimatedEngagement)
    };
    setCampaigns(prev => [campaign, ...prev]);
    setSelectedId(campaign.id);
    setTab("Overview");
    setNotice("Campaign created successfully!");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const reset = () => {
    setData({ ...initialCampaign });
    setStep(0);
    setNotice("");
    localStorage.removeItem("influence_campaign_draft");
  };

  const updateStatus = status => setCampaigns(prev => prev.map(c => c.id === selectedCampaign.id ? { ...c, status } : c));

  const section = () => {
    switch (step) {
      case 0:
        return <>
          <SectionHeading number="01" title="Let's define your campaign." subtitle="Start with the essentials. These details will shape your campaign strategy." />
          <div className="form-grid">
            <Field label="Campaign Name *"><Input placeholder="e.g. Summer Unfiltered 2027" value={data.name} onChange={v => update("name", v)} /></Field>
            <Field label="Brand / Company Name *"><Input placeholder="Your brand name" value={data.brand} onChange={v => update("brand", v)} /></Field>
            <Field label="Product / Service"><Input placeholder="What are you promoting?" value={data.product} onChange={v => update("product", v)} /></Field>
            <Field label="Campaign Type"><Select value={data.type} onChange={v => update("type", v)} options={["One-time", "Recurring", "Seasonal", "Always-on", "Product Launch"]} /></Field>
            <Field label="Campaign Priority"><Select value={data.priority} onChange={v => update("priority", v)} options={["Low", "Medium", "High", "Urgent"]} /></Field>
            <Field label="Campaign Description"><textarea rows="4" placeholder="Describe the campaign, its context and goals..." value={data.description} onChange={e => update("description", e.target.value)} /></Field>
          </div>
          <Subheading title="What is your campaign objective?" subtitle="Select one or multiple objectives." />
          <ToggleGroup options={objectives} selected={data.objective} onChange={v => update("objective", v)} />
        </>;
      case 1:
        return <>
          <SectionHeading number="02" title="When does your campaign happen?" subtitle="Set dates and milestones to create a realistic execution schedule." />
          <div className="form-grid">
            {[
              ["Campaign Start Date", "startDate"], ["Campaign End Date", "endDate"],
              ["Influencer Outreach Start", "outreachDate"], ["Creator Confirmation Deadline", "confirmationDate"],
              ["Content Submission Deadline", "submissionDate"], ["Content Approval Date", "approvalDate"],
              ["Campaign Go-Live Date", "launchDate"], ["Reporting / Evaluation Date", "reportDate"]
            ].map(([label, key]) => <Field label={label} key={key}><Input type="date" value={data[key]} onChange={v => update(key, v)} /></Field>)}
          </div>
          <Subheading title="Campaign occasion" />
          <Select value={data.occasion} onChange={v => update("occasion", v)} options={["Regular Campaign", "Diwali", "Holi", "Navratri", "Eid", "Christmas", "New Year", "Valentine's Day", "Summer Campaign", "Winter Campaign", "Monsoon Campaign", "College Fest", "Sports Event", "Product Launch", "Trending / Viral Campaign"]} />
        </>;
      case 2:
        return <>
          <SectionHeading number="03" title="Who are you trying to reach?" subtitle="Define your audience to improve creator-audience fit." />
          <Subheading title="Target age groups" /><ToggleGroup options={ages} selected={data.audienceAge} onChange={v => update("audienceAge", v)} />
          <div className="form-grid top-gap">
            <Field label="Gender"><Select value={data.gender} onChange={v => update("gender", v)} options={["All", "Male", "Female", "Other / Prefer not to say"]} /></Field>
            <Field label="Target Region"><Select value={data.region} onChange={v => update("region", v)} options={["Local", "Regional", "National", "International"]} /></Field>
            <Field label="Customer Segment"><Select value={data.audienceSegment} onChange={v => update("audienceSegment", v)} options={["Students", "Working Professionals", "Entrepreneurs", "Parents", "Homemakers", "Creators", "Gen Z", "Premium Consumers", "General Audience"]} /></Field>
            <Field label="Estimated Audience Size"><Input type="number" value={data.audienceSize} onChange={v => update("audienceSize", v)} /></Field>
            <Field label="Audience Interests"><Input placeholder="e.g. skincare, streetwear, technology..." value={data.interests} onChange={v => update("interests", v)} /></Field>
          </div>
          <Subheading title="Target cities" /><ToggleGroup options={cities} selected={data.cities} onChange={v => update("cities", v)} />
          <Subheading title="Audience languages" /><ToggleGroup options={languages} selected={data.languages} onChange={v => update("languages", v)} />
        </>;
      case 3:
        return <>
          <SectionHeading number="04" title="Define your ideal creators." subtitle="Set creator quality, category, platform and audience requirements." />
          <Subheading title="Creator categories" /><ToggleGroup options={categories} selected={data.categories} onChange={v => update("categories", v)} />
          <Subheading title="Preferred platforms" /><ToggleGroup options={platforms} selected={data.platforms} onChange={v => update("platforms", v)} />
          <Subheading title="Creator tiers" /><ToggleGroup options={tiers} selected={data.tiers} onChange={v => update("tiers", v)} />
          <div className="form-grid top-gap">
            <Field label="Minimum Followers"><Input type="number" value={data.minFollowers} onChange={v => update("minFollowers", v)} /></Field>
            <Field label="Maximum Followers"><Input type="number" value={data.maxFollowers} onChange={v => update("maxFollowers", v)} /></Field>
            <Field label="Minimum Engagement Rate (%)"><Input type="number" value={data.minEngagement} onChange={v => update("minEngagement", v)} /></Field>
            <Field label="Minimum Trust Score"><Input type="number" value={data.minTrust} onChange={v => update("minTrust", v)} /></Field>
            <Field label="Maximum Fake Engagement Risk"><Select value={data.maxRisk} onChange={v => update("maxRisk", v)} options={["Low", "Medium", "High", "Any"]} /></Field>
            <Field label="Preferred Creator Location"><Select value={data.creatorLocation} onChange={v => update("creatorLocation", v)} options={["Any", ...cities]} /></Field>
            <Field label="Number of Creators Required"><Input type="number" min="1" value={data.creatorCount} onChange={v => update("creatorCount", v)} /></Field>
            <Field label="Previous Brand Collaboration"><Select value={data.previousCollab} onChange={v => update("previousCollab", v)} options={["Required", "Preferred", "Not Required"]} /></Field>
            <Field label="Exclusivity Requirement"><Select value={data.exclusivity} onChange={v => update("exclusivity", v)} options={["No", "Yes - 30 Days", "Yes - 60 Days", "Yes - 90 Days"]} /></Field>
          </div>
          <Subheading title="Preferred content formats" /><ToggleGroup options={formats} selected={data.formats} onChange={v => update("formats", v)} />
        </>;
      case 4:
        return <>
          <SectionHeading number="05" title="Build your campaign economics." subtitle="Allocate your budget across creators, production and promotion." />
          <Field label="Total Campaign Budget (₹)"><Input type="number" min="0" value={data.budget} onChange={v => update("budget", v)} /></Field>
          <div className="allocation-banner"><div><span>Budget allocation</span><strong>{totalAllocation}%</strong></div><div className="progress-track"><div style={{ width: `${Math.min(totalAllocation, 100)}%` }} /></div><small>{totalAllocation === 100 ? "Allocation is balanced." : "Adjust percentages until they total 100%."}</small></div>
          <div className="form-grid">
            {allocation.map(([label, key]) => <Field label={`${label} (%)`} key={key} hint={money(budget * (Number(data[key]) || 0) / 100)}><Input type="number" min="0" max="100" value={data[key]} onChange={v => update(key, v)} /></Field>)}
          </div>
          <div className="budget-insights"><div><span>Creator budget</span><strong>{money(creatorBudget)}</strong></div><div><span>Average budget per creator</span><strong>{money(creatorBudget / count)}</strong></div></div>
        </>;
      case 5:
        return <>
          <SectionHeading number="06" title="Give your campaign a creative direction." subtitle="Set the message, creative tone and deliverables for your creators." />
          <div className="form-grid">
            <Field label="Campaign Theme"><Input placeholder="e.g. Own Your Everyday" value={data.theme} onChange={v => update("theme", v)} /></Field>
            <Field label="Key Brand Message"><Input placeholder="What should audiences remember?" value={data.keyMessage} onChange={v => update("keyMessage", v)} /></Field>
            <Field label="Content Tone"><Select value={data.tone} onChange={v => update("tone", v)} options={["Fun", "Premium", "Educational", "Emotional", "Professional", "Relatable", "Inspirational", "Minimal"]} /></Field>
            <Field label="Call to Action"><Select value={data.cta} onChange={v => update("cta", v)} options={["Shop Now", "Download App", "Visit Website", "Follow Page", "Sign Up", "Learn More", "Use Discount Code", "Book Now"]} /></Field>
            <Field label="Mandatory Hashtags"><Input placeholder="#BrandName #CampaignName" value={data.hashtags} onChange={v => update("hashtags", v)} /></Field>
            <Field label="Mandatory Brand Mentions"><Input placeholder="@brandhandle" value={data.mentions} onChange={v => update("mentions", v)} /></Field>
            <Field label="Deliverables per Creator"><Input value={data.deliverables} onChange={v => update("deliverables", v)} /></Field>
            <Field label="Number of Revisions"><Select value={data.revisions} onChange={v => update("revisions", v)} options={["0", "1", "2", "3", "Unlimited"]} /></Field>
            <Field label="Approval Workflow"><Select value={data.approvalWorkflow} onChange={v => update("approvalWorkflow", v)} options={["Brand approval required", "Agency approval required", "Creator-led publishing", "Two-stage approval"]} /></Field>
          </div>
          <Subheading title="Campaign KPIs" /><ToggleGroup options={["Reach", "Impressions", "Engagement Rate", "Clicks", "Conversions", "Sales", "Leads", "App Installs", "Video Views", "Saves", "Shares", "Website Visits"]} selected={data.kpis} onChange={v => update("kpis", v)} />
        </>;
      default:
        return <>
          <SectionHeading number="07" title="Review before you launch." subtitle="Your complete campaign brief, projections and strategic recommendations." />
          <div className="review-grid">
            <ReviewCard title="CAMPAIGN" main={data.name || "Untitled campaign"} details={`${data.brand || "Brand not added"} · ${data.product || "Product not specified"}`} tags={data.objective} />
            <ReviewCard title="TIMELINE" main={data.startDate || "Start date pending"} details={`Until ${data.endDate || "End date pending"} · ${data.occasion}`} />
            <ReviewCard title="AUDIENCE" main={data.audienceSegment} details={`${data.cities.join(", ")} · ${data.languages.join(", ")}`} tags={data.audienceAge} />
            <ReviewCard title="CREATOR STRATEGY" main={`${data.creatorCount} creators`} details={`${data.categories.join(", ")} · ${data.platforms.join(", ")}`} tags={data.tiers} />
            <ReviewCard title="BUDGET" main={money(budget)} details={`Creator allocation: ${data.creatorBudget}%`} />
            <ReviewCard title="CONTENT DIRECTION" main={data.theme || "Theme not added"} details={`${data.tone} · ${data.cta} · ${data.deliverables}`} tags={data.kpis} />
          </div>
          <div className="recommendation-box"><span className="eyebrow">CAMPAIGN INTELLIGENCE · DEMO ESTIMATES</span><h3>Strategic recommendations</h3>
            {recommendations.map((r, i) => <p key={i}>✦ {r}</p>)}
            <div className="budget-insights"><div><span>Estimated reach</span><strong>{compact(estimatedReach)}</strong></div><div><span>Estimated engagements</span><strong>{compact(estimatedEngagement)}</strong></div><div><span>Avg creator budget</span><strong>{money(creatorBudget / count)}</strong></div></div>
            <small>Estimates are illustrative planning assumptions, not guaranteed campaign outcomes.</small>
          </div>
        </>;
    }
  };

  if (selectedCampaign) {
    const c = selectedCampaign;
    return <div className="campaign-workspace">
      <div className="workspace-heading"><div><span className="eyebrow">CAMPAIGN WORKSPACE</span><h1>{c.name}</h1><p>{c.brand} · {c.product}</p></div><button className="btn-outline" onClick={() => setSelectedId(null)}>← Back to Studio</button></div>
      <div className="success-banner">✓ Campaign workspace created successfully.</div>
      <div className="workspace-tabs">{["Overview", "Creator Pipeline", "Content Tracker", "Payments", "Performance", "Reports"].map(x => <button className={tab === x ? "active" : ""} key={x} onClick={() => setTab(x)}>{x}</button>)}</div>
      {tab === "Overview" && <>
        <div className="stats-grid">
          <StatCard label="Total Budget" value={money(c.budget)} change="Planned budget" icon="₹" />
          <StatCard label="Creator Requirement" value={c.creatorCount} change="Target creators" icon="◎" />
          <StatCard label="Estimated Reach" value={compact(c.estimatedReach)} change="Planning estimate" icon="↗" />
          <StatCard label="Estimated Engagements" value={compact(c.estimatedEngagement)} change="Planning estimate" icon="♡" />
        </div>
        <div className="panel"><h2>Campaign details</h2><div className="review-grid">
          <ReviewCard title="OBJECTIVES" main={c.objective.join(", ")} />
          <ReviewCard title="TIMELINE" main={`${c.startDate || "TBD"} — ${c.endDate || "TBD"}`} details={`Go-live: ${c.launchDate || "TBD"}`} />
          <ReviewCard title="CREATORS" main={c.categories.join(", ")} details={`${c.platforms.join(", ")} · ${c.tiers.join(", ")}`} />
          <ReviewCard title="DELIVERABLES" main={c.deliverables} details={c.formats.join(", ")} />
        </div>
        <Field label="Campaign status"><Select value={c.status} onChange={status => updateStatus(status)} options={["Planning", "Active", "Paused", "Completed"]} /></Field></div>
      </>}
      {tab === "Creator Pipeline" && <WorkspaceList title="Creator pipeline" description="Track creator discovery, outreach and confirmations." items={["Shortlisted", "Contacted", "Negotiating", "Confirmed"]} />}
      {tab === "Content Tracker" && <WorkspaceList title="Content tracker" description="Track content production and approvals." items={["Pending", "Submitted", "Under Review", "Approved", "Published"]} />}
      {tab === "Payments" && <WorkspaceList title="Payment tracker" description="Track creator payment milestones." items={["Pending", "Partially Paid", "Paid"]} />}
      {tab === "Performance" && <div className="panel"><h2>Performance dashboard</h2><p>Enter actual campaign results after publishing. The current values are illustrative projections.</p><div className="stats-grid"><StatCard label="Planned Reach" value={compact(c.estimatedReach)} change="Estimate" icon="↗" /><StatCard label="Planned Engagement" value={compact(c.estimatedEngagement)} change="Estimate" icon="♡" /></div></div>}
      {tab === "Reports" && <div className="panel"><h2>Campaign report</h2><p>Your campaign brief is ready. Actual performance reporting can be updated after publication.</p><button className="btn-primary" onClick={() => window.print()}>Print campaign summary</button></div>}
    </div>;
  }

  return <div className="campaign-studio">
    <div className="studio-heading"><div><span className="eyebrow">INFLUENCE OS / INTELLIGENCE STUDIO</span><h1>Campaign Studio</h1><p>Plan smarter. Find the right creators. Make every campaign count.</p></div><div className="studio-actions"><span className="saved-indicator">● Draft auto-saved</span><button className="btn-outline" onClick={reset}>Reset</button></div></div>
    <div className="builder-layout">
      <aside className="builder-sidebar"><span className="eyebrow">CAMPAIGN BUILDER</span><div className="step-list">
        {steps.map((s, i) => <button key={s} className={`step-item ${step === i ? "active" : ""} ${step > i ? "complete" : ""}`} onClick={() => setStep(i)}><span className="step-number">{step > i ? "✓" : `0${i + 1}`}</span><span>{s}<small>{["Define campaign", "Dates and milestones", "Choose your audience", "Creator filters", "Campaign economics", "Creative deliverables", "Review and create"][i]}</small></span></button>)}
      </div><div className="sidebar-tip">✦ Your draft is automatically saved in this browser.</div></aside>
      <section className="builder-main">
        <div className="wizard-progress"><span>STEP {step + 1} OF 7</span><span>{Math.round((step + 1) / 7 * 100)}% COMPLETE</span></div>
        <div className="progress-track"><div style={{ width: `${(step + 1) / 7 * 100}%` }} /></div>
        {notice && <div className="notice">{notice}</div>}
        {section()}
        <div className="wizard-footer"><button className="btn-outline" onClick={() => step > 0 ? setStep(step - 1) : reset()}>{step === 0 ? "Reset form" : "← Previous"}</button>{step < 6 ? <button className="btn-primary" onClick={() => { setNotice(""); setStep(step + 1); }}>Continue to {steps[step + 1]} →</button> : <button className="btn-primary" onClick={create}>Create Campaign →</button>}</div>
      </section>
    </div>
    <section className="panel saved-campaigns"><div className="panel-heading"><div><span className="eyebrow">YOUR WORKSPACE</span><h2>Saved campaigns</h2></div><span className="soft-tag">{campaigns.length} campaigns</span></div>
      {campaigns.length === 0 ? <p className="muted">Your created campaigns will appear here.</p> : campaigns.map(c => <div className="campaign-row" key={c.id}><div><strong>{c.name}</strong><small>{c.brand} · {c.createdAt}</small></div><span className="status-pill">{c.status}</span><button className="text-link" onClick={() => { setSelectedId(c.id); setTab("Overview"); }}>Open workspace →</button></div>)}
    </section>
  </div>;
}

function SectionHeading({ number, title, subtitle }) {
  return <div className="section-heading"><span>{number} / CAMPAIGN PLANNING</span><h2>{title}</h2><p>{subtitle}</p></div>;
}

function Subheading({ title, subtitle }) {
  return <div className="subheading"><h3>{title}</h3>{subtitle && <p>{subtitle}</p>}</div>;
}

function ReviewCard({ title, main, details, tags = [] }) {
  return <div className="review-card"><span>{title}</span><h3>{main}</h3>{details && <p>{details}</p>}{tags.length > 0 && <div className="tag-list">{tags.map(x => <span key={x}>{x}</span>)}</div>}</div>;
}

function WorkspaceList({ title, description, items }) {
  return <div className="panel"><h2>{title}</h2><p>{description}</p>{items.map(x => <div className="pipeline-line" key={x}><strong>{x}</strong><span>0 records</span></div>)}</div>;
}

function BudgetOptimizer() {
  const [budget, setBudget] = useState(200000);
  const [goal, setGoal] = useState("Balanced");
  const [niche, setNiche] = useState("All");
  const chosen = useMemo(() => {
    const pool = creators.filter(c => niche === "All" || c.niche === niche)
      .sort((a, b) => goal === "Engagement" ? b.engagement - a.engagement : goal === "Trust" ? b.trust - a.trust : b.score - a.score);
    const selected = [];
    let remaining = Number(budget) || 0;
    for (const c of pool) {
      if (c.fee <= remaining && selected.length < 6) {
        selected.push(c);
        remaining -= c.fee;
      }
    }
    return selected;
  }, [budget, goal, niche]);
  const spend = chosen.reduce((a, c) => a + c.fee, 0);
  const remaining = Math.max(0, Number(budget) - spend);

  return <>
    <div className="page-heading"><span className="eyebrow">CAMPAIGN ECONOMICS</span><h1>Make every rupee work harder.</h1><p>Build a creator mix within your budget using illustrative creator fee data.</p></div>
    <div className="panel">
      <div className="form-grid">
        <Field label="Total campaign budget"><Input type="number" value={budget} onChange={v => setBudget(v)} /></Field>
        <Field label="Optimization priority"><Select value={goal} onChange={setGoal} options={["Balanced", "Engagement", "Trust"]} /></Field>
        <Field label="Creator niche"><Select value={niche} onChange={setNiche} options={["All", ...categories]} /></Field>
      </div>
      <div className="budget-insights"><div><span>Suggested spend</span><strong>{money(spend)}</strong></div><div><span>Remaining budget</span><strong>{money(remaining)}</strong></div><div><span>Suggested creators</span><strong>{chosen.length}</strong></div></div>
    </div>
    <div className="panel"><div className="panel-heading"><h2>Suggested creator mix</h2><span className="soft-tag">Demo recommendation</span></div>
      {chosen.map(c => <div className="pipeline-line" key={c.id}><div><strong>{c.name}</strong><small>{c.niche} · {c.engagement}% engagement</small></div><strong>{money(c.fee)}</strong></div>)}
      <div className="allocation-banner"><strong>Remaining budget: {money(remaining)}</strong><div className="progress-track"><div style={{ width: `${budget ? spend / budget * 100 : 0}%` }} /></div></div>
    </div>
  </>;
}

function AudienceIntelligence() {
  const data = [{ name: "18–24", value: 42 }, { name: "25–34", value: 34 }, { name: "35–44", value: 16 }, { name: "45+", value: 8 }];
  const citiesData = [{ city: "Mumbai", value: 85 }, { city: "Delhi", value: 72 }, { city: "Pune", value: 65 }, { city: "Bengaluru", value: 59 }, { city: "Chennai", value: 48 }];
  return <>
    <div className="page-heading"><span className="eyebrow">AUDIENCE INTELLIGENCE</span><h1>Know who you influence.</h1><p>Understand audience segments and geographic opportunities.</p></div>
    <div className="dashboard-grid">
      <section className="panel"><h2>Audience age distribution</h2><ResponsiveContainer width="100%" height={260}><PieChart><Pie data={data} dataKey="value" nameKey="name" outerRadius={90} label>{data.map((x, i) => <Cell key={x.name} fill={["#88735b", "#a99a81", "#879176", "#c8bba7"][i]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer><div className="legend">Illustrative audience distribution</div></section>
      <section className="panel"><h2>Audience interest signals</h2>{["Lifestyle & Fashion", "Technology", "Food & Beverage", "Travel", "Beauty & Wellness"].map((x, i) => <div className="interest-row" key={x}><div><span>{x}</span><strong>{[82, 74, 69, 55, 48][i]}%</strong></div><div className="progress-track"><div style={{ width: `${[82, 74, 69, 55, 48][i]}%` }} /></div></div>)}</section>
    </div>
    <section className="panel"><h2>City opportunity index</h2><ResponsiveContainer width="100%" height={260}><BarChart data={citiesData}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="city" /><YAxis /><Tooltip /><Bar dataKey="value" fill="#8a765e" radius={[5, 5, 0, 0]} /></BarChart></ResponsiveContainer></section>
    <p className="demo-disclaimer">Illustrative audience model. These are not actual platform audience analytics.</p>
  </>;
}

function TrustSafety() {
  return <>
    <div className="page-heading"><span className="eyebrow">TRUST & SAFETY INTELLIGENCE</span><h1>Trust before reach.</h1><p>Review creator quality signals and identify records that may need additional checks.</p></div>
    <div className="stats-grid"><StatCard label="Creators reviewed" value="1,284" change="Demo records" icon="◇" /><StatCard label="Low risk" value="82%" change="Illustrative" icon="✓" /><StatCard label="Needs review" value="14%" change="Illustrative" icon="!" /><StatCard label="High risk" value="4%" change="Illustrative" icon="△" /></div>
    <section className="panel"><h2>Creator trust review</h2>{creators.map(c => <div className="pipeline-line" key={c.id}><div><strong>{c.name}</strong><small>{c.handle} · Trust score {c.trust}/100</small></div><span className={`risk ${c.risk.toLowerCase()}`}>{c.risk} risk</span></div>)}</section>
    <section className="panel"><h2>Review methodology</h2><p>Trust indicators are heuristic and illustrative. Review engagement consistency, comment relevance, audience quality, growth patterns and brand collaboration history before making a decision.</p><p>Risk labels are not proof of fraud or misconduct. Independent verification is recommended.</p></section>
  </>;
}

function Analytics() {
  return <>
    <div className="page-heading"><span className="eyebrow">PERFORMANCE INTELLIGENCE</span><h1>Analytics & Reports</h1><p>Monitor campaign performance and understand your marketing efficiency.</p></div>
    <div className="stats-grid"><StatCard label="Total Reach" value="2.8M" change="18.4% growth" icon="↗" /><StatCard label="Engagements" value="164K" change="12.6% growth" icon="♡" /><StatCard label="Campaigns tracked" value="24" change="Across demo data" icon="◈" /><StatCard label="Average CPE" value="₹2.40" change="Illustrative" icon="₹" /></div>
    <section className="panel"><div className="panel-heading"><h2>Campaign reach trend</h2><span className="soft-tag">Illustrative data</span></div><ResponsiveContainer width="100%" height={300}><AreaChart data={trendData}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="month" /><YAxis /><Tooltip /><Area type="monotone" dataKey="reach" stroke="#88735b" fill="#e8dfd1" /></AreaChart></ResponsiveContainer></section>
    <section className="panel"><h2>Campaign performance snapshot</h2><div className="pipeline-line"><strong>Summer Unfiltered</strong><span>Reach: 680K</span></div><div className="pipeline-line"><strong>The Everyday Edit</strong><span>Reach: 420K</span></div><div className="pipeline-line"><strong>Tech Forward</strong><span>Reach: 790K</span></div></section>
  </>;
}

function OutreachAssistant() {
  const [creator, setCreator] = useState(creators[0].name);
  const [brand, setBrand] = useState("");
  const [campaign, setCampaign] = useState("");
  const [tone, setTone] = useState("Friendly & professional");
  const [draft, setDraft] = useState("");
  const generate = () => {
    const selected = creators.find(c => c.name === creator);
    setDraft(`Hi ${selected.name.split(" ")[0]},\n\nHope you're doing well!\n\nI'm reaching out from ${brand || "[Brand Name]"}. We're planning ${campaign || "[Campaign Name]"} and think your ${selected.niche.toLowerCase()} content and audience could be a great fit.\n\nWe'd love to explore a potential collaboration with you. Would you be open to discussing the campaign details, deliverables and commercials?\n\nLooking forward to hearing from you!\n\nBest,\n${brand || "[Brand Team]"}`);
  };
  return <>
    <div className="page-heading"><span className="eyebrow">CREATOR RELATIONSHIPS</span><h1>Outreach Assistant</h1><p>Generate personalised creator outreach drafts in seconds.</p></div>
    <section className="panel outreach-panel">
      <div className="form-grid">
        <Field label="Select creator"><Select value={creator} onChange={setCreator} options={creators.map(c => c.name)} /></Field>
        <Field label="Brand name"><Input value={brand} onChange={setBrand} placeholder="Your brand" /></Field>
        <Field label="Campaign name"><Input value={campaign} onChange={setCampaign} placeholder="Campaign title" /></Field>
        <Field label="Communication tone"><Select value={tone} onChange={setTone} options={["Friendly & professional", "Formal", "Warm & personal", "Short & direct"]} /></Field>
      </div>
      <button className="btn-primary top-gap" onClick={generate}>✦ Generate outreach draft</button>
      {draft && <div className="draft-box"><div className="panel-heading"><h3>Outreach draft</h3><button className="btn-outline" onClick={() => navigator.clipboard?.writeText(draft)}>Copy text</button></div><pre>{draft}</pre><small>Template-generated draft. Review and personalise before sending.</small></div>}
    </section>
  </>;
}

const aiIconMap = {
  "Overview": LayoutDashboard,
  "Creator Discovery": Users,
  "Campaign Studio": Megaphone,
  "Budget Optimizer": Wallet,
  "Audience Intelligence": Radar,
  "Trust & Safety": ShieldCheck,
  "Analytics & Reports": BarChart3,
  "Outreach Assistant": Mail,
  "AI Campaign Assistant": Sparkles
};

function AICampaignAssistant() {
  const [brief, setBrief] = useState("Launch a skincare product for Gen Z in Mumbai and Pune. Focus on awareness and engagement.");
  const [budget, setBudget] = useState("150000");
  const [objective, setObjective] = useState("Brand Awareness");
  const [niche, setNiche] = useState("Beauty");
  const [city, setCity] = useState("Any");
  const [platform, setPlatform] = useState("Any");
  const [count, setCount] = useState("5");
  const [generated, setGenerated] = useState(false);

  const suggestions = useMemo(() => {
    const maxBudget = Math.max(0, Number(budget) || 0);
    const ranked = creators.map(c => {
      let score = c.score * 0.35 + c.trust * 0.25 + c.engagement * 5 * 0.20 + Math.min(c.growth, 25) * 0.8;
      if (niche !== "All" && c.niche === niche) score += 12;
      if (city !== "Any" && c.city === city) score += 9;
      if (platform !== "Any" && c.platform === platform) score += 7;
      if (c.risk === "High") score -= 25;
      if (c.risk === "Medium") score -= 7;
      return { ...c, match: Math.min(99, Math.round(score)) };
    }).filter(c => c.fee <= maxBudget && c.risk !== "High")
      .sort((a, b) => b.match - a.match);
    const selected = [];
    let remaining = maxBudget;
    for (const c of ranked) {
      if (selected.length >= Math.max(1, Number(count) || 1)) break;
      if (c.fee <= remaining) {
        selected.push(c);
        remaining -= c.fee;
      }
    }
    return { selected, remaining, spend: maxBudget - remaining };
  }, [budget, niche, city, platform, count]);

  const run = () => setGenerated(true);

  return <>
    <div className="page-heading ai-page-heading">
      <span className="eyebrow">INFLUENCE OS / AI INTELLIGENCE</span>
      <h1>Meet your campaign co-pilot.</h1>
      <p>Describe your campaign. Get a creator shortlist, fit scores and a budget-aware recommendation.</p>
    </div>
    <div className="ai-hero">
      <div className="ai-hero-orb"><Sparkles size={25} /></div>
      <div><span className="ai-kicker">AI-ASSISTED CREATOR MATCHING</span><h2>From campaign brief to creator shortlist.</h2>
      <p>Recommendations are generated from the platform's illustrative creator dataset using transparent matching rules.</p></div>
      <span className="ai-live-pill"><i /> READY TO ANALYSE</span>
    </div>
    <div className="ai-workspace">
      <section className="panel ai-input-panel">
        <div className="panel-heading"><div><span className="eyebrow">01 / CAMPAIGN INPUT</span><h2>Tell us what you're planning</h2></div><span className="ai-mini-icon"><Sparkles size={16}/></span></div>
        <Field label="Campaign brief"><textarea rows="5" value={brief} onChange={e => setBrief(e.target.value)} placeholder="Describe your product, target audience, campaign goals and location..." /></Field>
        <div className="form-grid ai-form-grid">
          <Field label="Campaign objective"><Select value={objective} onChange={setObjective} options={objectives} /></Field>
          <Field label="Campaign budget (₹)"><Input type="number" min="0" value={budget} onChange={setBudget} /></Field>
          <Field label="Creator niche"><Select value={niche} onChange={setNiche} options={["All", ...categories]} /></Field>
          <Field label="Target city"><Select value={city} onChange={setCity} options={["Any", ...cities]} /></Field>
          <Field label="Preferred platform"><Select value={platform} onChange={setPlatform} options={["Any", "Instagram", "YouTube"]} /></Field>
          <Field label="Number of creators"><Input type="number" min="1" max="8" value={count} onChange={setCount} /></Field>
        </div>
        <button className="btn-primary ai-generate-btn" onClick={run}><Sparkles size={15}/> Analyse campaign & suggest creators <ChevronRight size={16}/></button>
        <p className="ai-footnote">Demo intelligence: this feature uses local sample data and scoring logic. It does not access live social accounts or an external AI model.</p>
      </section>
      <section className="panel ai-results-panel">
        <div className="panel-heading"><div><span className="eyebrow">02 / RECOMMENDATIONS</span><h2>Your creator shortlist</h2></div><span className="soft-tag">{generated ? `${suggestions.selected.length} matches` : "Awaiting brief"}</span></div>
        {!generated ? <div className="ai-empty"><div className="ai-empty-icon"><Bot size={27}/></div><h3>Your recommendations will appear here.</h3><p>Enter your campaign details and run the analysis to see the best-fit creators within your budget.</p><div className="ai-empty-steps"><span>01 · Understand brief</span><span>02 · Score creator fit</span><span>03 · Optimise budget</span></div></div> :
          <>
            <div className="ai-summary-grid">
              <div><small>Suggested spend</small><strong>{money(suggestions.spend)}</strong></div>
              <div><small>Budget remaining</small><strong>{money(suggestions.remaining)}</strong></div>
              <div><small>Creators matched</small><strong>{suggestions.selected.length}</strong></div>
            </div>
            {suggestions.selected.length ? suggestions.selected.map(c => <article className="ai-match-card" key={c.id}>
              <div className="avatar">{c.name.split(" ").map(x => x[0]).join("")}</div>
              <div className="ai-match-main"><strong>{c.name}</strong><small>{c.handle} · {c.niche} · {c.city}</small><div className="ai-match-tags"><span>{c.platform}</span><span>{c.engagement}% engagement</span><span>{c.trust}/100 trust</span></div></div>
              <div className="ai-match-score"><strong>{c.match}</strong><small>MATCH</small></div>
              <div className="ai-match-fee">{money(c.fee)}<small>Indicative fee</small></div>
            </article>) : <div className="notice">No creators fit the current budget and filters. Try increasing the budget or broadening your criteria.</div>}
            <div className="ai-explanation"><strong><Sparkles size={14}/> Why these creators?</strong><p>Creators are ranked using niche, location and platform alignment, engagement, trust and growth indicators. Higher match scores indicate stronger alignment with the selected criteria—not guaranteed campaign results.</p></div>
          </>
        }
      </section>
    </div>
    <p className="demo-disclaimer">All creator records, fees, match scores and forecasts are fictional illustrative demo data. Validate creator insights independently before contracting.</p>
  </>;
}

function InfluenceChatbot({ campaigns, setPage }) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hi! I'm ORBIT, your creator intelligence assistant. I can help shortlist creators, plan campaign budgets and explain creator match scores. What are you working on?" }
  ]);

  const answer = (raw) => {
    const q = raw.toLowerCase();
    if (q.includes("creator") || q.includes("influencer") || q.includes("suggest")) {
      const top = [...creators].sort((a,b) => b.score - a.score).slice(0,3);
      return `Based on the sample creator database, here are three strong overall profiles:\n${top.map((c,i) => `${i+1}. ${c.name} — ${c.niche}, ${c.engagement}% engagement, trust ${c.trust}/100, indicative fee ${money(c.fee)}.`).join("\n")}\n\nFor campaign-specific recommendations, open AI Campaign Assistant and enter your brief, budget and target audience.`;
    }
    if (q.includes("budget") || q.includes("cost") || q.includes("₹") || q.includes("rupee")) {
      return "A practical starting point is to allocate around 60–70% to creator fees, 10–15% to production, 10–15% to paid promotion and keep the balance for management and contingency. Adjust this to your campaign objective and actual quotations.";
    }
    if (q.includes("campaign") || q.includes("launch") || q.includes("objective")) {
      return `You currently have ${campaigns.length} campaign(s) saved in this browser. Start in Campaign Studio to define the brief, objective, schedule, audience, creator criteria, budget and deliverables.`;
    }
    if (q.includes("trust") || q.includes("fake") || q.includes("risk")) {
      return "Review trust score, engagement quality, audience relevance, growth consistency and comment quality together. A risk label is only a screening signal—not proof of fake followers or misconduct.";
    }
    if (q.includes("hello") || q.includes("hi") || q.includes("hey")) {
      return "Hey! Tell me your campaign category, objective, target audience and budget. I'll help you decide the next step.";
    }
    return "I can help with creator suggestions, campaign planning, budget allocation, trust checks and outreach drafts. Try: “Suggest creators for a ₹1 lakh beauty campaign” or “How should I split my budget?”";
  };

  const send = (textValue = message) => {
    const clean = textValue.trim();
    if (!clean) return;
    setMessages(prev => [...prev, { role: "user", text: clean }, { role: "assistant", text: answer(clean) }]);
    setMessage("");
  };

  return <div className="chatbot-root">
    {open && <section className="chat-window">
      <header className="chat-header"><div className="chat-bot-avatar"><Bot size={19}/></div><div><strong>ORBIT</strong><small><i/> Demo intelligence · Online</small></div><button onClick={() => setOpen(false)} aria-label="Close chat"><X size={18}/></button></header>
      <div className="chat-messages">{messages.map((m,i) => <div className={`chat-bubble ${m.role}`} key={i}>{m.text}</div>)}</div>
      <div className="chat-suggestions"><button onClick={() => send("Suggest top creators for my campaign")}>Suggest creators</button><button onClick={() => send("Help me plan my campaign budget")}>Plan budget</button></div>
      <form className="chat-compose" onSubmit={e => { e.preventDefault(); send(); }}><input value={message} onChange={e => setMessage(e.target.value)} placeholder="Ask about your campaign..." /><button type="submit" aria-label="Send message"><Send size={17}/></button></form>
      <div className="chat-disclaimer">Demo assistant · Responses use local sample data and predefined logic.</div>
    </section>}
    <button className={`chat-launcher ${open ? "is-open" : ""}`} onClick={() => setOpen(v => !v)} aria-label={open ? "Close assistant" : "Open assistant"}>{open ? <X size={22}/> : <MessageCircle size={23}/>}<span>{open ? "Close" : "Ask AI"}</span></button>
  </div>;
}

export default function App() {
  const [page, setPage] = useState("Overview");
  const [campaigns, setCampaigns] = useState(() => {
    try { return JSON.parse(localStorage.getItem("influence_campaigns") || "[]"); }
    catch { return []; }
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => { localStorage.setItem("influence_campaigns", JSON.stringify(campaigns)); }, [campaigns]);

  const renderPage = () => {
    switch (page) {
      case "Creator Discovery": return <CreatorDiscovery />;
      case "Campaign Studio": return <CampaignStudio campaigns={campaigns} setCampaigns={setCampaigns} />;
      case "Budget Optimizer": return <BudgetOptimizer />;
      case "Audience Intelligence": return <AudienceIntelligence />;
      case "Trust & Safety": return <TrustSafety />;
      case "Analytics & Reports": return <Analytics />;
      case "Outreach Assistant": return <OutreachAssistant />;
      case "AI Campaign Assistant": return <AICampaignAssistant />;
      default: return <Overview setPage={setPage} campaigns={campaigns} />;
    }
  };

  return (
    <div className="app-layout">
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand-lockup"><div className="brand-mark"><span>i</span></div><div><strong>INFLUENCE<span>OS</span></strong><small>CREATOR INTELLIGENCE</small></div></div>
        <div className="workspace-label">WORKSPACE</div>
        <nav>{navItems.map(([label]) => {
          const Icon = aiIconMap[label] || Sparkles;
          return <button key={label} className={`nav-link ${page === label ? "active" : ""}`} onClick={() => { setPage(label); setSidebarOpen(false); }}>
            <span className="nav-icon"><Icon size={17} strokeWidth={1.8}/></span>{label}{label === "AI Campaign Assistant" && <span className="nav-new ai-nav-new">AI</span>}{label === "Campaign Studio" && <span className="nav-new">NEW</span>}
          </button>;
        })}</nav>
        <div className="sidebar-ai-card"><div className="sidebar-ai-icon"><Sparkles size={16}/></div><strong>ORBIT · AI partner</strong><p>Find creators that fit your next brief.</p><button onClick={() => setPage("AI Campaign Assistant")}>Explore AI <ChevronRight size={13}/></button></div>
        <div className="sidebar-bottom"><div className="profile-avatar">MT</div><div><strong>Marketing Workspace</strong><small>Demo environment</small></div><span>⌄</span></div>
      </aside>
      <main className="main-area">
        <header className="topbar"><button className="mobile-menu" onClick={() => setSidebarOpen(!sidebarOpen)} aria-label="Open menu"><Menu size={20}/></button><div className="breadcrumb">Workspace <span>/</span> <strong>{page}</strong></div><div className="topbar-right"><span className="demo-tag">DEMO ENVIRONMENT</span><button className="topbar-icon-button" aria-label="Notifications"><Bell size={17}/><i/></button><div className="profile-avatar small-profile">MT</div></div></header>
        <div className="page-content">{renderPage()}</div>
        <footer className="app-footer"><span>INFLUENCE OS</span><span>Creator Intelligence Platform · AI-assisted demo build</span></footer>
      </main>
      <InfluenceChatbot campaigns={campaigns} setPage={setPage}/>
    </div>
  );
}