const {useState,useEffect,useRef}=React;
const html=htm.bind(React.createElement);
const HOME=document.body.dataset.page==="works"?"index.html":"";

const IMG="images/",V=".jpg?v=4";

/* ---------- content (fa from the artist's texts; en translated) ---------- */
const T={
fa:{
  name:"هدی صلاحیان", role:"نقاش و هنرمند تجسمی", roleEn:"Painter & Visual Artist",
  nav:{bio:"بیوگرافی",st:"بیانیه",works:"آثار",ps:"مجموعه شخصی",contact:"ارتباط"},allWorks:"مشاهده همه آثار",worksT:"آثار",worksLead:"مجموعه‌ای از نقاشی‌ها، طراحی‌ها و مطالعات بصری",more:"ادامه متن",less:"بستن متن",
  lang:"EN",
  ann:"نقاشی آبرنگ · طراحی · مجموعه شخصی",
  stepsT:"رویکرد من",
  steps:[
   ["آغاز از یک پرسش","گاهی یک اندیشه، گاهی یک تجربه زیسته و گاهی یک فرم بصری، نقطه شروع کار است."],
   ["انتخاب مدیوم","زغال، پاستل روغنی و اکریلیک را بر اساس ظرفیتشان برای همراهی با ایده و کیفیت احساسی اثر انتخاب می‌کنم."],
   ["آزمودن در طراحی","طراحی و مطالعات بصری فضایی برای آزمودن خط، فرم، بافت و ماده پیش از رسیدن به شکل نهایی است."],
   ["گسترش تدریجی","زبان بصری من در حال شکل‌گیری است؛ جست‌وجویی باز برای بیانی صادقانه‌تر از آنچه در تجربه انسانی پنهان می‌ماند."]],
  heroLead:"از سال ۱۳۹۶، در مسیر تجربه، جست‌وجو و توسعه بیان شخصی در نقاشی فعالیت می‌کنم. فعالیت هنری من طیف گسترده‌ای از تجربه‌های آبرنگ، طراحی و مطالعات بصری را در بر می‌گیرد و در ادامه، با تمرکز بر انسان، تجربه‌های درونی و آنچه در کلمات نمی‌گنجد، به جست‌وجوهای شخصی و مفهومی گسترش یافته است.",
  cta:"مشاهده آثار", heroTag:"آبرنگ روی کاغذ",
  collections:"مجموعه‌های هنری", view:"مشاهده مجموعه", soonCard:"به‌زودی",
  bioT:"بیوگرافی هنری",
  bio:[
   "هدی صلاحیان فعالیت حرفه‌ای خود را در زمینه نقاشی از سال ۱۳۹۶ آغاز کرده است. مسیر هنری او با تمرکز تخصصی بر آبرنگ شکل گرفته و طی سال‌ها، با مطالعه، تمرین و تجربه مستمر در این مدیوم، به شناختی عمیق از ظرفیت‌های تکنیکی و بصری آن دست یافته است. او در کنار فعالیت حرفه‌ای خود، تجربه آموزش مستقل آبرنگ را نیز داشته است.",
   "در ادامه مسیر، توجه او به ابعاد گسترده‌تری از نقاشی و امکان بیان تجربه‌های شخصی و درونی از طریق تصویر گسترش یافته است. این جست‌وجوها به تجربه در مدیوم‌هایی همچون زغال، پاستل روغنی و اکریلیک و مطالعه عناصر بصری مانند خط، فرم، بافت و ماده انجامیده‌اند.",
   "در آثار و مطالعات جدیدتر او، انسان و تجربه‌های درونی جایگاه محوری دارند. توجه به رنج، احساسات پنهان، سکوت، کشمکش‌های ذهنی و تجربه‌هایی که به‌سادگی قابل بیان نیستند، بخشی از دغدغه‌های شکل‌گیری آثار شخصی او را تشکیل می‌دهند.",
   "او در حال توسعه زبان بصری و رویکرد شخصی خود در نقاشی است و بخشی از این جست‌وجوها همچنان در مرحله پژوهش، تجربه و شکل‌گیری قرار دارند. در کنار این مسیر، آبرنگ همچنان بخش مهمی از پیشینه و فعالیت حرفه‌ای اوست؛ مدیومی که تجربه طولانی کار با آن، جایگاه ویژه‌ای در مسیر هنری‌اش دارد.",
   "هدف او ادامه این جست‌وجوها، گسترش بیان شخصی و توسعه فعالیت هنری در ارتباط با فضای هنر معاصر و عرصه بین‌المللی است."],
  media:["آبرنگ","زغال","پاستل روغنی","اکریلیک"],
  stT:"بیانیه هنری",
  stQuote:"برای من، نقاشی به‌تدریج به راهی برای بیان چیزهایی تبدیل شد که همیشه امکان گفتن مستقیم آن‌ها وجود ندارد.",
  st:[
   "من به‌عنوان فردی آرام و کم‌حرف، همواره با دنیایی از فکرها، احساسات و تجربه‌های درونی زندگی کرده‌ام؛ چیزهایی که گاهی در سکوت باقی می‌مانند و به‌سادگی در قالب کلمات جای نمی‌گیرند. نقاشی برای من امکانی فراهم کرده است تا به این لایه‌های پنهان نزدیک شوم و آن‌ها را از طریق تصویر، فرم و ماده بیان کنم.",
   "توجه من بیش از آنکه به بازنمایی صرف آنچه در برابر چشم قرار دارد محدود باشد، به تجربه‌هایی معطوف است که در درون انسان شکل می‌گیرند؛ رنج‌ها، تناقض‌ها، خاطرات، احساسات و کشمکش‌هایی که ممکن است دیده نشوند، اما بر زندگی و ادراک ما تأثیر می‌گذارند.",
   "در فرایند خلق، مفهوم، احساس و تجربه در کنار یکدیگر قرار می‌گیرند و به نقطه شروعی برای شکل‌گیری تصویر تبدیل می‌شوند. گاهی یک پرسش یا اندیشه، گاهی یک تجربه زیسته و گاهی یک فرم یا نشانه بصری، آغازگر این فرایند است.",
   "در حال حاضر، زغال، پاستل روغنی و گاهی اکریلیک از جمله موادی هستند که با آن‌ها کار و تجربه می‌کنم. انتخاب هر مدیوم برای من به ظرفیت آن در همراهی با ایده و کیفیت احساسی اثر وابسته است. آبرنگ نیز که بخش مهمی از تجربه و فعالیت حرفه‌ای من را شکل داده، همچنان جایگاه خود را در مسیر هنری‌ام حفظ کرده است.",
   "زبان بصری و رویکرد شخصی من همچنان در حال شکل‌گیری و توسعه است. این مسیر را فرایندی باز می‌دانم؛ جست‌وجویی برای یافتن شکل‌هایی دقیق‌تر و صادقانه‌تر از بیان آنچه در تجربه انسانی پنهان می‌ماند."],
  wc:{t:"مجموعه آبرنگ",k:"A. Watercolor",p:[
   "آبرنگ بخش مهمی از تجربه و فعالیت حرفه‌ای من در نقاشی را تشکیل می‌دهد. سال‌ها کار مستمر با این مدیوم، فرصتی برای شناخت ظرفیت‌های تکنیکی و بصری آن فراهم کرده است؛ از شفافیت و لطافت رنگ‌دانه‌ها تا شدت رنگ، لایه‌گذاری و امکان ایجاد کیفیت‌های متنوع در سطح تصویر.",
   "برای من، آبرنگ مدیومی ظریف و در عین حال چالش‌برانگیز است که کار با آن نیازمند شناخت دقیق ماده، آب، رنگ و کنترل رابطه میان آن‌هاست. تجربه کار با این مدیوم، بخش ارزشمندی از مسیر یادگیری و فعالیت حرفه‌ای من بوده و همچنان در کنار دیگر تجربه‌های هنری‌ام ادامه دارد.",
   "این مجموعه شامل آثاری است که در جریان تجربه و فعالیت حرفه‌ای من با آبرنگ شکل گرفته‌اند."]},
  dr:{t:"طراحی‌ها و مطالعات بصری",k:"Drawings & Studies",p:[
   "طراحی برای من فضایی برای آزمودن، کشف و توسعه ایده‌هاست؛ جایی که فکر، احساس و تجربه می‌توانند پیش از رسیدن به یک شکل نهایی، در قالب خط، فرم، بافت و ماده مورد بررسی قرار گیرند.",
   "این بخش مجموعه‌ای از طراحی‌ها، مطالعات اولیه، اتودها و تجربه‌های بصری را در بر می‌گیرد. برخی از این آثار به‌عنوان کارهایی مستقل شکل گرفته‌اند و برخی دیگر بخشی از فرایند جست‌وجو و توسعه ایده‌هایی هستند که ممکن است در ادامه به آثار دیگری تبدیل شوند.",
   "در این مطالعات، زغال و پاستل روغنی از جمله مواد مورد استفاده من هستند و گاهی اکریلیک نیز در کنار آن‌ها به کار گرفته می‌شود. آنچه این آثار را به یکدیگر پیوند می‌دهد، صرفاً نوع ماده یا تکنیک نیست، بلکه فرایند کشف و بررسی امکان‌های مختلف بیان بصری است.",
   "این مجموعه بازتابی از مسیر تجربه، آزمون و شکل‌گیری تدریجی زبان بصری من است."]},
  ps:{t:"مجموعه شخصی",k:"Personal Collection",p:[
   "این مجموعه از تأملات و تجربه‌های شخصی من درباره انسان و لایه‌های درونی زندگی شکل می‌گیرد. نقطه آغاز آن توجه به رنج‌ها، احساسات پنهان، سکوت‌ها و تجربه‌هایی است که گاهی در ظاهر دیده نمی‌شوند، اما در عمق وجود انسان حضور دارند.",
   "برای من، رنج تنها به یک اتفاق یا وضعیت مشخص محدود نیست. می‌تواند در خاطره‌ای باقی‌مانده، احساسی فروخورده، کشمکشی درونی یا تجربه‌ای باشد که امکان بیان کامل آن وجود نداشته است. این لایه‌های پنهان، موضوع جست‌وجو و تأمل من در این مجموعه هستند.",
   "اگرچه این آثار از تجربه‌ها و تأملات شخصی سرچشمه می‌گیرند، قصد ندارم آن‌ها را صرفاً به روایت فردی خود محدود کنم. علاقه‌مندم به کیفیت‌هایی نزدیک شوم که می‌توانند میان تجربه شخصی و تجربه مشترک انسانی ارتباط برقرار کنند؛ لحظاتی که مخاطب ممکن است در مواجهه با آن‌ها، بخشی از تجربه یا احساس خود را بازشناسد.",
   "در این مجموعه، تصویر برای من راهی برای نزدیک شدن به پرسش‌هاست، نه ارائه پاسخ‌های قطعی. هر اثر بخشی از فرایندی در حال شکل‌گیری است؛ تلاشی برای یافتن فرم و بیانی متناسب با تجربه‌هایی که همیشه به‌آسانی قابل توصیف نیستند.",
   "این مجموعه همچنان در حال توسعه است و زبان بصری آن از طریق تجربه، مطالعه و خلق آثار تازه شکل می‌گیرد."]},
  studio:"در کارگاه", medium:"آبرنگ روی کاغذ",
  soonT:"به‌زودی", soonP:"آثار این بخش به‌زودی منتشر می‌شوند.", wip:"این مجموعه در حال شکل‌گیری است.",
  cT:"ارتباط", cP:"برای ارتباط درباره آثار، همکاری‌های هنری، نمایشگاه‌ها و پروژه‌های مشترک، می‌توانید از طریق ایمیل با من در تماس باشید.",
  email:"ایمیل", ig:"اینستاگرام", loc:"محل فعالیت", locV:"ایران",
  rights:"تمامی حقوق آثار محفوظ است.", close:"بستن", prev:"قبلی", next:"بعدی",
  alts:{"img-8":"پرتره دختر با سربند نقره‌ای","img-5":"لیموها","img-3":"پرتره خندان","img-1":"خرمالو در بشقاب گل‌دار","img-6":"زن با روسری سبز","img-2":"پرتره سالوادور دالی","img-7":"سیب‌ها","img-4":"زن با شال رنگی","img-9":"دختر با تاج گل"}
},
en:{
  name:"Hoda Salahian", role:"Painter & Visual Artist", roleEn:"Painter & Visual Artist",
  nav:{bio:"Biography",st:"Statement",works:"Works",ps:"Personal",contact:"Contact"},allWorks:"View all works",worksT:"Works",worksLead:"Paintings, drawings and visual studies",more:"Read more",less:"Show less",
  lang:"فا",
  ann:"Watercolor · Drawing · The Weight Within",
  stepsT:"How I work",
  steps:[
   ["Starting from a question","Sometimes a thought, sometimes a lived experience, and sometimes a visual form is where the work begins."],
   ["Choosing the medium","I choose charcoal, oil pastel or acrylic for how well it carries the idea and the emotional quality of the work."],
   ["Testing in drawing","Drawings and visual studies are a space to test line, form, texture and material before a final shape is reached."],
   ["Developing slowly","My visual language is still forming — an open search for a more honest way to express what stays hidden in experience."]],
  heroLead:"Since 2017, I have been working in painting along a path of experience, inquiry and the development of personal expression. My practice spans watercolor, drawing and visual studies, and has expanded into personal and conceptual explorations centred on the human being, inner experience, and what cannot be contained in words.",
  cta:"View the works", heroTag:"Watercolor on paper",
  collections:"Collections", view:"View collection", soonCard:"Coming soon",
  bioT:"Artist Biography",
  bio:[
   "Hoda Salahian began her professional practice as a painter in 2017. Her path took shape around a dedicated focus on watercolor, and over the years — through study, practice and continuous experimentation — she has gained a deep understanding of the medium’s technical and visual possibilities. Alongside her practice, she has also taught watercolor independently.",
   "Over time, her attention widened toward broader dimensions of painting and the possibility of expressing personal, inner experience through the image. These explorations led her to work with charcoal, oil pastel and acrylic, and to study visual elements such as line, form, texture and material.",
   "In her more recent works and studies, the human being and inner experience hold a central place. Suffering, hidden emotions, silence, inner conflict and experiences that are not easily put into words are among the concerns that shape her personal work.",
   "She is developing her own visual language and personal approach, and parts of this search remain in a stage of research, experimentation and formation. Watercolor, meanwhile, remains an important part of her background and practice — a medium that, after long experience, holds a special place in her artistic path.",
   "Her aim is to continue these explorations, deepen her personal expression, and grow her practice in dialogue with contemporary art and the international art scene."],
  media:["Watercolor","Charcoal","Oil pastel","Acrylic"],
  stT:"Artist Statement",
  stQuote:"For me, painting gradually became a way of expressing things that cannot always be said directly.",
  st:[
   "As a quiet, reserved person, I have always lived with a world of thoughts, feelings and inner experiences — things that sometimes remain in silence and do not easily fit into words. Painting has given me a way to approach these hidden layers and express them through image, form and material.",
   "Rather than being limited to merely representing what lies before the eye, my attention turns to experiences that take shape within us: sufferings, contradictions, memories, emotions and struggles that may go unseen, yet affect our lives and perception.",
   "In the creative process, concept, feeling and experience come together and become a starting point for the image. Sometimes a question or a thought, sometimes a lived experience, and sometimes a form or visual sign sets the process in motion.",
   "At present I work and experiment with charcoal, oil pastel and occasionally acrylic. I choose each medium for its capacity to accompany the idea and the emotional quality of the work. Watercolor, which has shaped an important part of my experience and professional practice, continues to hold its place in my path.",
   "My visual language and personal approach are still forming and developing. I see this path as an open process — a search for more precise and more honest forms of expressing what remains hidden in human experience."],
  wc:{t:"Watercolor Collection",k:"A. Watercolor",p:[
   "Watercolor forms an important part of my experience and professional practice in painting. Years of continuous work with this medium have allowed me to understand its technical and visual capacities — from the transparency and delicacy of pigments to colour intensity, layering and the many qualities it can bring to the surface of an image.",
   "For me, watercolor is a delicate yet demanding medium; working with it requires a precise understanding of material, water and colour, and control over the relationship between them. It has been a valuable part of my learning and professional journey, and it continues alongside my other artistic explorations.",
   "This collection brings together works created through my experience and professional practice in watercolor."]},
  dr:{t:"Drawings & Visual Studies",k:"Drawings & Studies",p:[
   "Drawing is, for me, a space for testing, discovering and developing ideas — a place where thought, feeling and experience can be explored through line, form, texture and material before arriving at a final shape.",
   "This section brings together drawings, preliminary studies, sketches and visual experiments. Some were made as independent works; others are part of a process of searching and developing ideas that may later grow into other works.",
   "In these studies I use charcoal and oil pastel, and sometimes acrylic alongside them. What connects these works is not simply the material or technique, but a process of discovering and examining different possibilities of visual expression.",
   "This collection reflects a path of experience, testing and the gradual formation of my visual language."]},
  ps:{t:"Personal Collection",k:"Personal Collection",p:[
   "This collection grows out of my personal reflections and experiences about the human being and the inner layers of life. Its starting point is attention to suffering, hidden emotions, silences and experiences that are often invisible on the surface, yet present in the depths of our being.",
   "For me, suffering is not limited to a single event or situation. It can live in a lingering memory, a suppressed feeling, an inner conflict, or an experience that could never be fully expressed. These hidden layers are the subject of my search and reflection in this collection.",
   "Although these works come from personal experiences and reflections, I do not intend to confine them to my own story. I am interested in approaching qualities that can connect personal experience with shared human experience — moments in which viewers may recognise part of their own experience or feelings.",
   "In this collection, the image is a way of approaching questions, not of offering definitive answers. Each work is part of an unfolding process — an attempt to find a form and expression suited to experiences that are not always easy to describe.",
   "The collection is still developing, and its visual language continues to take shape through experience, study and the creation of new works."]},
  studio:"In the studio", medium:"Watercolor on paper",
  soonT:"Coming soon", soonP:"Works from this section will be published soon.", wip:"This collection is a work in progress.",
  cT:"Contact", cP:"For enquiries about the works, artistic collaborations, exhibitions and joint projects, please get in touch by email.",
  email:"Email", ig:"Instagram", loc:"Based in", locV:"Iran",
  rights:"All rights to the artworks reserved.", close:"Close", prev:"Previous", next:"Next",
  alts:{"img-8":"Girl with a silver headdress","img-5":"Lemons","img-3":"Laughing portrait","img-1":"Persimmons on a floral plate","img-6":"Woman with a green scarf","img-2":"Portrait of Salvador Dalí","img-7":"Apples","img-4":"Woman with a colourful shawl","img-9":"Girl with a flower crown"}
}};
const WATER=["img-8","img-5","img-3","img-1","img-6","img-2","img-7","img-4","img-9"];
const STUDIO=["hodasalahian-3","hodasalahian-9","hodasalahian-1"];
const EMAIL="salahian.hoda@yahoo.com", IG="https://www.instagram.com/hoda.salahian.art";

