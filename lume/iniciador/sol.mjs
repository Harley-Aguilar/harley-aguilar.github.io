import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'

// Só modelos que a instalação anuncia como disponíveis para o usuário.
export function choose(models) {
 const weights=['instant','none','minimal','low','medium','high','xhigh','max','ultra']
 const choices=[]
 for (const m of models) {
  if(m.visibility!=='list'|| !/^gpt-\d+(?:\.\d+)?-sol(?:-instant)?$/.test(m.slug))continue
  const levels=(m.supported_reasoning_levels||[]).map(l=>l.effort)
  const instant=m.slug.endsWith('-instant')
  const effort=weights.find(w=>levels.includes(w))
  if(!effort&&!instant)continue
  choices.push({model:m.slug,effort,score:instant?-1:weights.indexOf(effort),preferred:/^gpt-6\.2-sol/.test(m.slug)})
 }
 choices.sort((a,b)=>Number(b.preferred&&b.score<=0)-Number(a.preferred&&a.score<=0)||a.score-b.score||Number(b.preferred)-Number(a.preferred)||b.model.localeCompare(a.model,'en',{numeric:true}))
 const pick=choices[0]
 if(!pick)throw Error('Nenhum Sol disponível. Atualize a lista de modelos no Codex e tente novamente.')
 return {model:pick.model,effort:pick.effort,label:pick.model+(pick.effort?' · '+pick.effort:'')}
}
export function selected(){
 const cache=path.join(process.env.CODEX_HOME||path.join(os.homedir(),'.codex'),'models_cache.json')
 let list
 try{list=JSON.parse(fs.readFileSync(cache,'utf8')).models}
 catch{throw Error('Abra o Codex com o ChatGPT e atualize o catálogo de modelos.')}
 return choose(list||[])
}
export function flags(pick){
 return ['--model',pick.model,...(pick.effort?['-c','model_reasoning_effort="'+pick.effort+'"']:[])]
}
