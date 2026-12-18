const $=s=>document.querySelector(s)
const paths={
 home:'M3 10l9-7 9 7v11h-6v-7H9v7H3z',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 exam:'M9 5H5v17h14V5h-4M9 3h6v4H9zM8 12h8M8 16h5',
 chart:'M4 20V11M12 20V4M20 20V8',
 file:'M5 3h9l5 5v13H5zM14 3v6h5M9 13h6M9 17h5',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1',
 moon:'M21 14A9 9 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z',
 pen:'M4 16L17 3l4 4-13 13-5 1zM14 6l4 4M13 21h8',
 check:'M21 12a9 9 0 1 1-5-8M8 11l4 4 9-10',
 layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 flow:'M9 2h6v6H9zM2 16h6v6H2zM16 16h6v6h-6zM12 8v4M5 16v-4h14v4',
 shield:'M12 2l9 4q0 12-9 16Q3 18 3 6zM8 12l3 3 5-6',
 code:'M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18',
 terminal:'M2 4h20v16H2zM6 9l3 3-3 3M12 15h5',
 tool:'M21 6l-5 5-3-3 5-5a6 6 0 0 0-8 8L2 19l3 3 8-8a6 6 0 0 0 8-8z',
 right:'M4 12h16m-6-6 6 6-6 6',next:'M9 5l7 7-7 7',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l4 2',
 cap:'M2 9l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v7',
 flag:'M5 22V4q4-3 8 0t7 0v11q-3 3-7 0t-8 0',
 up:'M6 18L18 6M6 6h12v12', pin:'M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0'
}
function icon(id){return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[id]+'"/></svg>'}
const tabs={home:'Tổng quan',book:'Đề cương',exam:'Thi thử',chart:'Kết quả',file:'Tài liệu'}
const main=$('main'), modal=$('dialog')
const list=(arr,f)=>arr.map(f).join('')
function shuffle(a){
 a=[...a]
 for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
const banks=[associate,developer].map(bank=>bank.map((set,d)=>set.split('\n').map((row,i)=>{
 const [q,good,...rest]=row.split('|'),why=rest.pop(),correct=good.split('^')
 return {q,d,i,n:correct.length,options:[...correct,...rest],why}
})))
const key='claude-prep-v1'
let state={}
try{state=JSON.parse(localStorage.getItem(key))||{}}catch{$('#notice').hidden=false}
state.t??=0
state.progress??=[{done:[],history:[]},{done:[],history:[]}]
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{$('#notice').hidden=false}}
const track=()=>tracks[state.t], progress=()=>state.progress[state.t]
const pct=(a,b)=>b?Math.round(a*100/b):0
const pad=n=>String(n).padStart(2,'0')
const duration=s=>pad(Math.floor(s/60))+':'+pad(s%60)
const question=(x,t=state.t)=>banks[t][x.d][x.i]
const correct=(x,t=state.t)=>x.a.length===question(x,t).n&&x.a.every(k=>k<question(x,t).n)
const level=p=>p>=85?'Nắm vững':p>=70?'Khá':p>=50?'Đang củng cố':'Cần ôn nền tảng'
function grade(items,t=state.t){
 let rows=items.filter(x=>x.scored), count=rows.length, right=rows.filter(x=>correct(x,t)).length
 return {count,right,p:pct(right,count),score:count?100+Math.round(900*right/count):null}
}
function link(k){return '<a class="source" href="'+sources[k][1]+'" target="_blank" rel="noopener noreferrer">'+sources[k][0]+icon('up')+'</a>'}
function button(txt,action,cl='btn'){return '<button class="'+cl+'" data-do="'+action+'">'+txt+'</button>'}
function go(page){if(location.hash==='#'+page)render();else location.hash=page}
function theme(){
 document.documentElement.classList.toggle('dark',!!state.dark)
 $('.mode').innerHTML=icon(state.dark?'sun':'moon')
}
$('.mode').onclick=()=>{state.dark=!state.dark;save();theme()}
function switcher(){
 return '<div class="switch"><div>'+list(tracks,(t,i)=>button(icon(i?'code':'cap')+t.name+' <small>'+t.code+'</small>','track:'+i,'track '+(i===state.t?'chosen':'')))+'</div><span class="meta">Exam Guide v1.1 &nbsp;·&nbsp; 18/12/2026</span></div>'
}
function kicker(txt){return '<div class="kicker">'+txt+'</div>'}
function title(txt){return kicker(track().code+' · '+track().name+' Foundations')+'<h1>'+txt+'</h1>'}
function heading(txt,extra=''){return '<div class="line"><h2>'+txt+'</h2>'+extra+'</div>'}
function topicList(){
 const {topics}=track(), done=progress().done
 return '<section>'+heading('Đề cương ôn tập','<span class="meta">'+topics.length+' chuyên đề</span>')+'<div class="card rows">'+list(topics,([vi,en,w,,ic],i)=>'<a href="#lesson-'+i+'"><span class="tile t'+(i%6)+'">'+icon(done.includes(i)?'check':ic)+'</span><div><b>'+vi+'</b><small>'+en+'</small></div><strong>'+w+'%</strong>'+icon('next')+'</a>')+'</div></section>'
}
function sidebar(){
 const {done,history}=progress(), n=track().topics.length, p=pct(done.length,n), last=history.find(r=>r.full)
 return '<aside>'+heading('Tiến độ của bạn')+'<div class="card inset"><div class="summary"><div class="ring" style="--p:'+p+'%"><b>'+p+'%</b></div><div><b>'+done.length+' / '+n+' chuyên đề</b><small>Đã hoàn thành</small></div></div><div class="stat">Lượt thi thử <b>'+history.filter(r=>r.full).length+'</b></div><div class="stat">Điểm thi gần nhất <b>'+(last?grade(last.items).score+'*':'—')+'</b></div>'+button('Xem kết quả '+icon('right'),'chart','btn light wide')+'</div><div class="card inset tip">'+kicker(icon('clock')+' Cấu trúc bài thi')+'<h3>70 câu · 120 phút</h3><p>60 câu tính điểm, 10 câu ẩn. Mốc đạt chính thức là 720 trên thang 100–1.000.</p><a href="#exam">* Cách ước tính điểm '+icon('right')+'</a></div></aside>'
}
function home(){
 return '<section class="hero"><div>'+kicker('<i></i> Ôn thi chứng chỉ')+'<h1>Claude <em>Foundations</em></h1><p>Học theo chuyên đề và luyện thi theo tình huống<br>cho hai chứng chỉ Associate và Developer.</p><div class="actions">'+button((progress().done.length?'Tiếp tục học':'Bắt đầu học')+icon('right'),'learn')+button(icon('exam')+'Thi thử','exam','btn light')+'</div></div><span class="place">'+icon('pin')+'Đà Nẵng</span></section>'+switcher()+'<div class="grid">'+topicList()+sidebar()+'</div>'
}
function lesson(i){
 const [vi,en,w,,ic,src,parts,task]=track().topics[i],done=progress().done.includes(i)
 return '<article><a href="#book">← Đề cương '+track().name+'</a><h1>'+vi+'</h1><p>'+en+' · '+w+'% số câu tính điểm</p><div class="card inset prose">'+list(parts,([h,p],j)=>'<h3>'+pad(j+1)+' &nbsp; '+h+'</h3><p>'+p+'</p>')+'<div class="example"><b>Bài thực hành</b><p>'+task+'</p></div>'+link(src)+'</div><div class="actions">'+button(done?'Bỏ đánh dấu đã học':'Đánh dấu đã học','done:'+i,'btn light')+button('Luyện '+banks[state.t][i].length+' câu '+icon('right'),'practice:'+i)+'</div><p><a href="#lesson-'+((i+1)%track().topics.length)+'">Chuyên đề kế tiếp →</a></p></article>'
}
const scoring='<p><b>Quy chế công bố</b> · Điểm chuẩn hóa từ 100 đến 1.000, đạt từ 720. Tỷ lệ đúng từng chuyên đề chỉ dùng để phản hồi. Mục 8 của Exam Guide không cung cấp bảng quy đổi từ số câu đúng. 720 không đồng nghĩa với 72% câu đúng.</p><p><b>Quy ước của trang</b> · Chọn đủ và đúng toàn bộ đáp án mới được 1 câu. Bỏ trống hoặc chọn sai được 0. Điểm thi thử = 100 + 900 × số câu đúng tính điểm / 60. Đây là nội suy tuyến tính để luyện tập, không dự báo kết quả Pearson.</p><p><b>Mức tự ôn</b> · Dưới 50% cần ôn nền tảng, từ 50% đang củng cố, từ 70% khá, từ 85% nắm vững. Bài luyện chuyên đề chấm mọi câu và chỉ báo tỷ lệ đúng.</p>'
function exam(){
 return title('Thi thử')+'<div class="grid"><div class="card inset prose"><h2>'+track().name+' Foundations</h2><h3>70 câu &nbsp; · &nbsp; 120 phút</h3><p>Chọn đúng số đáp án ghi ở từng câu. Bạn có thể đánh dấu để xem lại. Đồng hồ tiếp tục chạy khi đóng trang. Bài tự nộp khi hết giờ hoặc khi mở lại sau hạn.</p><p>Đề tiếng Việt do trang tự soạn. Mỗi chứng chỉ có một bộ 70 câu. Khi thi lại, thứ tự câu, phương án và 10 câu ẩn không tính điểm được chọn lại. Bài luyện dùng chung ngân hàng câu hỏi.</p>'+button(progress().active?'Tiếp tục bài đang làm':'Bắt đầu thi thử '+icon('right'),'start')+'<h3>Phân bổ 60 câu tính điểm</h3>'+list(track().topics,([vi,,w,n])=>'<div class="stat">'+vi+'<b>'+n+' câu · '+w+'%</b></div>')+'</div><div class="card inset prose"><h2>Cách tính điểm</h2>'+scoring+link(track().key)+'</div></div>'
}
function resources(){
 return title('Tài liệu học')+'<div class="grid"><div class="card inset prose"><h2>Nguồn theo chuyên đề</h2>'+list([track().key,...track().links],link)+'</div><div class="card inset prose"><h2>Thông tin kỳ thi</h2><p>Đối chiếu ngày 18/12/2026 theo Exam Guide v1.1 có hiệu lực 07/12/2026. Đọc mục 5 về phạm vi, mục 7 về câu mẫu và mục 8 về điểm.</p>'+link('a')+link('d')+link('pearson')+'<p>Thi tại Đà Nẵng, hãy kiểm tra địa chỉ, giờ hẹn và giấy tờ theo thư xác nhận Pearson. Trang này theo chương trình chứng chỉ chung, chưa có giáo trình riêng của lớp tại địa phương.</p></div></div>'
}
function build(t,domain){
 let items=[]
 banks[t].forEach((qs,d)=>{
 if(domain!=null&&d!==domain)return
 shuffle(qs).forEach(({i},j)=>items.push({d,i,scored:domain!=null||j<tracks[t].topics[d][3],order:shuffle([0,1,2,3]),a:[]}))
 })
 return shuffle(items)
}
function start(domain,items){
 if(!progress().active){
 let full=domain==null&&!items
 progress().active={items:items||build(state.t,domain),full,name:full?'Thi thử':items?'Luyện câu sai':track().topics[domain][0],pos:0,start:Date.now()}
 save()
 }
 go('quiz')
}
function remaining(a){return Math.max(0,7200-Math.floor((Date.now()-a.start)/1000))}
function quiz(){
 const a=progress().active,{items,pos}=a,x=items[pos],q=question(x),num=items.filter(x=>x.a.length===question(x).n).length
 return '<div class="line">'+kicker(track().code+' · '+a.name)+'<b id="time">'+(a.full?duration(remaining(a)):'Không giới hạn giờ')+'</b></div><div class="meter"><div style="width:'+pct(num,items.length)+'%"></div></div><div class="grid"><section class="card inset"><div class="line"><b>Câu '+(pos+1)+' / '+items.length+'</b>'+button(icon('flag')+(x.flag?'Đã đánh dấu':'Đánh dấu'),'flag',x.flag?'marked':'subtle')+'</div><h2 class="question">'+q.q+'</h2><p>Chọn '+q.n+' đáp án</p>'+list(x.order,(k,j)=>'<button data-do="pick:'+k+'" aria-pressed="'+x.a.includes(k)+'" class="option"><b>'+('ABCD'[j])+'</b>'+q.options[k]+'</button>')+'<div class="line controls">'+(pos?button('← Câu trước','jump:'+(pos-1),'btn light'):'<span></span>')+(pos<items.length-1?button('Câu tiếp '+icon('right'),'jump:'+(pos+1)):button('Nộp bài','submit'))+'</div></section><aside class="card inset"><h3>Đã trả lời '+num+' / '+items.length+'</h3><div class="numbers">'+list(items,(z,j)=>button(j+1,'jump:'+j,(z.a.length===question(z).n?'answered ':'')+(z.flag?'marked ':'')+(j===pos?'here':'')))+'</div><p>Xanh · Đã chọn đủ<br>Vàng · Đã đánh dấu</p>'+button('Nộp bài','submit','btn wide')+'</aside></div>'
}
function finish(t){
 const p=state.progress[t],a=p.active
 if(!a)return
 a.date=Date.now()
 a.seconds=Math.min(a.full?7200:Infinity,Math.floor((a.date-a.start)/1000))
 p.history.unshift(a)
 delete p.active
 save()
}
function tick(){
 state.progress.forEach((p,t)=>{
 const a=p.active
 if(!a?.full)return
 const left=remaining(a)
 if(left===0){
 finish(t)
 if(t===state.t){modal.close();go('result-0')}
 }else if(t===state.t&&$('#time'))$('#time').textContent=duration(left)
 })
}
function date(r){return new Date(r.date).toLocaleString('vi-VN')}
function historyView(){
 return title('Kết quả luyện tập')+(progress().history.length?'<div class="card rows">'+list(progress().history,(r,i)=>{
 let g=grade(r.items)
 return '<a href="#result-'+i+'"><span class="tile">'+icon(r.full?'exam':'book')+'</span><div><b>'+r.name+'</b><small>'+date(r)+' · '+g.right+'/'+g.count+' câu đúng</small></div><strong>'+(r.full?g.score+'*':g.p+'%')+'</strong>'+icon('next')+'</a>'
 })+'</div><p>* Điểm ước tính theo quy ước luyện tập.</p>':'<div class="card inset"><h2>Chưa có bài đã nộp</h2><p>Luyện một chuyên đề hoặc thi thử để xem kết quả ở đây.</p>'+button('Chọn chuyên đề','book')+'</div>')
}
function result(i){
 const r=progress().history[i],g=grade(r.items),detail=track().topics.map(([name],d)=>({name,d,...grade(r.items.filter(x=>x.d===d))})).filter(z=>z.count).sort((a,b)=>a.p-b.p)
 return '<a href="#chart">← Kết quả '+track().name+'</a><h1>'+r.name+'</h1><div class="grid"><div class="card inset prose">'+kicker(r.full?'Điểm ước tính · '+(g.score>=720?'Đạt mốc mô phỏng':'Dưới mốc mô phỏng'):'Bài luyện')+'<h1>'+(r.full?g.score+' / 1.000':g.p+'%')+'</h1><h3>'+g.right+' / '+g.count+' đúng · '+g.p+'% · '+level(g.p)+'</h3><p>'+date(r)+' · '+duration(r.seconds)+'</p>'+(r.full?'<p>Đã loại 10 câu ẩn. Điểm quy đổi chỉ để tham khảo.</p>':'')+'<details><summary>Cách tính điểm và mức tự ôn</summary>'+scoring+'</details></div><section class="card inset"><h3>Chuyên đề theo tỷ lệ đúng</h3>'+list(detail,z=>'<a class="stat" href="#lesson-'+z.d+'">'+z.name+' <b>'+z.right+'/'+z.count+' · '+z.p+'%</b></a>')+(detail[0].p<100?'<p><a href="#lesson-'+detail[0].d+'">Ôn lại phần yếu nhất →</a></p>':'')+'</section></div><div class="line review">'+heading('Xem lại đáp án')+(r.items.some(x=>!correct(x))?button('Luyện lại câu sai','retry:'+i,'btn light'):'')+'</div><label><input type="checkbox" id="wrong"> Chỉ xem câu sai hoặc bỏ trống</label><div class="answers">'+list(r.items,(x,j)=>{
 const q=question(x)
 return '<details class="card inset '+(correct(x)?'good':'bad')+'"><summary>Câu '+(j+1)+' · '+(correct(x)?'Đúng':x.a.length?'Sai':'Bỏ trống')+(x.scored?'':' · Không tính điểm')+(x.flag?' · Đã đánh dấu':'')+'</summary><h3>'+q.q+'</h3>'+list(x.order,(k,l)=>'<p class="'+(k<q.n?'yes':x.a.includes(k)?'no':'')+'">'+('ABCD'[l])+'. '+q.options[k]+(k<q.n?' ✓':'')+(x.a.includes(k)?' (bạn chọn)':'')+'</p>')+'<div class="example">'+q.why+'</div><a href="#lesson-'+x.d+'">Xem chuyên đề →</a></details>'
 })+'</div>'
}

