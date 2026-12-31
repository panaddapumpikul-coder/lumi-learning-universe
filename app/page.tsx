"use client";

import { useState } from "react";
import {
  BookOpen, BrainCircuit, ChartNoAxesCombined, Code2, Compass, Languages,
  Moon, Sun, Sparkles, Flame, Coins, Clock3, ChevronRight,
  CalendarCheck, Search, Bell, Menu, X, ArrowUpRight, Play, LockKeyhole
} from "lucide-react";

const courses = [
  { icon: "◈", title: "Finance & Accounting", sub: "Money, markets and business", lessons: "12 learning paths", color: "rose", progress: 38 },
  { icon: "∑", title: "Mathematics & Statistics", sub: "Build strong analytical thinking", lessons: "18 learning paths", color: "violet", progress: 24 },
  { icon: "文", title: "Languages", sub: "English · French · Chinese", lessons: "9 learning paths", color: "peach", progress: 52 },
  { icon: "</>", title: "Programming & AI", sub: "Python, SQL and machine learning", lessons: "15 learning paths", color: "blue", progress: 16 },
];

const navItems = [
  { label: "Overview", icon: Compass },
  { label: "My courses", icon: BookOpen },
  { label: "AI Tutor", icon: BrainCircuit },
  { label: "Progress", icon: ChartNoAxesCombined },
];