/* ---------- helpers ---------- */
function useReveal(dep){
  useEffect(()=>{
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.08,rootMargin:"0px 0px -30px 0px"});
    document.querySelectorAll(".rv:not(.in)").forEach(el=>io.observe(el));
    return()=>io.disconnect();
  },[dep]);
}
const Star=()=>html`<span class="star">✦</span>`;

function More({list,show=2,t,cls=""}){
  const [open,setOpen]=useState(false), rest=list.slice(show);
  return html`<div class="txt">
    ${list.slice(0,show).map((p,i)=>html`<p key=${i} class=${cls}>${p}</p>`)}
    ${rest.length>0&&html`<div hidden=${!open}>${rest.map((p,i)=>html`<p key=${i} class=${cls}>${p}</p>`)}</div>
    <button class=${"more"+(open?" open":"")} aria-expanded=${open} onClick=${()=>setOpen(!open)}>${open?t.less:t.more}<span aria-hidden="true">⌄</span></button>`}
  </div>`;
}

/* ---------- pieces ---------- */
function Header({t,lang,setLang}){
  return html`<header class="top"><div class="wrap bar">
    <a href=${HOME+"#top"} class="logo">${t.name}</a>
    <nav class="menu"><a href=${HOME+"#artist"}>${t.nav.bio}</a><a href=${HOME+"#about"}>${t.nav.st}</a><a href=${HOME+"#works"}>${t.nav.works}</a><a href=${HOME+"#contact"}>${t.nav.contact}</a></nav>
    <button class="lang" onClick=${()=>setLang(lang==="fa"?"en":"fa")} aria-label="Switch language">${t.lang}</button>
  </div></header>`;
}