function render(keep=false){
 let [page,id]=location.hash.slice(1).split('-'),i=Number(id)
 const p=progress()
 if(!Object.hasOwn(tabs,page)&&!(page==='quiz'&&p.active||page==='lesson'&&track().topics[i]||page==='result'&&p.history[i]))page='home'
 const section=({lesson:'book',quiz:'exam',result:'chart'})[page]||page
 $('nav').innerHTML=list(Object.entries(tabs),([k,v])=>'<a href="#'+k+'" '+(section===k?'aria-current="page"':'')+'>'+icon(k)+v+'</a>')
 let content={home,book:()=>title('Đề cương')+'<div class="grid">'+topicList()+sidebar()+'</div>',exam,chart:historyView,file:resources,quiz,lesson:()=>lesson(i),result:()=>result(i)}[page]()
 let active=p.active&&page!=='quiz'?'<div class="resume"><b>'+p.active.name+' đang làm</b>'+button('Tiếp tục →','quiz','btn')+'</div>':''
 main.innerHTML=active+(page!=='home'&&Object.hasOwn(tabs,page)?switcher():'')+content
 if(keep!==true){window.scrollTo(0,0);main.focus({preventScroll:true})}
}
function confirmSubmit(a){
 const missing=a.items.filter(x=>x.a.length!==question(x).n).length
 $('#modal').innerHTML='<h2>Nộp bài ngay?</h2><p>Còn '+missing+' câu chưa chọn đủ và '+a.items.filter(x=>x.flag).length+' câu đánh dấu. Bạn không thể sửa câu trả lời sau khi nộp.</p><div class="actions">'+button('Xem lại','cancel','btn light')+button('Nộp bài','finish')+'</div>'
 modal.showModal()
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-do]')
 if(!b)return
 let [act,n]=b.dataset.do.split(':'),i=Number(n),p=progress(),a=p.active
 if(a?.full&&!remaining(a)){tick();return}
 if(Object.hasOwn(tabs,act)||act==='quiz')return go(act)
 if(act==='track'){state.t=i;save();render(true);return}
 if(act==='learn')return go('lesson-'+Math.max(0,track().topics.findIndex((_,j)=>!p.done.includes(j))))
 if(act==='done'){p.done=p.done.includes(i)?p.done.filter(v=>v!==i):[...p.done,i];save();render(true);return}
 if(act==='start')return start()
 if(act==='practice'||act==='retry'){
 if(a){
 $('#modal').innerHTML='<h2>Bạn còn bài đang làm</h2><p>Hãy nộp bài hiện tại trước khi luyện bộ câu hỏi khác của chứng chỉ này.</p><div class="actions">'+button('Đóng','cancel','btn light')+button('Tiếp tục','resume')+'</div>'
 return modal.showModal()
 }
 if(act==='practice')return start(i)
 return start(null,p.history[i].items.filter(x=>!correct(x)).map(x=>({...x,flag:false,scored:true,a:[],order:shuffle(x.order)})))
 }
 if(act==='cancel')return modal.close()
 if(act==='resume'){modal.close();return go('quiz')}
 if(!a)return
 const x=a.items[a.pos]
 if(act==='submit')return confirmSubmit(a)
 if(act==='finish'){modal.close();finish(state.t);return go('result-0')}
 if(act==='flag')x.flag=!x.flag
 if(act==='jump')a.pos=i
 if(act==='pick'){
 const n=question(x).n
 if(x.a.includes(i))x.a=x.a.filter(k=>k!==i)
 else if(n===1)x.a=[i]
 else if(x.a.length<n)x.a.push(i)
 else {$('#modal').innerHTML='<p>Bạn đã chọn đủ '+n+' đáp án. Bỏ chọn một đáp án trước khi đổi.</p>'+button('Đã hiểu','cancel');modal.showModal();return}
 }
 save()
 render(act!=='jump')
 if(act!=='jump')$('[data-do="'+b.dataset.do+'"]')?.focus({preventScroll:true})
})
window.addEventListener('hashchange',()=>{modal.close();render()})
window.addEventListener('storage',e=>{if(e.key===key&&e.newValue){state=JSON.parse(e.newValue);modal.close();theme();render(true)}})
theme()
render()
tick()
setInterval(tick,1000)
