const fallbackRecords=[
{recordId:'R-20251201',id:'632626100001202512010730001010302001',eventName:'青海玉树地震应急响应',title:'砖木房屋一般损坏面积',sourceCategory:'业务报送数据',sourceName:'后方地震应急指挥部',carrierName:'文字',disasterCategory:'房屋破坏',disasterSubcategory:'砖木',indicatorName:'一般损坏面积',regionCode:'632626100001',province:'青海省',city:'玉树藏族自治州',county:'曲麻莱县',value:12860,unit:'㎡',severity:'严重',status:'处置中',content:'后方指挥部汇总上报：受灾乡镇砖木结构房屋出现一般损坏。',reportedAt:'2025-12-01 07:30:00',updatedAt:'2025-12-22 09:06:00'},
{recordId:'R-20251202',id:'632626100001202512010745002001202001',eventName:'青海玉树地震应急响应',title:'受灾人数',sourceCategory:'泛在感知数据',sourceName:'互联网感知',carrierName:'图像',disasterCategory:'人员伤亡及失踪',disasterSubcategory:'受伤',indicatorName:'受灾人数',regionCode:'632626100001',province:'青海省',city:'玉树藏族自治州',county:'曲麻莱县',value:236,unit:'人',severity:'紧急',status:'处置中',content:'互联网感知线索，经人工核验后入库。',reportedAt:'2025-12-01 07:45:00',updatedAt:'2025-12-22 08:56:00'},
{recordId:'R-20251203',id:'513301100001202511281425002030101003',eventName:'四川康定震情监测',title:'震级',sourceCategory:'泛在感知数据',sourceName:'电力系统感知',carrierName:'文字',disasterCategory:'震情',disasterSubcategory:'震情信息',indicatorName:'震级',regionCode:'513301100001',province:'四川省',city:'甘孜藏族自治州',county:'康定市',value:5.8,unit:'级',severity:'一般',status:'已归档',content:'电力系统感知接口回传震情指标。',reportedAt:'2025-11-28 14:25:00',updatedAt:'2025-12-21 16:30:00'},
{recordId:'R-20251204',id:'530621101203202511251115001201502003',eventName:'云南昭通次生灾害排查',title:'灾害范围',sourceCategory:'业务报送数据',sourceName:'应急指挥技术系统',carrierName:'图像',disasterCategory:'次生灾害',disasterSubcategory:'滑坡',indicatorName:'受灾程度',regionCode:'530621101203',province:'云南省',city:'昭通市',county:'鲁甸县',value:3.6,unit:'km²',severity:'严重',status:'待核实',content:'现场图像显示滑坡影响道路约 3.6 平方公里。',reportedAt:'2025-11-25 11:15:00',updatedAt:'2025-12-21 14:10:00'},
{recordId:'R-20251205',id:'13052210000320251118093000121301001',eventName:'河北邢台房屋排查',title:'一般损坏面积',sourceCategory:'业务报送数据',sourceName:'社会服务工程应急救援系统',carrierName:'文字',disasterCategory:'房屋破坏',disasterSubcategory:'土木',indicatorName:'一般损坏面积',regionCode:'130522100003',province:'河北省',city:'邢台市',county:'临城县',value:8650,unit:'㎡',severity:'一般',status:'已归档',content:'社会服务工程应急救援系统报送。',reportedAt:'2025-11-18 09:30:00',updatedAt:'2025-12-20 11:03:00'},
{recordId:'R-20251206',id:'62122610120020251114165000201401001',eventName:'甘肃陇南生命线工程巡检',title:'受灾设施数',sourceCategory:'泛在感知数据',sourceName:'通信网感知',carrierName:'音频',disasterCategory:'生命线工程灾情',disasterSubcategory:'交通',indicatorName:'受灾设施数',regionCode:'621226101200',province:'甘肃省',city:'陇南市',county:'礼县',value:14,unit:'处',severity:'提示',status:'已关闭',content:'通信网感知语音转写结果。',reportedAt:'2025-11-14 16:50:00',updatedAt:'2025-12-19 17:45:00'},
{recordId:'R-20251207',id:'51180210000120251110122000300504002',eventName:'四川雅安岩溶塌陷调查',title:'灾害范围',sourceCategory:'其他数据',sourceName:'承载体基础数据',carrierName:'视频',disasterCategory:'次生灾害',disasterSubcategory:'岩溶塌陷',indicatorName:'灾害范围',regionCode:'511802100001',province:'四川省',city:'雅安市',county:'雨城区',value:1.2,unit:'km²',severity:'一般',status:'已归档',content:'承载体基础数据服务同步。',reportedAt:'2025-11-10 12:20:00',updatedAt:'2025-12-18 10:30:00'},
{recordId:'R-20251208',id:'65290110000120251105060300100101004',eventName:'新疆阿克苏地震速报',title:'震源深度',sourceCategory:'业务报送数据',sourceName:'前方地震应急指挥部',carrierName:'文字',disasterCategory:'震情',disasterSubcategory:'震情信息',indicatorName:'震源深度',regionCode:'652901100001',province:'新疆维吾尔自治区',city:'阿克苏地区',county:'阿克苏市',value:12,unit:'km',severity:'紧急',status:'处置中',content:'前方地震应急指挥部速报。',reportedAt:'2025-11-05 06:03:00',updatedAt:'2025-12-17 09:20:00'}];
const fallbackDict={sources:[{code:'100',category:'业务报送数据',name:'前方地震应急指挥部'},{code:'101',category:'业务报送数据',name:'后方地震应急指挥部'},{code:'120',category:'业务报送数据',name:'应急指挥技术系统'},{code:'121',category:'业务报送数据',name:'社会服务工程应急救援系统'},{code:'200',category:'泛在感知数据',name:'互联网感知'},{code:'201',category:'泛在感知数据',name:'通信网感知'},{code:'202',category:'泛在感知数据',name:'舆情网感知'},{code:'203',category:'泛在感知数据',name:'电力系统感知'},{code:'300',category:'其他数据',name:'承载体基础数据'}],carriers:[{code:'0',name:'文字'},{code:'1',name:'图像'},{code:'2',name:'音频'},{code:'3',name:'视频'},{code:'4',name:'其他'}],disasters:[{code:'101003',category:'震情',subcategory:'震情信息',indicator:'震级',indicatorCode:'003',unit:'级'},{code:'101004',category:'震情',subcategory:'震情信息',indicator:'震源深度',indicatorCode:'004',unit:'km'},{code:'202001',category:'人员伤亡及失踪',subcategory:'受伤',indicator:'受灾人数',indicatorCode:'001',unit:'人'},{code:'301001',category:'房屋破坏',subcategory:'土木',indicator:'一般损坏面积',indicatorCode:'001',unit:'㎡'},{code:'302001',category:'房屋破坏',subcategory:'砖木',indicator:'一般损坏面积',indicatorCode:'001',unit:'㎡'},{code:'401001',category:'生命线工程灾情',subcategory:'交通',indicator:'受灾设施数',indicatorCode:'001',unit:'处'},{code:'502003',category:'次生灾害',subcategory:'滑坡',indicator:'受灾程度',indicatorCode:'003',unit:'级'},{code:'504002',category:'次生灾害',subcategory:'岩溶塌陷',indicator:'灾害范围',indicatorCode:'002',unit:'km²'}]};
const fallbackRegions=[{id:'110101001001',province:'北京市',city:'市辖区',county:'东城区',town:'东华门街道',village:'多福巷社区居委会'},{id:'632626100001',province:'青海省',city:'玉树藏族自治州',county:'曲麻莱县',town:'约改镇',village:'示例村'},{id:'513301100001',province:'四川省',city:'甘孜藏族自治州',county:'康定市',town:'炉城街道',village:'新市前街社区'},{id:'530621101203',province:'云南省',city:'昭通市',county:'鲁甸县',town:'文屏镇',village:'联合村'},{id:'130522100003',province:'河北省',city:'邢台市',county:'临城县',town:'临城镇',village:'东台村'},{id:'621226101200',province:'甘肃省',city:'陇南市',county:'礼县',town:'城关镇',village:'南关村'},{id:'652901100001',province:'新疆维吾尔自治区',city:'阿克苏地区',county:'阿克苏市',town:'南城街道',village:'托万克巴扎村'}];
const state={records:[],dict:fallbackDict,regions:fallbackRegions,summary:null};
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]));
const fmt=n=>Number(n||0).toLocaleString('zh-CN');
function toast(msg){const el=$('#toast');el.querySelector('strong').textContent=msg;el.classList.add('show');clearTimeout(window.__toast);window.__toast=setTimeout(()=>el.classList.remove('show'),2300)}
async function api(path,options){if(location.protocol==='file:')throw new Error('file');const r=await fetch(path,options);if(!r.ok)throw new Error((await r.json().catch(()=>({}))).error||'接口错误');return r.headers.get('content-type')&&r.headers.get('content-type').includes('json')?r.json():r.text()}
function fallbackSummary(){const source={},disaster={},trend={};state.records.forEach(r=>{source[r.sourceCategory]=(source[r.sourceCategory]||0)+1;disaster[r.disasterCategory]=(disaster[r.disasterCategory]||0)+1;const m=(r.reportedAt||'').slice(0,7);trend[m]=(trend[m]||0)+1});const now=new Date(),todayKey=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-'),today=state.records.filter(r=>String(r.updatedAt||r.reportedAt||'').replace(' ','T').slice(0,10)===todayKey).length;return {total:state.records.length,active:state.records.filter(r=>!['已归档','已关闭'].includes(r.status)).length,today,coverage:new Set(state.records.map(r=>r.regionCode)).size,sourceDistribution:Object.entries(source).map(x=>({name:x[0],value:x[1]})),disasterDistribution:Object.entries(disaster).map(x=>({name:x[0],value:x[1]})),trend:Object.entries(trend).map(x=>({month:x[0],count:x[1]})),latest:state.records.slice().sort((a,b)=>(b.updatedAt||'').localeCompare(a.updatedAt||'')).slice(0,8)}}
async function loadAll(){state.records=fallbackRecords.slice();try{const values=await Promise.all([api('/api/dictionaries'),api('/api/records'),api('/api/summary'),api('/api/regions?limit=8000')]);state.dict=values[0];state.records=values[1].items;state.summary=values[2];state.regions=values[3].items}catch(e){state.summary=fallbackSummary()}if(!state.summary)state.summary=fallbackSummary();renderAll()}
function renderAll(){renderDashboard();renderRecords();fillDictionaries();renderRegions();renderDecode();renderQuickCode();$('#nav-record-count').textContent=state.records.length}
function renderDashboard(){const s=state.summary||fallbackSummary();$('#kpi-total').textContent=fmt(s.total);$('#kpi-active').textContent=fmt(s.active);$('#kpi-coverage').innerHTML=fmt(s.coverage)+'<small> 个</small>';$('#kpi-today').textContent=fmt(s.today);$('#source-total').textContent=fmt(s.total);renderTrend(s.trend||[]);const colors=['#4c80ee','#6f6de7','#44c4c2','#f2ae5d'],total=Math.max(s.total,1);let cur=0,stops=[];(s.sourceDistribution||[]).slice(0,4).forEach((x,i)=>{const end=cur+x.value/total*100;stops.push(colors[i]+' '+cur+'% '+end+'%');cur=end});$('#source-donut').style.background='conic-gradient('+stops.join(',')+')';$('#source-legend').innerHTML=(s.sourceDistribution||[]).slice(0,4).map((x,i)=>'<div><i style="background:'+colors[i]+'"></i><span>'+esc(x.name)+'</span><b>'+Math.round(x.value/total*100)+'%</b></div>').join('');$('#trend-summary').textContent=(s.trend||[]).length+' 个月 · '+fmt(s.total)+' 条';$('#latest-list').innerHTML=(s.latest||[]).map(r=>'<div class="latest-item" data-record="'+esc(r.recordId)+'"><span class="marker"></span><div><strong>'+esc(r.title||r.eventName)+'</strong><small>'+esc(r.province||'未知地区')+' · '+esc(r.sourceName||r.sourceCategory||'')+'</small></div><span class="tag">'+esc(r.status||'已归档')+'</span></div>').join('')||'<div class="empty">暂无记录</div>';$$('.latest-item').forEach(x=>x.onclick=()=>openDrawer(x.dataset.record))}
function renderTrend(items){const el=$('#trend-chart');if(!items.length){el.innerHTML='<div class="empty">暂无趋势数据</div>';return}const max=Math.max.apply(null,items.map(x=>x.count).concat([1]));const pts=items.map((x,i)=>{const px=16+i*(688/Math.max(items.length-1,1)),py=164-(x.count/max)*130;return {x:px,y:py}});const line=pts.map((p,i)=>(i?'L':'M')+p.x+' '+p.y).join(' ');const dots=pts.map(p=>'<circle cx="'+p.x+'" cy="'+p.y+'" r="3.5" fill="#fff" stroke="#4d80ee" stroke-width="2"/>').join('');el.innerHTML='<div class="svg-chart"><svg viewBox="0 0 720 190" preserveAspectRatio="none"><defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#4d80ee" stop-opacity=".22"/><stop offset="1" stop-color="#4d80ee" stop-opacity="0"/></linearGradient></defs><path d="'+line+' L704 180 L16 180 Z" fill="url(#area)"/><polyline points="'+pts.map(p=>p.x+','+p.y).join(' ')+'" fill="none" stroke="#4d80ee" stroke-width="2.5" stroke-linejoin="round"/>'+dots+'</svg><div class="chart-labels">'+items.map(x=>'<span>'+esc((x.month||'').slice(5)||x.month)+'</span>').join('')+'</div></div>'}
function renderRecords(items){items=items||state.records;$('#record-count').textContent=items.length+' 条记录';$('#records-body').innerHTML=items.map(r=>'<tr><td><strong>'+esc(r.eventName)+'</strong><small>'+esc(r.recordId)+' · '+esc(r.title)+'</small></td><td class="code-text">'+esc(r.id)+'</td><td>'+esc(r.disasterSubcategory||r.disasterCategory)+'<small>'+esc(r.indicatorName)+(r.unit?' · '+esc(r.unit):'')+'</small></td><td>'+esc(r.sourceName||r.sourceCategory)+'</td><td>'+esc(r.province)+'<small>'+esc(r.city)+' · '+esc(r.county)+'</small></td><td><b>'+esc(r.value)+'</b> '+esc(r.unit)+'</td><td><span class="status '+esc(r.status)+'">'+esc(r.status)+'</span></td><td>'+esc((r.updatedAt||'').replace('T',' ').slice(0,16))+'</td><td><button class="row-action" data-record="'+esc(r.recordId)+'">查看</button></td></tr>').join('')||'<tr><td colspan="9" class="empty">没有匹配的记录</td></tr>';$$('.row-action').forEach(x=>x.onclick=()=>openDrawer(x.dataset.record))}
function fillDictionaries(){const sources=state.dict.sources||fallbackDict.sources;$('#source-filter').innerHTML='<option value="">全部来源</option>'+Array.from(new Set(sources.map(x=>x.category))).map(x=>'<option>'+esc(x)+'</option>').join('');$('#ingest-source').innerHTML=sources.map(x=>'<option value="'+x.code+'">'+x.code+' · '+esc(x.name)+'</option>').join('');$('#ingest-carrier').innerHTML=(state.dict.carriers||[]).map(x=>'<option value="'+x.code+'">'+x.code+' · '+esc(x.name)+'</option>').join('');$('#ingest-disaster').innerHTML=(state.dict.disasters||[]).map(x=>'<option value="'+x.code+'">'+x.code+' · '+esc(x.category)+' / '+esc(x.indicator)+'</option>').join('')}
function renderRegions(items){items=items||state.regions;$('#region-count').textContent=items.length+' 条已载入';$('#regions-body').innerHTML=items.slice(0,800).map(r=>'<tr><td class="code-text">'+esc(r.id)+'</td><td>'+esc(r.province)+'</td><td>'+esc(r.city)+'</td><td>'+esc(r.county)+'</td><td>'+esc(r.town)+'</td><td>'+esc(r.village)+'</td></tr>').join('')||'<tr><td colspan="6" class="empty">没有匹配的行政区划</td></tr>'}
function decodeLocal(code){if(!/^\d{36}$/.test(code))throw new Error('编码必须是 36 位数字');const source=(state.dict.sources||[]).find(x=>x.code===code.slice(26,29))||{category:'未登记来源',name:'待补充'},carrier=(state.dict.carriers||[]).find(x=>x.code===code.slice(29,30))||{name:'未登记载体'},disaster=(state.dict.disasters||[]).find(x=>x.code===code.slice(30))||{category:'未登记灾情',subcategory:'待补充',indicator:'待补充'};const t=code.slice(12,26),tl=t.slice(0,4)+'-'+t.slice(4,6)+'-'+t.slice(6,8)+' '+t.slice(8,10)+':'+t.slice(10,12)+':'+t.slice(12);return {code:code,segments:{event:code.slice(0,26),regionCode:code.slice(0,12),timestamp:t,sourceCode:code.slice(26,29),carrierCode:code.slice(29,30),disasterCode:code.slice(30)},source:source,carrier:carrier,disaster:disaster,eventTime:tl}}
async function renderDecode(){const code=$('#decode-input').value.trim();try{showDecode(await api('/api/decode?code='+encodeURIComponent(code)))}catch(e){try{showDecode(decodeLocal(code))}catch(err){$('#decode-result').innerHTML='<div class="decode-error">'+esc(err.message)+'</div>'}}}
function showDecode(x){const s=x.segments;$('#decode-result').innerHTML='<div class="decode-cards"><div class="decode-card"><label>01 · 震情码 / '+s.event.length+' 位</label><strong>'+esc(s.event)+'</strong><small>地理信息码：'+esc(s.regionCode)+' · '+esc(x.eventTime)+'</small></div><div class="decode-card violet"><label>02 · 来源码 / 3 位</label><strong>'+esc(s.sourceCode)+' · '+esc(x.source.name)+'</strong><small>'+esc(x.source.category)+'</small></div><div class="decode-card cyan"><label>03 · 载体码 / 1 位</label><strong>'+esc(s.carrierCode)+' · '+esc(x.carrier.name)+'</strong><small>数据载体形式</small></div><div class="decode-card orange"><label>04 · 灾情码 / 6 位</label><strong>'+esc(s.disasterCode)+' · '+esc(x.disaster.indicator)+'</strong><small>'+esc(x.disaster.category)+' / '+esc(x.disaster.subcategory)+'</small></div></div>'}
function encodeCode(){return [$('#quick-region').value,$('#quick-time').value,$('#quick-source').value,$('#quick-carrier').value,$('#quick-disaster').value].join('')}
function renderQuickCode(){if(!$('#generated-code'))return;$('#generated-code').textContent=encodeCode();const f=new FormData($('#record-form'));$('#form-code-preview').textContent=[f.get('regionCode'),f.get('timestamp'),f.get('sourceCode'),f.get('carrierCode'),f.get('disasterCode')].join('')}
function openDrawer(id){const r=state.records.find(x=>x.recordId===id);if(!r)return;$('#drawer-title').textContent=r.title||r.eventName;$('#drawer-body').innerHTML='<div class="drawer-section"><h3>记录概览</h3><div class="detail-grid"><div><label>事件</label><strong>'+esc(r.eventName)+'</strong></div><div><label>状态</label><strong><span class="status '+esc(r.status)+'">'+esc(r.status)+'</span></strong></div><div><label>记录编号</label><strong>'+esc(r.recordId)+'</strong></div><div><label>更新时间</label><strong>'+esc(r.updatedAt||'')+'</strong></div></div></div><div class="drawer-section"><h3>一体化编码</h3><div class="region-code-box"><strong>'+esc(r.id)+'</strong><small>'+esc(r.sourceName)+' · '+esc(r.carrierName)+' · '+esc(r.disasterCategory)+' / '+esc(r.indicatorName)+'</small></div></div><div class="drawer-section"><h3>空间与指标</h3><div class="detail-grid"><div><label>行政区划</label><strong>'+esc([r.province,r.city,r.county].filter(Boolean).join(' · '))+'</strong></div><div><label>数值</label><strong>'+esc(r.value)+' '+esc(r.unit)+'</strong></div><div><label>严重程度</label><strong>'+esc(r.severity)+'</strong></div><div><label>上报时间</label><strong>'+esc(r.reportedAt)+'</strong></div></div></div><div class="drawer-section"><h3>原始摘要</h3><p class="muted" style="line-height:1.8">'+esc(r.content||'暂无摘要')+'</p></div>';$('#record-drawer').classList.add('open');$('#drawer-overlay').classList.add('open')}
function closeDrawer(){$('#record-drawer').classList.remove('open');$('#drawer-overlay').classList.remove('open')}
function navigate(view){$$('.nav-item').forEach(x=>x.classList.toggle('active',x.dataset.view===view));$$('.view').forEach(x=>x.classList.toggle('active',x.id==='view-'+view));const labels={dashboard:'总览驾驶舱',records:'灾情数据',ingest:'数据接入',decoder:'编码解码',regions:'行政区划',api:'开放接口',settings:'系统设置'};$('#crumb-current').textContent=labels[view]||view;window.scrollTo({top:0,behavior:'smooth'})}
function downloadCsv(){if(location.protocol!=='file:'){window.open('/api/export','_blank');return}const keys=['recordId','id','eventName','sourceName','carrierName','disasterCategory','indicatorName','province','city','county','value','unit','severity','status','reportedAt'];const csv='\ufeff'+[keys.join(','),...state.records.map(r=>keys.map(k=>'"'+String(r[k]||'').replace(/"/g,'""')+'"').join(','))].join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='mshd_records.csv';a.click()}
function parseCsv(text){const lines=text.trim().split(/\r?\n/),headers=lines.shift().split(',').map(x=>x.trim());return lines.map(line=>{const vals=line.split(',');const o={};headers.forEach((h,i)=>o[h]=vals[i]||'');return o})}
$$('.nav-item').forEach(x=>x.onclick=()=>navigate(x.dataset.view));$$('[data-view-jump]').forEach(x=>x.onclick=()=>navigate(x.dataset.viewJump));$('#refresh-btn').onclick=async()=>{await loadAll();toast('数据已刷新')};$('#export-btn').onclick=downloadCsv;$('#records-export-btn').onclick=downloadCsv;$('#drawer-close').onclick=closeDrawer;$('#drawer-overlay').onclick=closeDrawer;$('#decode-btn').onclick=renderDecode;$('#decode-input').onkeydown=e=>{if(e.key==='Enter')renderDecode()};['quick-region','quick-time','quick-source','quick-carrier','quick-disaster'].forEach(id=>$('#'+id).addEventListener('input',()=>$('#generated-code').textContent=encodeCode()));$('#copy-code').onclick=()=>navigator.clipboard&&navigator.clipboard.writeText($('#generated-code').textContent).then(()=>toast('编码已复制'));$('#record-search').oninput=filterRecords;$('#source-filter').onchange=filterRecords;$('#status-filter').onchange=filterRecords;$('#clear-filters').onclick=()=>{$('#record-search').value='';$('#source-filter').value='';$('#status-filter').value='';filterRecords()};function filterRecords(){const q=$('#record-search').value.toLowerCase(),s=$('#source-filter').value,t=$('#status-filter').value;renderRecords(state.records.filter(r=>(!q||JSON.stringify(r).toLowerCase().includes(q))&&(!s||r.sourceCategory===s)&&(!t||r.status===t)))}$('#global-search').onkeydown=e=>{if(e.key==='Enter'){const q=e.target.value.trim();if(q){navigate('records');$('#record-search').value=q;filterRecords()}}};$('#region-search').oninput=e=>{const q=e.target.value.toLowerCase();renderRegions(state.regions.filter(r=>JSON.stringify(r).toLowerCase().includes(q)))};$('#record-form').addEventListener('input',renderQuickCode);$('#record-form').onsubmit=async e=>{e.preventDefault();const p=Object.fromEntries(new FormData(e.target));p.value=Number(p.value||0);try{const item=await api('/api/records',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(p)});state.records=[...state.records.filter(x=>x.recordId!==item.recordId),item];state.summary=fallbackSummary();renderAll();toast('记录已校验并入库');navigate('records')}catch(err){const code=[p.regionCode,p.timestamp,p.sourceCode,p.carrierCode,p.disasterCode].join('');if(!/^\d{36}$/.test(code))toast('校验失败：请检查编码段');else{const item=Object.assign({},p,{id:code,recordId:'R-'+Date.now(),title:'新接入灾情',sourceName:'待映射',disasterCategory:'待映射',disasterSubcategory:'待映射',indicatorName:'待映射',status:'待核实',updatedAt:new Date().toISOString()});state.records.unshift(item);state.summary=fallbackSummary();renderAll();toast('已在本地演示模式保存');navigate('records')}}};$('#dropzone').onclick=()=>$('#file-input').click();$('#file-input').onchange=async e=>{const f=e.target.files[0];if(f){$('#batch-text').value=await f.text();toast('文件已载入，请确认后提交')}};$('#batch-submit').onclick=async()=>{let text=$('#batch-text').value.trim();if(!text){toast('请先上传或粘贴数据');return}let items;try{items=JSON.parse(text);if(!Array.isArray(items))items=items.items}catch(e){try{items=parseCsv(text)}catch(err){toast('报文格式不正确');return}}try{const res=await api('/api/ingest',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({items:items})});state.records=state.records.concat(res.items||[]);state.summary=fallbackSummary();renderAll();toast('批量接入 '+(res.accepted||items.length)+' 条')}catch(e){toast('批量接入失败，请检查 36 位编码字段')}};$('#try-api').onclick=async()=>{try{$('#api-response').textContent=JSON.stringify(await api('/api/summary'),null,2)}catch(e){$('#api-response').textContent=JSON.stringify(state.summary||fallbackSummary(),null,2)}};loadAll();

// Bind the secondary controls that are intentionally lightweight but still need feedback.
function bindSecondaryControls(){
  $$('.notification').forEach(btn=>btn.onclick=()=>toast('暂无未读通知'));
  $$('.segmented button').forEach(btn=>btn.onclick=()=>{
    $$('.segmented button').forEach(x=>x.classList.remove('selected')); btn.classList.add('selected');
    toast(btn.textContent.trim()==='记录量'?'已切换到记录量视图':'当前数据池暂未配置价值口径');
  });
  $$('.map-filter button').forEach(btn=>btn.onclick=()=>{
    $$('.map-filter button').forEach(x=>x.classList.remove('active')); btn.classList.add('active');
    toast('空间分布已筛选：'+btn.textContent.trim());
  });
  $$('.more-btn').forEach(btn=>btn.onclick=()=>toast('图表菜单已打开，可使用右上角导出功能')); 
  $$('.endpoint button').forEach(btn=>btn.onclick=()=>{
    const endpoint=btn.parentElement.querySelector('strong')?.textContent.trim()||'';
    const copy=()=>toast('接口地址已复制：'+endpoint);
    if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(endpoint).then(copy).catch(copy)}else{copy()}
  });
  $$('.setting-row button').forEach(btn=>btn.onclick=()=>{
    const row=btn.closest('.setting-row'); const label=row?.querySelector('strong')?.textContent||'配置项'; const current=row?.querySelector('b')?.textContent||'';
    const value=window.prompt('修改'+label,current);
    if(value!==null&&value.trim()&&row.querySelector('b')){row.querySelector('b').textContent=value.trim();toast(label+'已更新')}
  });
  $$('.toggle').forEach(btn=>btn.onclick=()=>{btn.classList.toggle('on');toast((btn.closest('.toggle-row')?.querySelector('strong')?.textContent||'规则')+(btn.classList.contains('on')?'已启用':'已停用'))});
}
bindSecondaryControls();

function renderSpatialMap(){
  const stage=document.querySelector('.map-stage');
  if(!stage)return;
  const coords={
    '新疆维吾尔自治区':[155,128],'甘肃省':[318,126],'青海省':[302,170],'四川省':[326,210],
    '云南省':[275,238],'河北省':[507,109],'北京市':[532,91],'西藏自治区':[250,230],
    '陕西省':[409,145],'山西省':[469,113],'河南省':[470,160],'湖北省':[450,195],
    '重庆市':[387,204],'贵州省':[356,237],'广西壮族自治区':[393,267],'广东省':[475,267],
    '浙江省':[554,218],'福建省':[527,253],'山东省':[555,135],'辽宁省':[574,80]
  };
  const rank={紧急:4,严重:3,一般:2,提示:1};
  const groups={};
  (state.records||[]).forEach(r=>{
    const p=r.province||'未标注地区';
    if(!groups[p])groups[p]={count:0,maxSeverity:0,records:[]};
    groups[p].count+=1; groups[p].maxSeverity=Math.max(groups[p].maxSeverity,rank[r.severity]||1); groups[p].records.push(r);
  });
  const colors={4:'#ed6b72',3:'#ef9a54',2:'#4d80ee',1:'#48b9bf'};
  const max=Math.max.apply(null,Object.keys(groups).map(p=>groups[p].count).concat([1]));
  const dots=Object.keys(groups).map((province,index)=>{
    const pos=coords[province]||[390+(index%5)*30,80+Math.floor(index/5)*30];
    const g=groups[province], radius=7+Math.min(g.count,6)*2, color=colors[g.maxSeverity]||'#4d80ee';
    return '<g class="map-point" data-province="'+esc(province)+'" tabindex="0"><circle cx="'+pos[0]+'" cy="'+pos[1]+'" r="'+(radius+7)+'" fill="'+color+'" opacity=".12"></circle><circle cx="'+pos[0]+'" cy="'+pos[1]+'" r="'+radius+'" fill="'+color+'" stroke="#fff" stroke-width="3"></circle><text x="'+(pos[0]+radius+6)+'" y="'+(pos[1]+4)+'">'+esc(province.replace('自治区','').replace('省','').replace('市',''))+'  '+g.count+'</text><title>'+esc(province)+'：'+g.count+' 条记录</title></g>';
  }).join('');
  const coverage=Object.keys(groups).length;
  stage.innerHTML='<svg class="china-map" viewBox="0 0 720 300" role="img" aria-label="灾情空间分布图"><defs><linearGradient id="landFill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dceaff"></stop><stop offset="1" stop-color="#bdd5f5"></stop></linearGradient><filter id="mapShadow"><feDropShadow dx="0" dy="6" stdDeviation="5" flood-color="#6b8fc5" flood-opacity=".18"></feDropShadow></filter></defs><rect width="720" height="300" fill="#f5f9ff"></rect><path d="M70 68 L110 40 L160 53 L198 32 L238 52 L285 38 L333 50 L370 42 L410 62 L463 66 L515 84 L560 100 L598 128 L630 143 L615 164 L645 188 L618 200 L622 232 L585 236 L560 257 L528 240 L505 254 L475 245 L451 267 L422 253 L394 262 L373 240 L343 250 L318 231 L278 243 L250 226 L217 235 L183 216 L156 222 L144 194 L115 185 L128 158 L102 143 L120 120 L88 111 L70 88 Z" fill="url(#landFill)" stroke="#9dbce9" stroke-width="2" filter="url(#mapShadow)"></path><path d="M120 120 L180 110 L240 125 L300 110 L365 125 L430 105 L500 118 M145 160 L220 150 L285 170 L350 155 L420 170 L500 155 L580 175 M180 205 L250 190 L320 210 L385 195 L450 215 L525 200" fill="none" stroke="#a9c5ed" stroke-width="1" opacity=".6"></path><path d="M215 55 L235 100 L220 145 L250 190 M300 50 L310 110 L300 170 L320 230 M400 65 L390 120 L420 175 L400 245 M500 82 L480 130 L510 180 L500 240" fill="none" stroke="#a9c5ed" stroke-width="1" opacity=".55"></path>'+dots+'</svg><div class="map-caption"><span>记录数量</span><i class="map-scale small"></i><i class="map-scale medium"></i><i class="map-scale large"></i><span>少</span><span>多</span><b>已聚合 '+coverage+' 个省份</b></div><div class="map-severity"><span><i style="background:#ed6b72"></i>紧急</span><span><i style="background:#ef9a54"></i>严重</span><span><i style="background:#4d80ee"></i>一般</span><span><i style="background:#48b9bf"></i>提示</span></div>';
  $$('.map-point').forEach(point=>point.onclick=()=>{
    const province=point.dataset.province;
    navigate('records'); $('#record-search').value=province; filterRecords(); toast('已定位到：'+province);
  });
}
const originalRenderAllWithMap=renderAll;
renderAll=function(){originalRenderAllWithMap();renderSpatialMap()};
setTimeout(renderSpatialMap,500);

state.geo=[];
function severityForProvince(name){
  const rank={紧急:4,严重:3,一般:2,提示:1};
  let max=0,count=0;
  (state.records||[]).forEach(r=>{
    if((r.province||'').trim()===name.trim()){count++;max=Math.max(max,rank[r.severity]||1)}
  });
  return {level:max,count};
}
function projectPoint(pt){
  const lon=Number(pt[0]),lat=Number(pt[1]);
  return [35+(lon-73)*10.5, 285-(lat-18)*7.35];
}
function polygonPath(poly){
  return poly.map((ring)=>ring.map((pt,i)=>{const p=projectPoint(pt);return (i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)}).join(' ')+'Z').join(' ');
}
function featurePath(geometry){
  if(!geometry)return '';
  if(geometry.type==='Polygon')return polygonPath(geometry.coordinates);
  if(geometry.type==='MultiPolygon')return geometry.coordinates.map(polygonPath).join(' ');
  return '';
}
function renderSpatialMap(){
  const stage=document.querySelector('.map-stage'); if(!stage)return;
  const rankColors={0:'#e8eff8',1:'#b8d8f2',2:'#6fa9e8',3:'#f2a154',4:'#e55361'};
  const rankNames={0:'暂无数据',1:'提示',2:'一般',3:'严重',4:'紧急'};
  if(!state.geo||!state.geo.length){stage.innerHTML='<div class="map-loading">全国省级地图加载中…</div>';return}
  const paths=state.geo.map((feature,index)=>{
    const name=(feature.properties&&feature.properties.name)||'未知地区';
    const info=severityForProvince(name); const color=rankColors[info.level]||rankColors[0];
    return '<path class="province-region level-'+info.level+'" data-province="'+esc(name)+'" d="'+featurePath(feature.geometry)+'" fill="'+color+'" stroke="#ffffff" stroke-width="0.8"><title>'+esc(name)+' · '+rankNames[info.level]+' · '+info.count+' 条记录</title></path>';
  }).join('');
  const active=Object.keys(state.records.reduce((a,r)=>{a[r.province]=1;return a},{})).length;
  stage.innerHTML='<svg class="china-map choropleth-map" viewBox="0 0 720 300" role="img" aria-label="全国省级灾情紧急程度分布图"><rect width="720" height="300" fill="#f6f9fd"></rect><g class="province-layer">'+paths+'</g></svg><div class="map-caption"><span>灾情记录</span><i class="map-scale small"></i><i class="map-scale medium"></i><i class="map-scale large"></i><span>少</span><span>多</span><b>全国省级 · 已标注 '+active+' 个省份</b></div><div class="map-severity"><span><i style="background:#e8eff8"></i>暂无数据</span><span><i style="background:#b8d8f2"></i>提示</span><span><i style="background:#6fa9e8"></i>一般</span><span><i style="background:#f2a154"></i>严重</span><span><i style="background:#e55361"></i>紧急</span></div>';
  $$('.province-region').forEach(region=>{
    region.onclick=()=>{const province=region.dataset.province;navigate('records');$('#record-search').value=province;filterRecords();toast('已定位到：'+province)};
    region.onmouseenter=()=>region.classList.add('hovered'); region.onmouseleave=()=>region.classList.remove('hovered');
  });
}
fetch('/data/china-provinces.json').then(r=>r.json()).then(d=>{state.geo=d.features||[];renderSpatialMap()}).catch(()=>{});

const NOTICE_READ_KEY='mshd_notice_read_ids';
function readNoticeIds(){try{return new Set(JSON.parse(localStorage.getItem(NOTICE_READ_KEY)||'[]'))}catch(e){return new Set()}}
function saveNoticeIds(ids){try{localStorage.setItem(NOTICE_READ_KEY,JSON.stringify(Array.from(ids)))}catch(e){}}
function noticeId(record){return 'record:'+String(record.recordId||record.id||'')}
function makeNotice(record,unread){return {id:noticeId(record),recordId:record.recordId||'',title:'获取到新的灾情信息',body:'已发送至通知区：'+[record.province,record.city,record.title||record.indicatorName].filter(Boolean).join(' · '),time:record.updatedAt||record.reportedAt||'刚刚',unread:unread!==false}}
function seedNotices(){const read=readNoticeIds();state.notifications=(state.records||[]).filter(r=>r.status!=='已归档'&&r.status!=='已关闭').slice(0,5).map(r=>makeNotice(r,!read.has(noticeId(r))))}
function addNotice(record){if(!record)return;if(!state.notifications)state.notifications=[];const id=noticeId(record);if(state.notifications.some(n=>n.id===id))return;state.notifications.unshift(makeNotice(record,true));renderNotifications()}
function markNoticeRead(id){if(!state.notifications)return;const read=readNoticeIds();const item=state.notifications.find(n=>n.id===id);if(item){item.unread=false;read.add(id);saveNoticeIds(read)}}
function renderNotifications(){const btn=$('#notification-btn'),panel=$('#notification-panel'),list=$('#notification-list');if(!btn||!panel||!list)return;const items=state.notifications||[],unread=items.filter(n=>n.unread).length;btn.classList.toggle('has-unread',unread>0);$('#notification-summary').textContent=unread?unread+' 条未读通知':'暂无未读通知';list.innerHTML=items.length?items.map(n=>'<div class="notification-item '+(n.unread?'unread':'read')+'" data-notice="'+esc(n.id)+'" data-record="'+esc(n.recordId)+'"><span class="notice-dot"></span><div><strong>'+esc(n.title)+'</strong><p>'+esc(n.body)+'</p><time>'+esc(String(n.time).replace('T',' ').slice(0,16))+'</time></div></div>').join(''):'<div class="notification-empty"><b>♢</b>当前没有通知</div>';
  $$('.notification-item').forEach(item=>item.onclick=()=>{markNoticeRead(item.dataset.notice);renderNotifications();$('#notification-panel').classList.remove('open');$('#notification-btn').setAttribute('aria-expanded','false');if(item.dataset.record)openDrawer(item.dataset.record)})
}
function toggleNotifications(){const panel=$('#notification-panel'),btn=$('#notification-btn');if(!panel||!btn)return;const open=!panel.classList.contains('open');panel.classList.toggle('open',open);panel.setAttribute('aria-hidden',String(!open));btn.setAttribute('aria-expanded',String(open));if(open)renderNotifications()}
function markAllNotificationsRead(){const read=readNoticeIds();(state.notifications||[]).forEach(n=>{n.unread=false;read.add(n.id)});saveNoticeIds(read);renderNotifications();toast('通知已全部标记为已读')}
if($('#notification-btn')){$('#notification-btn').onclick=toggleNotifications;$('#mark-notifications-read').onclick=markAllNotificationsRead;document.addEventListener('click',e=>{const panel=$('#notification-panel'),btn=$('#notification-btn');if(panel&&panel.classList.contains('open')&&!panel.contains(e.target)&&!btn.contains(e.target)){panel.classList.remove('open');panel.setAttribute('aria-hidden','true');btn.setAttribute('aria-expanded','false')}})}
const originalLoadAllWithNotice=loadAll;
loadAll=async function(){const previous=new Set((state.records||[]).map(r=>noticeId(r)));await originalLoadAllWithNotice();if(!state.notifications){seedNotices()}else{(state.records||[]).filter(r=>!previous.has(noticeId(r))).forEach(addNotice)}renderNotifications()};
const originalRecordSubmitWithNotice=$('#record-form')&&$('#record-form').onsubmit;
if(originalRecordSubmitWithNotice){$('#record-form').onsubmit=async function(e){const before=new Set((state.records||[]).map(r=>noticeId(r)));await originalRecordSubmitWithNotice.call(this,e);(state.records||[]).filter(r=>!before.has(noticeId(r))).forEach(addNotice);renderNotifications()}}
const originalBatchClickWithNotice=$('#batch-submit')&&$('#batch-submit').onclick;
if(originalBatchClickWithNotice){$('#batch-submit').onclick=async function(e){const before=new Set((state.records||[]).map(r=>noticeId(r)));await originalBatchClickWithNotice.call(this,e);(state.records||[]).filter(r=>!before.has(noticeId(r))).forEach(addNotice);renderNotifications()}}
setTimeout(()=>{if(!state.notifications){seedNotices();renderNotifications()}},900);

let realtimeCursor=new Date().toISOString();
let realtimeTimer=null;
function mergeRealtimeItems(items){
  const existing=new Map((state.records||[]).map(r=>[noticeId(r),r]));
  const added=[];
  (items||[]).forEach(item=>{const key=noticeId(item);if(!existing.has(key))added.push(item);existing.set(key,item)});
  state.records=Array.from(existing.values());
  if(added.length){state.summary=fallbackSummary();renderAll();added.forEach(addNotice);toast('获取到 '+added.length+' 条新的灾情信息，已发送至通知区')}
  return added.length;
}
async function pollRealtime(){
  try{
    const result=await api('/api/records?since='+encodeURIComponent(realtimeCursor));
    const incoming=result.items||[];
    mergeRealtimeItems(incoming);
    realtimeCursor=result.lastUpdatedAt||new Date().toISOString();
    if($('#last-sync'))$('#last-sync').textContent='刚刚同步';
  }catch(e){if($('#last-sync'))$('#last-sync').textContent='连接重试中'}
}
function startRealtime(){if(realtimeTimer)return;realtimeTimer=setInterval(pollRealtime,15000);setTimeout(pollRealtime,4000)}
startRealtime();

/* Spatial analysis: hierarchical drill-down, time filtering, point overlay and rankings. */
const spatialState={severity:'all',disaster:'',source:'',level:'province',start:'',end:'',focusProvince:'',layers:{regions:true,points:true,heat:false}};
const SPATIAL_CENTERS={
  '新疆维吾尔自治区':[85,42],'西藏自治区':[89,31],'青海省':[96,36],'甘肃省':[103,38],'宁夏回族自治区':[106,37],
  '内蒙古自治区':[111,44],'黑龙江省':[127,47],'吉林省':[126,44],'辽宁省':[123,42],'河北省':[115,39],'北京市':[116.4,39.9],
  '天津市':[117.2,39.1],'山西省':[112.5,37.8],'陕西省':[108.9,35.2],'河南省':[113.5,34.5],'山东省':[118.2,36.4],
  '江苏省':[119.5,32.9],'安徽省':[117.2,31.8],'湖北省':[112.2,30.9],'湖南省':[112,27.7],'四川省':[102.7,30.7],
  '重庆市':[107.8,29.6],'贵州省':[106.7,26.8],'云南省':[101.5,24.5],'广西壮族自治区':[108.3,23.8],'广东省':[113.3,23.1],
  '海南省':[109.8,19.2],'福建省':[118.1,26.1],'江西省':[115.9,27.6],'浙江省':[120.5,29.3],'上海市':[121.5,31.2],
  '香港特别行政区':[114.1,22.3],'澳门特别行政区':[113.5,22.2],'台湾省':[121,23.7]
};
const SPATIAL_RANK={紧急:4,严重:3,一般:2,提示:1};
const SPATIAL_COLORS={0:'#e8eff8',1:'#b8d8f2',2:'#6fa9e8',3:'#f2a154',4:'#e55361'};
const SPATIAL_NAMES={0:'暂无数据',1:'提示',2:'一般',3:'严重',4:'紧急'};
const SPATIAL_LEVEL_NAMES={province:'省级面',city:'城市点位',county:'区县点位'};
function spatialHash(value){let hash=0;const text=String(value||'');for(let i=0;i<text.length;i++)hash=(hash*31+text.charCodeAt(i))>>>0;return hash}
function spatialRecordTime(record){const value=record.reportedAt||record.updatedAt||'';const date=new Date(String(value).replace(' ','T'));return Number.isNaN(date.getTime())?null:date}
function spatialFilteredRecords(){
  const start=spatialState.start?new Date(spatialState.start+'T00:00:00'):null;
  const end=spatialState.end?new Date(spatialState.end+'T23:59:59.999'):null;
  return (state.records||[]).filter(r=>{
    if(spatialState.severity!=='all'&&r.severity!==spatialState.severity)return false;
    if(spatialState.disaster&&r.disasterCategory!==spatialState.disaster)return false;
    if(spatialState.source&&r.sourceCategory!==spatialState.source)return false;
    if(spatialState.focusProvince&&r.province!==spatialState.focusProvince)return false;
    const date=spatialRecordTime(r);if(start&&(!date||date<start))return false;if(end&&(!date||date>end))return false;
    return true;
  });
}
function spatialPoint(record,index){
  const rawLat=Number(record.lat),rawLng=Number(record.lng),hasCoordinates=record.lat!==null&&record.lng!==null&&record.lat!==''&&record.lng!==''&&Number.isFinite(rawLat)&&Number.isFinite(rawLng);
  let base=hasCoordinates?[rawLng,rawLat]:SPATIAL_CENTERS[record.province];
  if(!base)return null;
  let estimated=!hasCoordinates;
  const scope=spatialState.level==='city'?(record.city||record.province):spatialState.level==='county'?(record.county||record.city||record.province):record.recordId||index;
  if(estimated){
    const anchor=spatialHash(scope),detail=spatialHash(record.recordId||record.id||index);
    const scale=spatialState.level==='city'?.62:spatialState.level==='county'?1.05:.16;
    const yScale=spatialState.level==='city'?.42:spatialState.level==='county'?.72:.10;
    base=[base[0]+((anchor%201)-100)/100*scale,base[1]+(((Math.floor(anchor/201)%201)-100)/100*yScale)];
    if(spatialState.level==='province')base=[base[0]+((detail%11)-5)*.16,base[1]+((Math.floor(detail/11)%11)-5)*.10];
    else base=[base[0]+((detail%9)-4)*.07,base[1]+((Math.floor(detail/9)%9)-4)*.05];
  }
  return {x:35+(base[0]-73)*10.5,y:285-(base[1]-18)*7.35,estimated};
}
function spatialRegionInfo(records,name){let count=0,max=0;records.forEach(r=>{if((r.province||'').trim()===name.trim()){count++;max=Math.max(max,SPATIAL_RANK[r.severity]||1)}});return {count,level:max}}
function fillSpatialFilters(){
  const disaster=$('#map-disaster-filter'),source=$('#map-source-filter');if(!disaster||!source)return;
  const disasters=Array.from(new Set((state.records||[]).map(r=>r.disasterCategory).filter(Boolean))).sort();
  const sources=Array.from(new Set((state.records||[]).map(r=>r.sourceCategory).filter(Boolean))).sort();
  disaster.innerHTML='<option value="">全部类型</option>'+disasters.map(x=>'<option value="'+esc(x)+'">'+esc(x)+'</option>').join('');
  source.innerHTML='<option value="">全部来源</option>'+sources.map(x=>'<option value="'+esc(x)+'">'+esc(x)+'</option>').join('');
  disaster.value=spatialState.disaster;source.value=spatialState.source;
}
function spatialInsights(records){
  const insight=$('#spatial-insights'),ranking=$('#spatial-ranking');if(!insight||!ranking)return;
  const high=records.filter(r=>(SPATIAL_RANK[r.severity]||0)>=3).length;
  const places=new Set(records.map(r=>spatialState.level==='city'?r.city:spatialState.level==='county'?r.county||r.city:r.province).filter(Boolean));
  const types={};records.forEach(r=>{const key=r.disasterCategory||'其他';types[key]=(types[key]||0)+1});const topType=Object.entries(types).sort((a,b)=>b[1]-a[1])[0];
  const placeLabel=spatialState.level==='city'?'影响城市':spatialState.level==='county'?'影响区县':'影响省份';
  const cards=[['空间记录',records.length],['高等级预警',high],[placeLabel,places.size],['主要灾害',topType?topType[0]:'暂无']];
  insight.innerHTML=cards.map(x=>'<div><span>'+esc(x[0])+'</span><strong>'+esc(String(x[1]))+'</strong></div>').join('');
  const field=spatialState.level==='city'?'city':spatialState.level==='county'?'county':'province',groups={};records.forEach(r=>{const key=r[field]||((field==='county'&&r.city)||'未标注');if(key)groups[key]=(groups[key]||0)+1});
  const top=Object.entries(groups).sort((a,b)=>b[1]-a[1]).slice(0,7);
  ranking.innerHTML=top.length?'<span class="spatial-rank-label">'+esc(placeLabel)+'排行</span>'+top.map(x=>'<button class="spatial-rank-item" data-spatial-place="'+esc(x[0])+'">'+esc(x[0].replace('自治区','').replace('省','').replace('市',''))+' <b>'+x[1]+'</b></button>').join(''):'<span class="spatial-rank-label">当前筛选暂无空间记录</span>';
  $$('.spatial-rank-item').forEach(item=>item.onclick=()=>{navigate('records');$('#record-search').value=item.dataset.spatialPlace;filterRecords()});
}
function spatialMapPointMarkup(record,index){
  const point=spatialPoint(record,index);if(!point)return '';
  const level=SPATIAL_RANK[record.severity]||1,color=SPATIAL_COLORS[level]||SPATIAL_COLORS[1],radius=record.severity==='紧急'?5.5:4.2;
  const label=[record.province,record.city,record.county,record.title||record.indicatorName].filter(Boolean).join(' · '),position=point.estimated?'估算位置':'原始坐标';
  return '<g class="spatial-point '+(point.estimated?'estimated':'')+'" data-record="'+esc(record.recordId||'')+'" tabindex="0"><circle cx="'+point.x.toFixed(1)+'" cy="'+point.y.toFixed(1)+'" r="'+(radius+5)+'" fill="'+color+'" opacity=".12"></circle><circle cx="'+point.x.toFixed(1)+'" cy="'+point.y.toFixed(1)+'" r="'+radius+'" fill="'+color+'" stroke="#fff" stroke-width="1.6"></circle><title>'+esc(label)+' · '+esc(record.severity||'一般')+' · '+position+'</title></g>';
}
function renderSpatialMap(){
  const stage=$('#spatial-map-stage')||document.querySelector('.map-stage');if(!stage)return;
  fillSpatialFilters();const records=spatialFilteredRecords(),level=spatialState.level;
  const regionPaths=(state.geo||[]).map(feature=>{
    const name=(feature.properties&&feature.properties.name)||'未知地区',info=spatialRegionInfo(records,name),visible=spatialState.layers.regions;
    const fill=level==='province'?(SPATIAL_COLORS[info.level]||SPATIAL_COLORS[0]):'#dfe8f5',opacity=level==='province'?'1':'.42';
    return '<path class="province-region level-'+info.level+'" data-province="'+esc(name)+'" d="'+featurePath(feature.geometry)+'" fill="'+fill+'" opacity="'+(visible?opacity:'0')+'" stroke="#ffffff" stroke-width="0.8"><title>'+esc(name)+' · '+(level==='province'?esc(SPATIAL_NAMES[info.level]):'边界参考')+' · '+info.count+' 条记录</title></path>';
  }).join('');
  const points=spatialState.layers.points?records.map((r,i)=>spatialMapPointMarkup(r,i)).join(''):'';
  const heat=spatialState.layers.heat?records.map((r,i)=>{const point=spatialPoint(r,i);if(!point)return '';const color=SPATIAL_COLORS[SPATIAL_RANK[r.severity]||1];return '<circle class="spatial-heat" cx="'+point.x.toFixed(1)+'" cy="'+point.y.toFixed(1)+'" r="'+(level==='province'?18:15)+'" fill="'+color+'" opacity=".10"></circle>'}).join(''):'';
  const active=new Set(records.map(r=>r.province).filter(Boolean)).size,scope=spatialState.focusProvince||'全国';
  stage.innerHTML='<svg class="china-map choropleth-map" viewBox="0 0 720 300" role="img" aria-label="全国灾情空间分析图"><rect width="720" height="300" fill="#f6f9fd"></rect><g class="province-layer">'+regionPaths+'</g><g class="spatial-heat-layer">'+heat+'</g><g class="spatial-points-layer">'+points+'</g></svg><div class="map-caption"><span>'+esc(SPATIAL_LEVEL_NAMES[level])+' · 当前筛选 '+records.length+' 条</span><span class="map-estimated-key">虚线点=估算位置</span><b>'+esc(scope)+' · '+active+' 个省份</b></div><div class="map-severity"><span><i style="background:#e8eff8"></i>暂无</span><span><i style="background:#b8d8f2"></i>提示</span><span><i style="background:#6fa9e8"></i>一般</span><span><i style="background:#f2a154"></i>严重</span><span><i style="background:#e55361"></i>紧急</span></div>';
  const breadcrumb=$('#spatial-breadcrumb');if(breadcrumb)breadcrumb.textContent=scope+' / '+SPATIAL_LEVEL_NAMES[level];
  const back=$('#spatial-back');if(back)back.disabled=!spatialState.focusProvince;
  const timeLabel=$('#spatial-time-label');if(timeLabel){timeLabel.textContent=spatialState.start||spatialState.end?((spatialState.start||'起始不限')+' 至 '+(spatialState.end||'结束不限')):'全部时间'}
  $$('.province-region').forEach(region=>{region.onclick=()=>{const province=region.dataset.province;if(level==='province'&&spatialRegionInfo(records,province).count){spatialState.focusProvince=province;spatialState.level='city';const select=$('#map-level');if(select)select.value='city';renderSpatialMap();toast('已下钻到 '+province+'，显示城市点位')}else if(level!=='province'){spatialState.focusProvince=province;renderSpatialMap()}};region.onmouseenter=()=>region.classList.add('hovered');region.onmouseleave=()=>region.classList.remove('hovered')});
  $$('.spatial-point').forEach(point=>{const open=()=>{const record=(state.records||[]).find(r=>(r.recordId||'')===point.dataset.record);if(record)openDrawer(record.recordId)};point.onclick=open;point.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')open()}});
  spatialInsights(records);
}
function exportSpatialRecords(){const records=spatialFilteredRecords();if(!records.length){toast('当前筛选没有可导出的记录');return}const fields=['recordId','eventName','province','city','county','disasterCategory','indicatorName','sourceCategory','severity','value','unit','reportedAt','updatedAt'];const csv='\ufeff'+[fields.join(','),...records.map(r=>fields.map(k=>'"'+String(r[k]??'').replace(/"/g,'""')+'"').join(','))].join('\n');const blob=new Blob([csv],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='mshd_spatial_filtered.csv';a.click();URL.revokeObjectURL(url);toast('已导出 '+records.length+' 条空间记录')}
function bindSpatialControls(){
  $$('.map-filter [data-map-severity]').forEach(btn=>btn.onclick=()=>{$$('.map-filter [data-map-severity]').forEach(x=>x.classList.remove('active'));btn.classList.add('active');spatialState.severity=btn.dataset.mapSeverity;renderSpatialMap()});
  const level=$('#map-level'),disaster=$('#map-disaster-filter'),source=$('#map-source-filter'),start=$('#map-start-date'),end=$('#map-end-date');
  if(level)level.onchange=()=>{spatialState.level=level.value;if(spatialState.level==='province')spatialState.focusProvince='';renderSpatialMap()};
  if(disaster)disaster.onchange=()=>{spatialState.disaster=disaster.value;renderSpatialMap()};if(source)source.onchange=()=>{spatialState.source=source.value;renderSpatialMap()};
  if(start)start.onchange=()=>{spatialState.start=start.value;renderSpatialMap()};if(end)end.onchange=()=>{spatialState.end=end.value;renderSpatialMap()};
  $$('[data-map-layer]').forEach(btn=>btn.onclick=()=>{const key=btn.dataset.mapLayer;spatialState.layers[key]=!spatialState.layers[key];btn.classList.toggle('active',spatialState.layers[key]);renderSpatialMap()});
  const clearTime=$('#map-clear-time');if(clearTime)clearTime.onclick=()=>{spatialState.start='';spatialState.end='';if(start)start.value='';if(end)end.value='';renderSpatialMap()};
  const back=$('#spatial-back');if(back)back.onclick=()=>{spatialState.focusProvince='';spatialState.level='province';if(level)level.value='province';renderSpatialMap();toast('已返回全国视图')};
  const exportButton=$('#map-export');if(exportButton)exportButton.onclick=exportSpatialRecords;
  const reset=$('#map-reset');if(reset)reset.onclick=()=>{spatialState.severity='all';spatialState.disaster='';spatialState.source='';spatialState.level='province';spatialState.start='';spatialState.end='';spatialState.focusProvince='';spatialState.layers={regions:true,points:true,heat:false};$$('.map-filter [data-map-severity]').forEach(x=>x.classList.toggle('active',x.dataset.mapSeverity==='all'));$$('[data-map-layer]').forEach(x=>x.classList.toggle('active',x.dataset.mapLayer==='regions'||x.dataset.mapLayer==='points'));if(level)level.value='province';if(start)start.value='';if(end)end.value='';renderSpatialMap();toast('地图筛选已重置')};
}
bindSpatialControls();
const renderAllWithSpatial=renderAll;renderAll=function(){renderAllWithSpatial();renderSpatialMap()};
setTimeout(()=>{bindSpatialControls();renderSpatialMap()},600);