function Hero({t,fa}){
  return html`<section class="hero" id="top"><div class="wrap hero-grid">
    <div class="hero-side rv">
      <div class="kicker">${fa?"از سال ۱۳۹۶":"Since 2017"}</div>
      <h1>${t.name}</h1>
      <p>${t.heroLead}</p>
      <div class="sm"><img src=${IMG+"img-6"+V} alt=${t.alts["img-6"]}/></div>
    </div>
    <div class="hero-main rv d1">
      <img src=${IMG+"hodasalahian-hero"+V} alt=${t.name}/>
      <div class="hero-card">
        <div class="k">${t.roleEn}</div>
        <h2>${t.role}</h2>
        <p>${t.media.join(" · ")}</p>
        <a class="btn" href="#works">${t.cta} ${fa?"←":"→"}</a>
      </div>
    </div>
  </div></section>`;
}

function About({t}){
  return html`<section class="band" id="about"><div class="wrap">
    <div class="ttl rv"><${Star}/><span>${t.stT}</span><${Star}/></div>
    <div class="split">
      <div class="pic rv"><img src=${IMG+"hodasalahian-studio"+V} alt=${t.name} loading="lazy"/></div>
      <div class="rv d1">
        <div class="big">${t.stQuote}</div>
        <${More} list=${t.st} t=${t} cls="big-p"/>
      </div>
    </div>
  </div></section>`;
}

