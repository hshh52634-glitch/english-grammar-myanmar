var QUIZ_QUESTIONS=[
{q:'She ___ to school every day.',opts:['go','goes','going','gone'],ans:1,exp:'Third person singular (She) နှင့် Present Simple ဆိုရင် verb မှာ -es ထည့်ရသည်။'},
{q:'I ___ a book at the moment.',opts:['read','reads','am reading','have read'],ans:2,exp:'ယခုအချိန်လုပ်နေဆဲကို Present Continuous (am/is/are + V-ing) သုံးသည်။'},
{q:'They ___ to Yangon last week.',opts:['go','went','gone','going'],ans:1,exp:'last week သည် အတိတ်ကာလဖြစ်၍ Past Simple (went) သုံးသည်။'},
{q:'He has lived here ___ 2020.',opts:['for','since','from','at'],ans:1,exp:'since သည် စတင်ချိန်နှင့် တွဲသုံးသည် (since 2020)။'},
{q:'This is ___ apple.',opts:['a','an','the','—'],ans:1,exp:'apple သည် သရသံဖြင့်စသောကြောင့် an သုံးသည်။'},
{q:'If it rains, I ___ at home.',opts:['stay','stayed','will stay','would stay'],ans:2,exp:'First Conditional — If + Present, will + V1။'},
{q:'The letter ___ by her yesterday.',opts:['writes','wrote','was written','is written'],ans:2,exp:'အတိတ် Passive Voice — was/were + V3။'},
{q:'She sings very ___.',opts:['good','well','better','best'],ans:1,exp:'ကြိယာ sings ကို ဖော်ပြရန် Adverb (well) သုံးရသည်။'},
{q:'Neither he nor his friends ___ coming.',opts:['is','are','was','am'],ans:1,exp:'nor ပြီးနောက် အနီးဆုံး Subject (friends) က Plural ဖြစ်သောကြောင့် are။'},
{q:'You ___ wear a helmet when riding.',opts:['can','must','may','might'],ans:1,exp:'မဖြစ်မနေ လုပ်ရမည့်အရာကို must သုံးသည်။'},
{q:'Could you tell me ___ the station is?',opts:['who','where','which','whose'],ans:1,exp:'နေရာမေးရာတွင် where သုံးသည်။'},
{q:'I have finished my homework ___.',opts:['already','yet','since','ago'],ans:0,exp:'Present Perfect ၏ အပြုစာကြောင်းတွင် already သုံးသည်။'},
{q:'He said he ___ tired.',opts:['is','was','were','be'],ans:1,exp:'Reported Speech တွင် am/is → was ပြောင်းသည်။'},
{q:'This is the man ___ helped me.',opts:['which','who','whose','whom'],ans:1,exp:'လူကို Subject အနေဖြင့် ဆက်စပ်ရန် who သုံးသည်။'},
{q:'She is ___ than her sister.',opts:['tall','taller','tallest','more tall'],ans:1,exp:'နှစ်ဦးနှိုင်းယှဉ်ရာတွင် taller than သုံးသည်။'},
{q:'We have lived here ___ five years.',opts:['since','for','at','in'],ans:1,exp:'ကာလအပိုင်းအခြား (five years) တွင် for သုံးသည်။'},
{q:'I ___ my homework before dinner yesterday.',opts:['finish','finished','have finished','had finished'],ans:3,exp:'အတိတ်တွင် နှစ်ခုဖြစ်ရာ စောသောအရာကို Past Perfect (had + V3) သုံးသည်။'},
{q:'___ he was tired, he continued working.',opts:['Because','Although','So','If'],ans:1,exp:'ဆန့်ကျင်ဘက်အဓိပ္ပာယ်အတွက် Although သုံးသည်။'},
{q:'Water ___ at 100°C.',opts:['boil','boils','boiling','boiled'],ans:1,exp:'သိပ္ပံအမှန်တရားကို Present Simple (boils) သုံးသည်။'},
{q:'I am looking forward to ___ you.',opts:['see','seeing','saw','seen'],ans:1,exp:'look forward to နောက်တွင် V-ing (seeing) လာရသည်။'},
{q:'He is married ___ my cousin.',opts:['with','to','for','at'],ans:1,exp:'married to သည် မှန်ကန်သော အသုံးဖြစ်သည်။'},
{q:'Let\'s discuss ___ the problem.',opts:['about','on','—','for'],ans:2,exp:'discuss နောက်တွင် about မထည့်ရပါ — discuss the problem။'},
{q:'My brother ___ play football when he was young.',opts:['can','could','must','should'],ans:1,exp:'အတိတ်စွမ်းရည်အတွက် could သုံးသည်။'},
{q:'The book ___ I bought is very interesting.',opts:['who','whom','which','whose'],ans:2,exp:'အရာဝတ္ထုအတွက် which/that သုံးသည်။'},
{q:'If I ___ you, I would apply for the job.',opts:['am','was','were','be'],ans:2,exp:'Second Conditional တွင် If I were you ဟု သုံးသည်။'}
];

var USAGE_SECTIONS=[
{title:'1. နေ့စဉ် စကားပြော (Daily Speaking)',items:[
{en:'How are you doing?',my:'နေကောင်းလား။'},
{en:'I am good, thanks. And you?',my:'နေကောင်းပါတယ်၊ ကျေးဇူးတင်ပါတယ်။ သင်? '},
{en:'Could you repeat that, please?',my:'ထပ်ပြောပေးနိုင်မလား။'},
{en:'I am sorry, I didn\'t catch that.',my:'တောင်းပန်ပါတယ်၊ နားမလည်လိုက်ပါဘူး။'}
]},
{title:'2. Email / စာရေးသားခြင်း',items:[
{en:'Dear Sir/Madam,',my:'လေးစားအပ်ပါသော ဆရာ/ဆရာမ။'},
{en:'I am writing to inquire about...',my:'...အကြောင်း စုံစမ်းရန် ရေးသားလိုက်ခြင်းဖြစ်ပါသည်။'},
{en:'Thank you for your prompt reply.',my:'လျင်မြန်သော ပြန်ကြားမှုအတွက် ကျေးဇူးတင်ပါသည်။'},
{en:'I look forward to hearing from you.',my:'သင့်ထံမှ ပြန်ကြားချက်ကို စောင့်မျှော်နေပါသည်။'}
]},
{title:'3. အလုပ်အင်တာဗျူး (Job Interview)',items:[
{en:'Tell me about yourself.',my:'သင့်အကြောင်း ပြောပြပါ။'},
{en:'I have three years of experience in...',my:'...တွင် အတွေ့အကြုံ ၃ နှစ်ရှိပါသည်။'},
{en:'My greatest strength is...',my:'ကျွန်တော့်၏ အကြီးမားဆုံး အားသာချက်မှာ...'},
{en:'I am a fast learner and a team player.',my:'ကျွန်တော်သည် လျင်မြန်စွာ သင်ယူနိုင်သူဖြစ်ပြီး အဖွဲ့လိုက်လုပ်ဆောင်နိုင်သူဖြစ်သည်။'}
]},
{title:'4. အဖြစ်များသော စကားလုံးအသုံးများ (Phrasal Verbs)',items:[
{en:'give up = လက်လျှော့သည်',my:'Don\'t give up on your dreams.'},
{en:'look after = ကြည့်ရှုစောင့်ရှောက်သည်',my:'She looks after her elderly parents.'},
{en:'turn on / off = ဖွင့်/ပိတ်',my:'Please turn off the lights.'},
{en:'find out = ရှာဖွေတွေ့ရှိသည်',my:'I need to find out the truth.'}
]}
];
