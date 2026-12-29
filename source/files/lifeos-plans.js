(() => {
  'use strict'
  const tools = {
    'reading-calendar': (s,e,d,b)=>{if(e<s||b>=d)throw Error("末页不能小于起点，至少留一个阅读日。");let n=e-s+1,k=Math.min(n,d-b),q=Math.floor(n/k),r=n%k,p=s;return ['共 '+n+' 页，安排 '+k+' 个阅读日',...Array.from({length:k},(_,i)=>{let a=p;p+=q+(i<r?1:0);return '- [ ] 第 '+(i+1)+' 次阅读，第 '+a+'–'+(p-1)+' 页'})]},
    'booklet-layout': n=>{let m=Math.ceil(n/4)*4,f=x=>x>n?'空白('+x+')':x;return ['共 '+m/4+' 张纸，补 '+(m-n)+' 页','| 从外到内 | 正面左 / 右 | 反面左 / 右 |','|---|---|---|',...Array.from({length:m/4},(_,i)=>'| '+(i+1)+' | '+f(m-2*i)+' / '+f(1+2*i)+' | '+f(2+2*i)+' / '+f(m-1-2*i)+' |'),'- [ ] 对折样张，按顺序翻一遍']},
    'metro-departure': (h,m,w,t,b)=>{let end=h*60+m,leave=end-w-t-b,f=n=>{let v=(n+1440)%1440;return (n<0?'前一天 ':'')+String(Math.floor(v/60)).padStart(2,'0')+':'+String(v%60).padStart(2,'0')};return ['出门时间 '+f(leave),'步行结束 '+f(leave+w),'目标到达 '+f(end),'全程预算 '+(w+t+b)+' 分钟','- [ ] 查首班车和实际换乘时间']},
    'pour-over': (g,r,a,b)=>{if(a+b>=100)throw Error('前两段合计必须小于 100%。');let w=g*r,n=Math.round(w*a/100),m=Math.round(w*(a+b)/100);return ['总注水 '+w+' 克，累计读数取整到克','- [ ] 第一段至 '+n+' 克','- [ ] 第二段至 '+m+' 克，新增 '+(m-n)+' 克','- [ ] 第三段至 '+w+' 克，新增 '+(w-m)+' 克','品尝记录：____']},
    'fabric-grid': (w,h,x,y,s)=>{let a=x+2*s,b=y+2*s;function grid(u,v){let c=Math.floor(w/u),r=Math.floor(h/v);return c+' 列 × '+r+' 行，共 '+c*r+' 片，够做 '+Math.floor(c*r/2)+' 个袋子'}return ['裁片 '+a+' × '+b+' 厘米','正排 '+grid(a,b),'旋转 '+grid(b,a),'- [ ] 确认花纹方向，再用纸样试摆']},
    'piano-practice': (a,b,s)=>{if(b<a)throw Error('目标速度不能低于起始速度。');let n=Math.ceil((b-a)/s)+1;return ['共 '+n+' 档，片段 ____ 小节',...Array.from({length:n},(_,i)=>'- [ ] '+Math.min(b,a+i*s)+' BPM · 连续三遍稳定 · 卡点 ____'),'下次从 ____ BPM 开始']},
    'round-robin': n=>{let a=Array.from({length:n},(_,i)=>i+1);if(n%2)a.push(0);let out=[n*(n-1)/2+' matches in '+(a.length-1)+' rounds'];for(let i=1;i<a.length;i++){out.push('## Round '+i);for(let j=0;j<a.length/2;j++){let x=a[j],y=a[a.length-1-j];out.push(x*y?'- [ ] Team '+x+' vs Team '+y:'Bye for Team '+(x+y))}a.splice(1,0,a.pop())}return out},
    'time-lapse': (d,f,s)=>{let n=d*f,t=(n-1)*s;return [n+' frames, '+(n-1)+' intervals','Last frame starts after '+Math.floor(t/60)+' min '+t%60+' sec','- [ ] Check a short sequence for dropped shots','- [ ] Record first and last file numbers','Actual usable frames ____']},
    'audio-card': (r,b,c,m,g)=>{if(![16,24,32].includes(b))throw Error('Select 16, 24 or 32 bits.');let rate=r*b*c/8,size=rate*m*60;return [rate+' bytes per second',(size/1e9).toFixed(4)+' GB of audio',size<g*1e9?'Payload fits before overhead.':'No room for payload plus overhead.','- [ ] Verify format and remaining time on the recorder']},
    'print-run': (n,d,a,k,c,q)=>{if(d>n)throw Error('Damage cannot exceed the delivery.');let p=n-d-a-k*c;return ['Usable copies '+(n-d),'Set aside '+(a+k*c)+' copies',p<0?'Reserve commitments short by '+(-p):'Available for readers '+p,'Requests unfilled '+Math.max(0,q-Math.max(0,p)),'Unallocated stock '+Math.max(0,p-q),'- [ ] Check requests against the contributor list']},
    'pair-review': (n,t)=>[2*n+' reviews, '+2*t+' minutes per writer',...Array.from({length:n},(_,i)=>'## Draft '+(i+1)+'\n- [ ] Reader '+((i+1)%n+1)+'\n- [ ] Reader '+((i+2)%n+1))]
  }
  for (const card of document.querySelectorAll('[data-lifeos-tool]')) {
    const slug = card.dataset.lifeosTool
    const zh = card.lang === 'zh-CN'
    const inputs = Array.from(card.querySelectorAll('input'))
    const result = card.querySelector('textarea')
    const status = card.querySelector('[role=status]')
    const download = card.querySelector('button')
    const update = () => {
      try {
        const numbers = inputs.map(field => {
          if (!field.validity.valid || !Number.isSafeInteger(field.valueAsNumber)) {
            throw Error(field.dataset.label + (zh ? ' 请填整数，范围 ' : ' must be a whole number in ') + field.min + '–' + field.max)
          }
          return field.valueAsNumber
        })
        const rows = tools[slug](...numbers)
        const first = rows.shift()
        const given = inputs.map((f,i) => '- ' + f.dataset.label + ' · ' + numbers[i])
        result.value = ['# ' + card.dataset.title, '', first, '', ...given, '', ...rows, ''].join('\n')
        status.textContent = first
        download.disabled = false
      } catch (error) {
        status.textContent = error.message
        result.value = ''
        download.disabled = true
      }
    }
    card.addEventListener('input', update)
    card.querySelector('[data-reset]').addEventListener('click', () => {
      inputs.forEach(f => { f.value = f.defaultValue })
      update()
    })
    download.addEventListener('click', () => {
      update()
      if (download.disabled) return
      const link = document.createElement('a')
      const url = URL.createObjectURL(new Blob([result.value], {type:'text/markdown;charset=utf-8'}))
      link.href = url
      link.download = slug + '.md'
      document.body.appendChild(link)
      link.click()
      link.remove()
      setTimeout(() => URL.revokeObjectURL(url), 30000)
    })
    update()
  }
})()