function Artist({t}){
  return html`<section class="artist bg-photo" id="artist"><div class="wrap artist-grid">
    <div class="arch rv"><img src=${IMG+"hodasalahian-hero"+V} alt=${t.name} loading="lazy"/></div>
    <div class="rv d1">
      <div class="label">${t.bioT}</div>
      <h3>${t.name}</h3>
      <div class="label">${t.roleEn}</div>
      <${More} list=${t.bio} t=${t}/>
      <div class="tags">${t.media.map(m=>html`<span key=${m}>${m}</span>`)}</div>
    </div>
  </div></section>`;
}

function Works({t,fa,openLb}){
  const list=WATER.slice(0,6);
  return html`<section class="works" id="works"><div class="wrap">
    <div class="works-head rv"><h2>${t.collections}</h2></div>
    <div class="cols rv">${TABS.map(k=>html`<a key=${k} href=${"works.html#"+k}><b>${tabOf(t,k).t}</b><span aria-hidden="true">${fa?"←":"→"}</span></a>`)}</div>
    <div class="gal even">${list.map((id,i)=>html`<button key=${id} class=${"rv d"+(i%3)} onClick=${()=>openLb(list,i)} aria-label=${t.alts[id]}><img src=${IMG+id+V} alt=${t.alts[id]} loading="lazy"/></button>`)}</div>
    <div class="all rv"><a class="btn big-btn" href="works.html">${t.allWorks} <span aria-hidden="true">${fa?"←":"→"}</span></a></div>
  </div></section>`;
}

