const koreaItCourses = [
  {id:231, name:'Java 2', start:'2018.10.20', end:'2018.11.11', hours:32},
  {id:232, name:'C++', start:'2018.11.17', end:'2018.12.09', hours:32},
  {id:233, name:'JSP 1', start:'2019.01.19', end:'2019.02.17', hours:32},
  {id:234, name:'JSP 2', start:'2019.02.23', end:'2019.03.17', hours:32},
  {id:235, name:'C Programming 1', start:'2019.03.23', end:'2019.04.14', hours:32},
  {id:236, name:'Linux 1', start:'2019.04.27', end:'2019.05.26', hours:48},
  {id:237, name:'Linux 1', start:'2019.08.31', end:'2019.09.29', hours:48},
  {id:238, name:'Linux 2', start:'2019.10.05', end:'2019.10.27', hours:48}
];

const portfolio = {
  roles: ['Sohee Lee · Cybersecurity Major', 'Sohee Lee · Student Researcher'],
  tagline: 'I study cybersecurity at Seoul Women\u0027s University and conduct research in the Division of Intelligent Information Security.',
  startYear: 2013,
  profile: {
    name:'Sohee Lee', birth:'2005', education:'Current: Seoul Women\u0027s University, Division of Information Security, entered 2024 (GPA 3.03/4.5)\nGraduated from Sinmok High School (February 2024)\nGraduated from Mokdong Middle School (February 2021)\nGraduated from Seoul Mokdong Elementary School (February 2018)',
    major:'Division of Information Security', specialization:'Major of Cyber Security',
    position:'Information Security Research · AI Security · Software Development · Project Team Lead'
  },
  skills: [
    {group:'Web Development · Browser Security', tools:['HTML', 'CSS', 'JavaScript', 'Web Crypto API', 'AES-GCM', 'SHA-256', 'Base64', 'localStorage', 'sessionStorage', 'iframe sandboxing', 'XSS defense']},
    {group:'Teoju v2 · Extension Development and Testing', tools:['Chrome extension (Manifest V3)', 'Service workers', 'Content scripts', 'Offscreen documents', 'Gemini Nano', 'Chrome Prompt API', 'Node.js', 'Chrome DevTools Protocol']},
    {group:'Local AI Model Experiments', tools:['Python', 'PyTorch', 'Hugging Face Transformers', 'Qwen3Guard-Gen-0.6B', 'Kanana-2-1.3B-instruct']},
    {group:'Application Software · Mobile', tools:['pygame-ce', 'PyInstaller', 'Windows', 'MIT App Inventor', 'WebViewer', 'Speech recognition', 'Text-to-speech (TTS)']},
    {group:'Hardware · Communications', tools:['Arduino', 'Bluetooth', 'GPS', 'Beacons', '3D printing', 'Arduino creative drone']},
    {group:'Education · Major Coursework', tools:['C', 'C++', 'Java', 'JSP', 'Linux', 'Scratch', 'Entry', 'Data structures', 'Algorithms', 'Introduction to modern cryptography', 'Network security', 'Windows security', 'Introduction to reverse engineering and malware analysis', 'Privacy protection']}
  ],
  certificates: [
    {id:221, date:'2016.12.29', title:'Information Technology Qualification (ITQ), Hangul PowerPoint', issuer:'Korea Productivity Center'},
    {id:222, date:'2011.06.27', title:'Hanja Proficiency Test, Pre-Level 5', issuer:'Daehan Geomjeonghoe (대한검정회)'},
    {id:223, date:'2010.09.27', title:'Hanja Proficiency Test, Level 6', issuer:'Daehan Geomjeonghoe (대한검정회)'}
  ],
  awards: [
    {id:109,date:'2026.02.01',event:'2025 Winter Programming GURU1 Hackathon',prize:'Individual Award (Python)',issuer:'Dean, College of Future Industry Convergence, Seoul Women\u0027s University',note:'An individual award for solving Python programming problems.'},
    {id:101,date:'2026.08.20',event:'Bahrom Capstone Design Project',prize:'Outstanding Project Award',issuer:'Director of Bahrom Character Education, Seoul Women\u0027s University',note:'Awarded to a six-person team for a Windows application project on personalized obesity and psychological well-being support for children and adolescents.'},
    {id:102,featured:false,date:'2024.02.07',event:'Sinmok High School',prize:'Graduation Excellence Award',issuer:'Principal, Sinmok High School',note:'Awarded for perfect attendance over three years.'},
    {id:103,featured:false,date:'2021.07.08',event:'Sinmok High School',prize:'Model Student Commendation (Community Service)',issuer:'Principal, Sinmok High School',note:'Recognized for a strong sense of community and dedicated service.'},
    {id:104,projectId:14,date:'2018.11.17',event:'Samsung Junior Software Heroes',prize:'Heroes Award',issuer:'Samsung Electronics Corporate Citizenship Office',note:'Participated as a member of Team Jeongijo (정이조). The program ran from July 28 to November 17, 2018.'},
    {id:105,projectId:13,date:'2018.11.10',event:'14th Gifted Education Creative Outcomes Competition (제14회 영재교육 창의적 산출물대회)',prize:'Bronze Prize, Convergence Information',issuer:'Seoul Gangseo Yangcheon District Office of Education · Gangseo Yangcheon Gifted Education Center'},
    {id:106,date:'2018.01.14',event:'Fourth Industrial Revolution Junior Coding and Creative Convergence Winter Camp (4차 산업 인재육성 주니어 코딩 창의융합 겨울캠프)',prize:'Leadership Award',issuer:'President, Gangwon State University',note:'Recognized for leadership and collaboration in improving the team\u0027s project.'},
    {id:107,projectId:12,date:'2017.11.29',event:'3rd Samsung Junior SW Cup',prize:'Honorable Mention, Elementary Division',issuer:'Samsung Electronics',note:'Awarded as Team A.E.S.F.A.'},
    {id:108,projectId:11,date:'2017.11.24',event:'34th Korea Olympiad in Informatics (KOI)',prize:'Silver Prize, Elementary Division, Project Category',issuer:'President, National Information Society Agency',note:'Shared award with one teammate.'}
  ],
  experience: [
    {id:216, projectId:16, year:'2026', period:'Spring 2026 ~ Present', dateLabel:'Spring semester',
      title:'Teoju v2 · PBL345 Team Lead and Developer (Ongoing)', timelineFeatured:true,
      content:'I lead Team PBL345 and develop Teoju v2 in a longitudinal project-based learning program at Seoul Women\u0027s University.'},
    {id:231, year:'2019', date:'2019.10.27', period:'2018.10.20 ~ 2019.10.27',
      title:'Korea IT Academy Courses (C, Java, C++, JSP, Linux)', category:'Education and Training',
      content:'Completed eight weekend courses at Korea IT Academy\u0027s Sinchon campus.',
      detail:[['Training provider','Korea IT Academy, Sinchon campus'],
              ...koreaItCourses.map(course=>[course.name+' weekend course',course.start+' ~ '+course.end+' · '+course.hours+' hours',
                'assets/korea-it/'+course.id+'.png'])]},
    {id:201, year:'2026', date:'2026.09', period:'2026.09 ~ Present', title:'Undergraduate Researcher, Division of Intelligent Information Security, Seoul Women\u0027s University', advisor:'Eunjung Choi', content:'Since September 2026, I have researched AI guardrails as an undergraduate researcher under Professor Eunjung Choi.', featured:true},
    {id:225, projectId:17, year:'2022', date:'2022.03', period:'Academic years 2022 ~ 2023 (Grades 11–12)', title:'PROÁCHE Science Club, Sinmok High School (Club President in 2022)', content:'I was active in the PROÁCHE science club during Grades 11–12 and led technical exploration and team projects as club president in 2022.', featured:false,
      detail:[['Period','Academic years 2022 ~ 2023 (Grades 11–12)'],['Role','Club president in 2022'],['Activities','Led technical exploration and team projects in 2022. With club members, I developed a Python Bitcoin trading program and demonstrated it at school.']]},
    {id:206, year:'2021', date:'2021.03.17', period:'Spring semester 2021', title:'Class President, Grade 10, Sinmok High School', content:'Appointed class president of Grade 10, Class 10, for the spring semester on March 17, 2021.', featured:false},
    {id:202, year:'2019', date:'2019.06.15', period:'2019.06 ~ 2019.09', title:'Completed Samsung Junior Software Heroes', content:'Participated as a team member from June 15 to September 21, 2019, and completed the Samsung Junior Software Heroes program.', featured:true},
    {id:203, year:'2018', date:'2018.07.28', period:'2018.07 ~ 2018.11', title:'Samsung Junior Software Heroes', timelineFeatured:false, content:'Participated as a member of Team Jeongijo and received the Heroes Award.', featured:true},
    {id:207, year:'2018', date:'2018.11.10', period:'Academic year 2018', title:'Convergence Information Program, Gangseo Yangcheon Gifted Education Center', content:'Completed a one-year program in convergence information at Yeomgyeong Middle School.', featured:true,
      detail:[['Education provider','Gangseo Yangcheon Gifted Education Center'],['Program','2018 Convergence Information program at Yeomgyeong Middle School · one year'],['School at completion','Grade 7, Mokdong Middle School'],['Completion date','November 10, 2018']]},
    {id:208, year:'2018', date:'2018.03.21', period:'Spring semester 2018', title:'Class President, Grade 7, Mokdong Middle School', content:'Appointed class president of Grade 7, Class 13, for the spring semester on March 21, 2018.', featured:false},
    {id:204, year:'2018', date:'2018.01', period:'2018.01', title:'Mentor, Fourth Industrial Revolution Junior Coding and Creative Convergence Winter Camp', content:'Taught Scratch and 3D printing to beginners and ran a drone experiment with teammates.', featured:false,
      detail:[['Mentoring','Introduced coding concepts through Scratch and taught a 3D printing class to first-time learners.'],
              ['Team project','Inspired by the helicarrier in a film, we tested whether a drone could carry objects. We enlarged its platform with A4 paper and adjusted its center of gravity. With a phone or wallet on board, it struggled to rise more than 10 cm, and the paper could not support the load. We lightened the frame and replaced the platform with cardboard to study how load placement affected balance.'],
              ['Completion and award','Completed the Fourth Industrial Revolution Junior Coding and Creative Convergence Winter Camp at Gangwon State University and received the Leadership Award.']],
      articleHtml:'<figure><img src="assets/camp-2018/before.png" alt="Drone concept before modifications"></figure><figure><img src="assets/camp-2018/after.png" alt="Drone concept with a wider platform"></figure><p><a href="detail.html?career=106">View the camp Leadership Award record</a></p>'},
    {id:205, year:'2017', date:'2017.08.04', period:'2017.08', title:'Samsung Junior Software Creation Competition Boot Camp', content:'After reaching the finals, I attended the boot camp from August 4 to 6.', featured:false},
    {id:211, year:'2016', period:'2016', title:'Online Coding Party Season 2', content:'Participated in Online Coding Party Season 2 in 2016.'},
    {id:212, year:'2016', period:'2016', title:'Started Learning C', content:'Started learning C programming in 2016.'},
    {id:213, year:'2016', period:'2016', title:'Learned App Inventor', content:'Learned App Inventor in 2016.'},
    {id:214, year:'2013', date:'2013.03', period:'March 2013', title:'Started Learning Scratch', content:'Started learning Scratch in March 2013.'},
    {id:215, year:'2013', date:'2013.03', period:'March 2013', title:'Started Learning Entry', content:'Started learning Entry in March 2013.'},
    {id:209, year:'2014', date:'2014.12.03', period:'Academic year 2014', title:'Elementary Math and Science Convergence Program, Seoul Seobu Gifted Education Center', content:'Completed the elementary math and science convergence program.', featured:true,
      detail:[['Education provider','Seoul Seobu Gifted Education Center'],['Program','2014 Elementary Math and Science Convergence, Area 3'],['School at completion','Grade 3, Seoul Sinbuk Elementary School'],['Completion date','December 3, 2014']]}
  ]
};