export default function Home() {
  const [dark, setDark] = useState(true);
  const [active, setActive] = useState("Overview");
  const [checkedIn, setCheckedIn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  const xp = checkedIn ? 145 : 120;
  const visibleCourses = courses.filter(c => (c.title + c.sub).toLowerCase().includes(query.toLowerCase()));

  return (
    <main className={dark ? "app dark" : "app light"}>
      <div className="ambient ambient-one" /><div className="ambient ambient-two" /><div className="stars" />
      <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
        <div className="brand"><div className="brand-mark"><Sparkles size={20}/></div><div><b>LUMI</b><small>MY LEARNING UNIVERSE</small></div><button className="close-menu" onClick={() => setMenuOpen(false)}><X size={18}/></button></div>
        <div className="profile"><div className="avatar">A</div><div><b>Welcome back!</b><small>Your space to grow ✦</small></div><span className="online-dot"/></div>
        <p className="nav-caption">YOUR SPACE</p>
        <nav>{navItems.map(({label, icon: Icon}) => <button key={label} className={`nav-item ${active === label ? "selected" : ""}`} onClick={() => {setActive(label); setMenuOpen(false);}}><Icon size={18}/><span>{label}</span>{label === "AI Tutor" && <i className="new-tag">NEW</i>}</button>)}</nav>
        <p className="nav-caption explore-caption">EXPLORE</p>
        <nav>
          <button className="nav-item" onClick={() => setActive("Learning labs")}><Code2 size={18}/><span>Learning labs</span></button>
          <button className="nav-item" onClick={() => setActive("Languages")}><Languages size={18}/><span>Languages</span></button>
        </nav>
        <div className="sidebar-bottom"><div className="mini-pet"><span>🐹</span><div><b>Little Lumi</b><small>Ready to study?</small></div><span className="spark">✦</span></div><div className="sidebar-foot">Made for curious minds <span>♡</span></div></div>
      </aside>

      <section className="main-area">
        <header className="topbar"><button className="mobile-menu" onClick={() => setMenuOpen(true)}><Menu size={20}/></button><div className="breadcrumb">My universe <span>/</span> <b>{active}</b></div><div className="top-actions"><div className="date-pill"><span className="tiny-sun">✧</span> A little progress every day</div><button className="icon-btn" aria-label="Notifications"><Bell size={18}/><i/></button><button className="theme-btn" onClick={() => setDark(!dark)} aria-label="Toggle theme">{dark ? <Sun size={17}/> : <Moon size={17}/>}<span>{dark ? "Light mode" : "Dark mode"}</span></button></div></header>

        <div className="content">
          <section className="welcome-row"><div><div className="eyebrow"><span/> YOUR PERSONAL LEARNING SPACE</div><h1>Good afternoon, <em>Airin.</em></h1><p>Every small step brings you closer to the person you want to become.</p></div><div className="welcome-art"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="moon">☾</div><span className="art-star star-a">✦</span><span className="art-star star-b">✧</span><span className="art-star star-c">·</span></div></section>

          {active === "Overview" ? (<>
          <section className="stats-grid">
            <div className="stat-card"><div className="stat-icon pink"><Flame size={18}/></div><div><small>Study streak</small><strong>3 <span>days</span></strong><p>Keep the rhythm going</p></div><span className="stat-spark">✦</span></div>
            <div className="stat-card"><div className="stat-icon gold"><Sparkles size={18}/></div><div><small>Total experience</small><strong>{xp} <span>XP</span></strong><p>You're growing every day</p></div><span className="stat-spark">✦</span></div>
            <div className="stat-card"><div className="stat-icon lilac"><Coins size={18}/></div><div><small>Little treasures</small><strong>{checkedIn ? 40 : 35} <span>coins</span></strong><p>Save up for a new look</p></div><span className="stat-spark">✦</span></div>
            <div className="stat-card"><div className="stat-icon blue"><Clock3 size={18}/></div><div><small>Learning time</small><strong>8.5 <span>hrs</span></strong><p>This month so far</p></div><span className="stat-spark">✦</span></div>
          </section>

          <section className="dashboard-grid">
            <div className="panel continue-panel"><div className="section-heading"><div><span className="eyebrow">PICK UP WHERE YOU LEFT OFF</span><h2>Continue learning</h2></div><button className="text-link" onClick={() => setActive("My courses")}>All courses <ChevronRight size={15}/></button></div><div className="lesson-feature"><div className="lesson-symbol">₿</div><div className="lesson-info"><span className="lesson-type">FINANCE · BEGINNER</span><h3>Time Value of Money</h3><p>Understand how money grows over time.</p><div className="progress-line"><span style={{width:"62%"}}/></div><small>Lesson 3 of 5 <b>62%</b></small></div><button className="play-btn" onClick={() => setActive("My courses")}><Play size={17} fill="currentColor"/></button></div></div>
            <div className="panel checkin-panel"><div className="section-heading"><div><span className="eyebrow">A MOMENT FOR YOU</span><h2>Daily check-in</h2></div><CalendarCheck size={19} className="muted-icon"/></div><div className="checkin-body"><div className="checkin-emoji">{checkedIn ? "🌟" : "🌙"}</div><div><b>{checkedIn ? "You're all checked in!" : "Show up for yourself."}</b><p>{checkedIn ? "Lovely! Your little reward is waiting." : "A small step is still a step."}</p></div></div><button className={`checkin-btn ${checkedIn ? "done" : ""}`} disabled={checkedIn} onClick={() => setCheckedIn(true)}>{checkedIn ? "Checked in · +25 XP · +5 coins" : "Check in today"} <ArrowUpRight size={16}/></button></div>
          </section>

          <section className="courses-section"><div className="section-heading"><div><span className="eyebrow">GROW AT YOUR OWN PACE</span><h2>Explore your universe</h2></div><div className="search-box"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Find something to learn..." /></div></div><div className="course-grid">{visibleCourses.map(c => <button className="course-card" key={c.title} onClick={() => setActive(c.title)}><div className={`course-icon ${c.color}`}>{c.icon}</div><div className="course-arrow"><ArrowUpRight size={16}/></div><h3>{c.title}</h3><p>{c.sub}</p><div className="course-meta"><span>{c.lessons}</span><b>{c.progress}%</b></div><div className="progress-line"><span style={{width:`${c.progress}%`}}/></div></button>)}</div></section>

          <section className="bottom-grid"><div className="panel goal-panel"><div className="section-heading"><div><span className="eyebrow">YOUR LITTLE WINS</span><h2>Weekly focus</h2></div><span className="goal-label">THIS WEEK</span></div><div className="goal-content"><div className="goal-ring"><div><b>2/5</b><small>sessions</small></div></div><div className="goal-copy"><b>You're building a habit.</b><p>Two learning sessions done. Three more to reach your weekly goal.</p><div className="week-dots">{["M","T","W","T","F","S","S"].map((d,i)=><span className={i<2?"complete":""} key={i}>{d}</span>)}</div></div></div></div><div className="panel tutor-panel"><div className="tutor-glow"/><div className="tutor-content"><div className="tutor-icon"><BrainCircuit size={22}/></div><span className="eyebrow">A FRIEND IN YOUR LEARNING JOURNEY</span><h2>Curious about something?</h2><p>Your AI Tutor will be here to help explain, practise and grow with you.</p><button className="tutor-btn" onClick={() => setActive("AI Tutor")}>Meet your AI Tutor <ChevronRight size={16}/></button><small className="integration-note"><LockKeyhole size={12}/> AI connection will be added after Irin AI audit.</small></div></div></section>

          <footer>© 2026 LUMI · A universe of your own <span>Made with a little magic ✦</span></footer>
          </>) : (
            <section className="workspace-view">
              {active === "My courses" ? <>
                <div className="section-heading"><div><span className="eyebrow">YOUR LEARNING LIBRARY</span><h2>My courses</h2></div><div className="search-box"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search courses..." /></div></div>
                <p className="view-intro">Choose a subject to explore its learning paths and lessons.</p>
                <div className="course-grid">{visibleCourses.map(c => <button className="course-card" key={c.title} onClick={() => setActive(c.title)}><div className={`course-icon ${c.color}`}>{c.icon}</div><div className="course-arrow"><ArrowUpRight size={16}/></div><h3>{c.title}</h3><p>{c.sub}</p><div className="course-meta"><span>{c.lessons}</span><b>{c.progress}%</b></div><div className="progress-line"><span style={{width:`${c.progress}%`}}/></div></button>)}</div>
              </> : active === "AI Tutor" ? <>
                <span className="eyebrow">YOUR STUDY COMPANION</span><h2 className="view-title">AI Tutor</h2><div className="panel tutor-workspace"><div className="tutor-icon"><BrainCircuit size={24}/></div><h3>Your learning companion is getting ready.</h3><p>The chat interface and AI connection are not enabled yet. LUMI will keep its learning features available independently. Irin AI will not be connected until its project is audited and you approve the integration.</p><div className="integration-status"><LockKeyhole size={15}/> Integration status: not connected</div></div>
              </> : active === "Progress" ? <>
                <span className="eyebrow">YOUR JOURNEY SO FAR</span><h2 className="view-title">Learning progress</h2><div className="stats-grid"><div className="stat-card"><div className="stat-icon gold"><Sparkles size={18}/></div><div><small>Total experience</small><strong>{xp} <span>XP</span></strong><p>Demo progress</p></div></div><div className="stat-card"><div className="stat-icon pink"><Flame size={18}/></div><div><small>Study streak</small><strong>3 <span>days</span></strong><p>Sample data</p></div></div><div className="stat-card"><div className="stat-icon blue"><Clock3 size={18}/></div><div><small>Learning time</small><strong>8.5 <span>hrs</span></strong><p>This month</p></div></div></div><div className="panel progress-list"><h3>Course completion</h3>{courses.map(c=><div className="progress-row" key={c.title}><div><b>{c.title}</b><span>{c.progress}%</span></div><div className="progress-line"><span style={{width:`${c.progress}%`}}/></div></div>)}</div>
              </> : active === "Learning labs" ? <>
                <span className="eyebrow">LEARN BY MAKING</span><h2 className="view-title">Learning labs</h2><p className="view-intro">Practice with guided mini-projects. Interactive coding execution will be added in a later stage.</p><div className="course-grid"><button className="course-card" onClick={()=>setActive("Programming & AI")}><div className="course-icon blue"><Code2 size={19}/></div><h3>Code studio</h3><p>Python · SQL · Web development</p><span className="lesson-type">OPEN LEARNING PATH <ChevronRight size={13}/></span></button><button className="course-card" onClick={()=>setActive("Finance & Accounting")}><div className="course-icon rose">◈</div><h3>Finance lab</h3><p>Accounting and financial case studies</p><span className="lesson-type">OPEN LEARNING PATH <ChevronRight size={13}/></span></button></div>
              </> : active === "Languages" ? <>
                <span className="eyebrow">WORDS OPEN WORLDS</span><h2 className="view-title">Language studio</h2><p className="view-intro">Choose a language to begin your practice journey.</p><div className="course-grid">{["English","French","Chinese"].map((lang,i)=><button className="course-card" key={lang} onClick={()=>setActive("Languages")}><div className={`course-icon ${["blue","peach","rose"][i]}`}>{["A","é","文"][i]}</div><h3>{lang}</h3><p>Vocabulary · Grammar · Speaking</p><span className="lesson-type">PRACTICE PATH COMING SOON</span></button>)}</div>
              </> : <>
                <span className="eyebrow">YOUR LEARNING PATH</span><h2 className="view-title">{active}</h2><p className="view-intro">Explore this subject through short lessons, practice and real-world projects.</p><div className="panel progress-list"><h3>Learning path</h3>{["Foundations and key concepts","Guided examples","Practice and knowledge check","Applied mini-project"].map((lesson,i)=><div className="lesson-row" key={lesson}><span className="lesson-number">{String(i+1).padStart(2,"0")}</span><div><b>{lesson}</b><small>{i===0?"Start here":"Unlock after the previous lesson"}</small></div><span className="lesson-lock">{i===0?"START":"SOON"}</span></div>)}</div>
              </>}
            </section>
          )}
        </div>
      </section>
    </main>
  );
}