/* ---------- works page ---------- */
const TABS=["personal","watercolor","drawings"];
const ITEMS={personal:[],watercolor:WATER,drawings:[]};
const tabOf=(t,k)=>k==="personal"?t.ps:k==="drawings"?t.dr:t.wc;
const hashTab=()=>TABS.includes(location.hash.slice(1))?location.hash.slice(1):"watercolor";

function WorksPage({t,fa,openLb}){
  const [tab,setTab]=useState(hashTab);
  const refs=useRef({});
  useEffect(()=>{const f=()=>setTab(hashTab());addEventListener("hashchange",f);return()=>removeEventListener("hashchange",f)},[]);
  const pick=k=>{setTab(k);history.replaceState(null,"","#"+k)};
  const key=e=>{
    const n=TABS.length,i=TABS.indexOf(tab),d=fa?-1:1;
    const j=e.key==="ArrowRight"?i+d:e.key==="ArrowLeft"?i-d:e.key==="Home"?0:e.key==="End"?n-1:null;
    if(j===null)return; e.preventDefault(); const k=TABS[(j+n)%n]; pick(k); refs.current[k].focus();
  };
  const c=tabOf(t,tab), items=ITEMS[tab];
  return html`<main class="wp">
    <section class="wp-top"><div class="wrap">
      <h1>${t.worksT}</h1><p>${t.worksLead}</p>
      <div class="tabs" role="tablist" aria-label=${t.worksT} onKeyDown=${key}>
        ${TABS.map(k=>html`<button key=${k} ref=${el=>{refs.current[k]=el}} role="tab" id=${"tab-"+k} aria-controls="panel" aria-selected=${k===tab} tabIndex=${k===tab?0:-1} onClick=${()=>pick(k)}>${tabOf(t,k).t}</button>`)}
      </div>
    </div></section>
    <div role="tabpanel" id="panel" aria-labelledby=${"tab-"+tab} key=${tab} class="panel">
      <section class="wp-text"><div class="wrap">
        <div class="wp-title"><span class="label">${c.k}</span><h2>${c.t}</h2>${tab==="personal"&&html`<div class="weight" lang="en" dir="ltr">The Weight Within</div>`}</div>
        <${More} list=${c.p} show=${2} t=${t}/>
      </div></section>
      <section class="wp-gal"><div class="wrap">
        ${items.length?html`<div class="mas">${items.map((id,i)=>html`<button key=${id} style=${{animationDelay:i*60+"ms"}} onClick=${()=>openLb(items,i)} aria-label=${t.alts[id]}><img src=${IMG+id+V} alt=${t.alts[id]}/></button>`)}</div>`
        :html`<div class="soon"><b>${tab==="personal"?t.wip:t.soonT}</b><p>${t.soonP}</p></div>`}
      </div></section>
    </div>
  </main>`;
}