const baromAward = portfolio.awards.find(award=>award.id===101);
const projects = [
  {
    id:16, title:'Teoju v2: A Linguistics-Informed Guardrail for Korean Teens\u0027 Generative AI Conversations', year:'2026–2027 (planned)',
    featured:true, field:'Information Security', purpose:'Team Project',
    image_url:'assets/project-16/cover.png',
    coverAlt:'Teoju v2 system diagram. A conversation passes through normalization, source marking, personal-data and secret detection, attack detection, risk classification, and policy decisions before output.',
    description:'A browser protection tool that checks Korean conversations between teens and AI for signs of crisis and masks personal information before it is sent.',
    tags:['Main Project','Korean NLP','Chrome Extension','Privacy Protection'],
    detail:[
      ['My role','I lead and develop Teoju v2 with the three-person Team PBL345 in a longitudinal project-based learning program at Seoul Women\u0027s University. Professor Eunjung Choi supervises the project.'],
      ['Interpreting Korean conversations','The same Korean consonant abbreviation can express an apology or a call for help, depending on context. Drawing on Korean linguistics literature and advice from a Korean literature professor, the team analyzed 118 examples of altered spelling. We designed a model that restores written forms and considers meaning in context, the speaker\u0027s perspective, and the target of an utterance to distinguish requests for help from requests to cause harm.'],
      ['Chrome extension demo','When a student\u0027s draft contains personal information such as a phone number, the extension first shows a version with that information masked. The student can review and send it or revise the draft. The AI\u0027s reply appears only after checking; if any part is risky, the extension displays a masked copy. The design avoids storing the original conversation in decision logs.'],
      ['Development and testing','We built the Chrome extension in JavaScript and ran automated Node.js tests and manual browser tests. I experimented with local model candidates for interpreting Korean conversations using Python.'],
      ['Progress and next steps','As of December 2026, the demo checks input, masks personal information, and checks replies in both free and paid ChatGPT interfaces. We are developing the production Chrome extension. Integration with coding agents and a chatbot server module are in the design stage. In the next evaluation, we plan to use independently labeled data to measure both missed risky conversations and harmless conversations blocked by mistake.']
    ],
    articleHtml:'<p><a href="https://github.com/shsecond0121/teoju-v2" target="_blank" rel="noopener">Teoju v2 GitHub repository</a></p>'
  },
{
  id:5, title:'YumYum Health Explorer: Personalized Health and Well-Being for Children and Teens',
  description:'YumYum Health Explorer is a 2D running game in which players learn to choose healthy foods alongside a student character.',
  articleHtml:'<p><a href="https://github.com/shsecond0121/YumYumHealthExplorer" target="_blank" rel="noopener">View the YumYumHealthExplorer GitHub repository</a></p>',
  year:baromAward.date.slice(0,4), field:'Application Software', purpose:'Team Project',
  featured:true, award:baromAward.prize, tags:['Windows','Six-person team'],
  image_url:'assets/project-5/cover.png',
  coverAlt:'Game screen from the school stage of YumYum Health Explorer, showing a first-attendance reward sticker above the student character',
  detail:[['Project topic','A Windows application for personalized obesity management and psychological well-being support for children and adolescents'],
          ['About YumYum Health Explorer','A student runs from school through streets and a playground on the way home. Players jump and slide past junk food, collect healthy foods, and drink water to relieve thirst. Foods tried among the 25 items across four stages appear in color in an in-game encyclopedia.'],
          ['My role','I planned, designed, and developed YumYum Health Explorer with Team 4, Olbarom (올바롬), in Seoul Women\u0027s University\u0027s Bahrom Capstone Design Project. I built educational content around dietary factors such as sugar, fat, and sodium, then implemented the game in Python and pygame-ce.'],
          ['Community education','I delivered blended online and in-person education at the Gajaeul Community Child Center. The game supports Korean, English, and Vietnamese so children from multicultural backgrounds can participate.'],
          ['Award',baromAward.date+' · '+baromAward.issuer+' · '+baromAward.prize]]
}, ...sharedProjects,
  {
    id:19, title:'Security Lab', year:'2025', field:'Information Security', purpose:'Team Project', mark:'Security Lab', art:'grid',
    articleHtml:'<p><a href="https://github.com/shsecond0121/security-lab" target="_blank" rel="noopener">View the Security Lab GitHub repository</a></p>',
    description:'A browser-based learning platform where web security beginners practice encryption and password security.', tags:['Web Security','Web Crypto API','Education'],
    detail:[['When it was made','Fall semester 2025 (second year of university)'],['Course and team','Created by Team Boanboan (보안보안) as the final project for Introduction to Web Page Authoring at Seoul Women\u0027s University.'],
            ['Exercises and learning records','Users can check password strength and compare how much a SHA-256 hash changes when the input changes. The platform uses the Web Crypto API for AES encryption and decryption practice and stores quiz results, badges, and learning progress in the browser. In the XSS exercise, input is rendered inside a sandboxed iframe so users can compare behavior with and without HTML encoding.']]
  },
  {
    id:18, title:'THE Keyper', year:'2021', field:'Mobile App', purpose:'Team Project', mark:'THE Keyper', art:'index',
    description:'A successor to Jjosu, an app for reading and sending text messages by voice.', tags:['Speech Recognition','Mobile Accessibility'],
    detail:[['When it was made','Spring semester 2021 (Grade 10)'],['Project and role','Developed Jjosu further in Sinmok High School\u0027s engineering club. For drivers and visually impaired users who have difficulty viewing or operating a screen, we improved voice-based message reading and sending and tailored the screen flow to each user group.']],
    articleHtml:'<p><a href="detail.html?project=11">View the earlier Jjosu project</a></p>'
  },
  {
    id:17, title:'Python Bitcoin Trading Program', year:'2022', field:'Application Software', purpose:'Team Project', mark:'Python', art:'form',
    description:'A science-club project demonstrated at school that links price data to trading conditions.', tags:['Python','API','Automation'],
    detail:[['When it was made','Fall semester 2022 (Grade 11)'],['Development and demonstration','With teammates in Sinmok High School\u0027s PROÁCHE science club, I developed the program using open-source resources. We gathered price data through an API and demonstrated at school how trading logic responds to configured conditions.']]
  },
  {
    id:14, title:'MGNS (Emergency Bluetooth Communication App)', year:'2018', field:'Mobile App', purpose:'Team Project',
    image_url:'assets/project-14/01.webp',
    description:'A Bluetooth app for checking on nearby people when phone and internet service are unavailable.',
    tags:['Bluetooth','Emergency Communication','Voice Guidance'], award:'Heroes Award',
    detail:[['Co-creators','Sohee Lee · Juho Lee | Team Jeongijo, 2018 Samsung Junior Software Heroes'],
            ['About the project','After the 2017 Pohang earthquake, we considered how to contact family and friends if communication networks failed during a disaster. Team Jeongijo built the app interface and messaging features around a direct Bluetooth connection between two phones.']],
    articleHtml:`
      <h2>Where the idea began</h2>
      <img src="assets/project-14/02.webp" loading="lazy" alt="Planning material showing damage from the Pohang earthquake">
      <p>After seeing people use messaging apps to check on one another during disasters, we asked what would happen if the internet also went down. We focused on enabling two nearby people to communicate without a cellular base station.</p>
      <img src="assets/project-14/03.webp" loading="lazy" alt="How a safety message would travel after an earthquake">
      <img src="assets/project-14/04.webp" loading="lazy" alt="Diagram of a nearby Bluetooth connection">
      <h2>Launching the app and voice guidance</h2>
      <p>On launch, the app shows the Team Jeongijo logo and loading progress. The next screen explains how to use the app with text and speech (TTS); a button at the bottom opens the chat screen.</p>
      <img src="assets/project-14/05.webp" loading="lazy" alt="MGNS loading screen">
      <img src="assets/project-14/06.webp" loading="lazy" alt="MGNS instructions and voice guidance screen">
      <h2>Connecting devices and chatting</h2>
      <p>One person selects “Server” and waits for a connection. The other selects “Client” and chooses the device from a Bluetooth list. The chat screen shows connection status and the messages exchanged while connected.</p>
      <img src="assets/project-14/07.webp" loading="lazy" alt="Client chat screen for selecting a Bluetooth device">
      <img src="assets/project-14/08.webp" loading="lazy" alt="Server chat screen waiting for the other device">
      <h2>Sending links</h2>
      <p>When a user sends a URL with the “Link” button, the receiving device saves it separately from ordinary messages. The app can open the saved URL in its built-in web viewer, refresh the page, or read it aloud. The URL itself travels over Bluetooth, but loading an external web page requires internet access.</p>
      <img src="assets/project-14/09.webp" loading="lazy" alt="Built-in web viewer displaying the received link">
      <h2>Limitations found in testing</h2>
      <p>During testing, the other device sometimes failed to appear in the discovery list. Reaching family members beyond Bluetooth range would require another communication method, so we considered beacons or long-range communication devices as possible next steps.</p>`
  },
  {
    id:13, title:'Funiture', year:'2018', field:'Mobile App', purpose:'Team Project', mark:'Funiture', art:'form',
    description:'An app for previewing a room layout before moving furniture.', tags:['MIT App Inventor','Space Planning'], award:'Bronze Prize, Convergence Information',
    detail:[['Project and role','I developed this project with Team Yangcheon Jungding (양천 중딩) in the Convergence Information program at the Gangseo Yangcheon Gifted Education Center. We designed features and screens that let users arrange furniture and preview the result. We implemented the app in MIT App Inventor and presented it at the Creative Outcomes Competition.']]
  }
];
projects.sort((a,b)=>parseInt(b.year,10)-parseInt(a.year,10));
const careers = [
  {id:1,year:String(portfolio.startYear),date:portfolio.startYear+'.03',title:'Started Using Computers',content:'I started using computers in March 2013.',category:'Experience and Activities',featured:false},
  {id:218,year:'2024',date:'2024.02',title:'Graduated from Sinmok High School',content:'I graduated from Sinmok High School in February 2024.',category:'Education',featured:false,detail:[['School','Sinmok High School'],['Graduation','February 2024']]},
  {id:219,year:'2024',date:'2024.03',title:'Entered the Division of Information Security at Seoul Women\u0027s University',content:'I entered the Division of Information Security at Seoul Women\u0027s University in March 2024.',category:'Education',featured:false,detail:[['University','Seoul Women\u0027s University'],['Division','Division of Information Security'],['Enrollment','March 2024']]},
  {id:224,year:'2021',date:'2021.03',title:'Entered Sinmok High School',content:'I entered Sinmok High School in March 2021.',category:'Education',featured:false,detail:[['School','Sinmok High School'],['Enrollment','March 2021']]},
  {id:220,year:'2018',date:'2018.03',title:'Entered Mokdong Middle School',content:'I entered Mokdong Middle School in March 2018.',category:'Education',featured:false,detail:[['School','Mokdong Middle School'],['Enrollment','March 2018']]},
  {id:217,year:'2021',date:'2021.02',title:'Graduated from Mokdong Middle School',content:'I graduated from Mokdong Middle School in February 2021.',category:'Education',featured:false,detail:[['School','Mokdong Middle School'],['Graduation','February 2021']]},
  {id:210,year:'2018',date:'2018.02.13',title:'Graduated from Seoul Mokdong Elementary School',content:'I graduated from Seoul Mokdong Elementary School on February 13, 2018.',category:'Education',featured:false,detail:[['School','Seoul Mokdong Elementary School'],['Graduation date','February 13, 2018']]},
  ...portfolio.experience.map(item=>({...item,featured:item.timelineFeatured??item.featured,category:item.category??'Experience and Activities',detail:item.detail??[['Period',item.period],['Activity record',item.content]]})),
  ...portfolio.certificates.map(item=>({...item,year:item.date.slice(0,4),content:item.issuer,category:'Certificates',featured:false,detail:[['Date earned',item.date],['Issuing organization',item.issuer]]})),
  ...portfolio.awards.map(award=>({
    id:award.id, date:award.date, year:award.date.slice(0,4), title:award.event+' · '+award.prize,
    content:award.prize, category:'Awards', featured:award.featured??true,
    projectId:award.projectId,
    detail:[['Award date',award.date],['Award',award.prize],['Presenting organization',award.issuer],
            ...(award.note?[['Award details',award.note]]:[])]
  }))
].sort((a,b)=>b.year.localeCompare(a.year));

