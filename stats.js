/* 방문 통계(구글 애널리틱스). 견적 칸의 이름, 휴대폰, 자세한 내용은 보내지 않는다.
   우리 직원 기기 제외: 주소 뒤에 ?staff=1 로 한 번 열기. 다시 세려면 ?staff=0 */
(function(){
var ID='G-98Z8JG1LXP';
if(location.hostname!=='bolmae.exaneer.com')return;
try{
  var s=new URLSearchParams(location.search).get('staff');
  if(s==='1')localStorage.setItem('bm_staff','1');
  if(s==='0')localStorage.removeItem('bm_staff');
  if(localStorage.getItem('bm_staff'))return;
}catch(e){}
window.dataLayer=window.dataLayer||[];
window.gtag=function(){dataLayer.push(arguments);};
gtag('js',new Date());
gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
var g=document.createElement('script');g.async=true;g.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(g);
function send(n,p){p=p||{};p.transport_type='beacon';gtag('event',n,p);}
function val(i){var e=document.getElementById(i);return e?e.value:'';}
function place(a){return a.closest('.dock')?'아래 고정 버튼':a.closest('header')?'위쪽 메뉴':a.closest('#quote')?'견적 칸':'본문';}
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
  var h=a.getAttribute('href'),p={button_place:place(a)};
  if(h.indexOf('tel:')===0)send('click_call',p);
  else if(h.indexOf('sms:')===0)send('click_sms',p);
  else if(h.indexOf('mailto:')===0)send('click_email',p);
  else if(/#quote$/.test(h))send('click_quote',p);
  else if(h.indexOf('blog.naver.com')>0)send('click_blog',p);
},true);
document.addEventListener('toggle',function(e){
  var d=e.target;if(d.tagName!=='DETAILS'||!d.open||!e.isTrusted||!ready)return;
  var li=d.closest('li'),h=li&&li.querySelector('h3');
  if(h)send('view_spec',{product_name:h.textContent.trim()});
  else send('open_faq',{question:d.querySelector('summary').textContent.trim()});
},true);
var ready=false;window.addEventListener('load',function(){setTimeout(function(){ready=true;},300);});
document.addEventListener('submit',function(e){
  if(e.target.id!=='qf')return;
  if(!val('q-name').trim()||!val('q-phone').trim()||!val('q-what').trim())return;
  var how=(e.submitter&&e.submitter.value)||'sms',r=document.querySelector('input[name="q-place"]:checked');
  send('generate_lead',{lead_method:how==='sms'?'문자':how==='copy'?'내용 복사':'메일',lead_type:val('q-type'),lead_qty:val('q-qty'),lead_size:val('q-size'),lead_when:val('q-when'),lead_place:r?r.value:'모름'});
},true);
})();