function Quote({t}){
  return html`<section class="quote"><div class="wrap rv"><p>${t.stQuote}</p></div></section>`;
}

function Contact({t}){
  return html`<section class="contact bg-photo" id="contact"><div class="wrap contact-grid">
    <div class="rv">
      <div class="label">${t.nav.contact}</div>
      <h2>${t.cT}</h2>
      <p>${t.cP}</p>
      <a class="mail" href=${"mailto:"+EMAIL}>${EMAIL}</a>
      <ul>
        <li><span>${t.email}</span><a href=${"mailto:"+EMAIL}>${EMAIL}</a></li>
        <li><span>${t.ig}</span><a href=${IG} target="_blank" rel="noopener">@hoda.salahian.art</a></li>
        <li><span>${t.loc}</span><span>${t.locV}</span></li>
      </ul>
    </div>
    <div class="pic rv d1"><img src=${IMG+"hodasalahian-contact"+V} alt=${t.name} loading="lazy"/></div>
  </div></section>`;
}

function Footer({t}){
  return html`<footer><div class="wrap">
    <span class="logo" style=${{fontSize:"16px"}}>${t.name}</span>
    <div class="fl"><a href=${HOME+"#artist"}>${t.nav.bio}</a><a href=${HOME+"#about"}>${t.nav.st}</a><a href=${HOME+"#works"}>${t.nav.works}</a><a href=${HOME+"#contact"}>${t.nav.contact}</a><a href=${"mailto:"+EMAIL}>${t.email}</a><a href=${IG} target="_blank" rel="noopener">${t.ig}</a></div>
    <span>© ${new Date().getFullYear()} · ${t.rights}</span>
  </div></footer>`;
}

