export const FREELANCERS = [
  {id:'f1',name:'Asha Rao',role:'Brand & logo designer',cat:'Design',rate:45,rating:4.9,skills:['Logos','Figma','Print']},
  {id:'f2',name:'Daniel Pereira',role:'React front-end developer',cat:'Development',rate:60,rating:4.8,skills:['React','TypeScript','Vite']},
  {id:'f3',name:'Meera Nair',role:'Technical copywriter',cat:'Writing',rate:35,rating:4.7,skills:['Docs','Blogs','SEO']},
  {id:'f4',name:'Karthik Shetty',role:'Node.js back-end developer',cat:'Development',rate:65,rating:4.9,skills:['Node','APIs','PostgreSQL']},
  {id:'f5',name:'Sana Khan',role:'UI/UX designer',cat:'Design',rate:55,rating:4.8,skills:['Wireframes','Prototyping','Research']},
  {id:'f6',name:'Rohan Pai',role:'Video editor',cat:'Video',rate:40,rating:4.6,skills:['Premiere','Reels','Color']},
  {id:'f7',name:'Lena Fernandes',role:'Social media marketer',cat:'Marketing',rate:38,rating:4.5,skills:['Instagram','Campaigns','Analytics']},
  {id:'f8',name:'Vikram Bhat',role:'Email & content strategist',cat:'Marketing',rate:50,rating:4.7,skills:['Email','Funnels','Copy']},
  {id:'f9',name:'Isha Menon',role:'Editor & proofreader',cat:'Writing',rate:28,rating:4.8,skills:['Editing','Proofing','Style guides']}
];
export const findFreelancer = id => FREELANCERS.find(f => f.id === id);