function detailRecord(kind,id) {
  const recordId = kind==='career' && koreaItCourses.some(course=>course.id===id) ? 231 : id;
  const record = (kind==='project'?projects:careers).find(item=>item.id===recordId);
  if(!record) return null;
  if(kind==='project') {
    const award=portfolio.awards.find(item=>item.projectId===id);
    return award ? {...record,related:{kind:'career',id:award.id,label:'Award record',title:award.event+' · '+award.prize}} : record;
  }
  const project=record.projectId && projects.find(item=>item.id===record.projectId);
  return {...record,description:record.category,tags:[],detail:record.detail??[['Activity record',record.content]],
          related:project ? {kind:'project',id:project.id,label:record.category==='Awards'?'Award-winning project':'Project details',title:project.title} : null};

}

function fillDetail(record,fields) {
  const get = key => document.getElementById(fields[key]);
  get('year').textContent=record.year;
  get('title').textContent=record.title;
  get('description').textContent=record.description;
  get('tags').replaceChildren(...[record.award,...record.tags].filter(Boolean).map(tag=>{
    const span=document.createElement('span');span.textContent=tag;return span;
  }));
  get('body').replaceChildren(...record.detail.flatMap(([title,text,imagePath])=>{
    const heading=document.createElement('h2');
    const paragraph=document.createElement('p');
    heading.textContent=title;paragraph.textContent=text;
    if(!imagePath) return [heading,paragraph];
    const image=document.createElement('img');
    image.src=imagePath;
    image.alt=title+' completion certificate ('+text+')';
    image.loading='lazy';
    return [heading,paragraph,image];
  }));
  if(record.related) {
    const related=record.related;
    const paragraph=document.createElement('p');
    const link=document.createElement('a');
    link.href=withLang('detail.html?'+related.kind+'='+related.id);
    link.textContent=related.title;
    paragraph.append(related.label+' · ',link);
    get('body').prepend(paragraph);
  }
  if(record.coverAlt) {
    const cover=document.createElement('img');
    cover.src=record.image_url;
    cover.alt=record.coverAlt;
    get('body').prepend(cover);
  }
  if(record.articleHtml) get('body').insertAdjacentHTML('beforeend',record.articleHtml);
}