function Lightbox({t,list,i,setI,close}){
  useEffect(()=>{
    const f=e=>{if(e.key==="Escape")close();if(e.key==="ArrowRight")setI(i+1);if(e.key==="ArrowLeft")setI(i-1)};
    addEventListener("keydown",f);document.body.style.overflow="hidden";
    return()=>{removeEventListener("keydown",f);document.body.style.overflow=""};
  },[i]);
  const n=list.length, k=(i%n+n)%n, id=list[k];
  return html`<div class="lb" role="dialog" aria-modal="true" onClick=${e=>e.target===e.currentTarget&&close()}>
    <button class="x" onClick=${close} aria-label=${t.close}>✕</button>
    <button class="p" onClick=${()=>setI(i-1)} aria-label=${t.prev}>${document.dir==="rtl"?"›":"‹"}</button>
    <img key=${id} src=${IMG+id+V} alt=${t.alts[id]}/>
    <button class="n" onClick=${()=>setI(i+1)} aria-label=${t.next}>${document.dir==="rtl"?"‹":"›"}</button>
    <div class="c">${k+1} / ${n}</div>
  </div>`;
}

function App(){
  const [lang,setLangS]=useState(()=>{try{return localStorage.getItem("hs-lang")||"fa"}catch(e){return "fa"}});
  const [lb,setLb]=useState(null);
  const t=T[lang], fa=lang==="fa";
  const setLang=l=>{setLangS(l);try{localStorage.setItem("hs-lang",l)}catch(e){}};
  useEffect(()=>{
    document.documentElement.lang=lang;document.documentElement.dir=fa?"rtl":"ltr";
    document.body.className=lang;
    document.title=(document.body.dataset.page==="works"?t.worksT+" | ":"")+(fa?"هدی صلاحیان | نقاش و هنرمند تجسمی":"Hoda Salahian | Painter & Visual Artist");
  },[lang]);
  useReveal(lang);
  const isWorks=document.body.dataset.page==="works";
  const openLb=(list,i)=>setLb({list,i});
  return html`<${React.Fragment}>
    <${Header} t=${t} lang=${lang} setLang=${setLang}/>
    ${isWorks?html`<${WorksPage} t=${t} fa=${fa} openLb=${openLb}/>`:html`<main>
      <${Hero} t=${t} fa=${fa}/>
      <${Artist} t=${t}/>
      <${About} t=${t}/>
      <${Works} t=${t} fa=${fa} openLb=${openLb}/>
      <${Contact} t=${t}/>
    </main>`}
    <${Footer} t=${t}/>
    ${lb&&html`<${Lightbox} t=${t} list=${lb.list} i=${lb.i} setI=${i=>setLb({...lb,i})} close=${()=>setLb(null)}/>`}
  <//>`;
}
ReactDOM.createRoot(document.getElementById("root")).render(html`<${App}/>`);

/* sections render after load, so restore the #section in the address */
if(document.body.dataset.page!=="works"&&location.hash)setTimeout(()=>{const e=document.getElementById(location.hash.slice(1));if(e)e.scrollIntoView()},120);
