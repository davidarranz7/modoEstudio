import type {Question} from './questions';

export interface SolutionLine {label:string; text:string;}
export interface SolutionBlock {heading:string; list:boolean; lines:SolutionLine[]; code?:string; language?:string;}
export interface InlinePart {kind:'text'|'strong'|'code'; text:string;}

/** A small text-only format: markup becomes Angular elements, never executable HTML. */
export function inlineParts(text:string):InlinePart[]{
  const parts:InlinePart[]=[];
  const markers=/\*\*([^*\n]+)\*\*|`([^`\n]+)`/g;
  let cursor=0;
  for(const match of text.matchAll(markers)){
    const index=match.index!;
    if(index>cursor)parts.push({kind:'text',text:text.slice(cursor,index)});
    parts.push({kind:match[1]===undefined?'code':'strong',text:match[1]??match[2]});
    cursor=index+match[0].length;
  }
  if(cursor<text.length)parts.push({kind:'text',text:text.slice(cursor)});
  return parts;
}

export function solutionBlocks(text:string):SolutionBlock[]{
  const line=(value:string):SolutionLine=>{
    const match=/^([^:\n]{1,55}):\s+(.+)$/.exec(value);
    return match&&!/^[0-9]|[<>;=]/.test(match[1])?{label:match[1]+':',text:match[2]}:{label:'',text:value};
  };
  const paragraphs=(value:string):SolutionBlock[]=>value.trim().split(/\n\s*\n/).filter(Boolean).map(paragraph=>{
    const lines=paragraph.split('\n').map(v=>v.trim()).filter(Boolean);
    const listStart=lines.findIndex(v=>/^(?:• |[-*] )/.test(v));
    const list=listStart===0||listStart===1&&lines.slice(1).every(v=>/^(?:• |[-*] )/.test(v));
    const heading=list&&listStart===1?lines.shift()!:'';
    return {heading,list,lines:lines.map(v=>line(list?v.replace(/^(?:•|[-*])\s+/,''):v))};
  });
  const blocks:SolutionBlock[]=[];
  let cursor=0;
  for(const match of text.matchAll(/```([\w.+-]*)\n([\s\S]*?)```/g)){
    blocks.push(...paragraphs(text.slice(cursor,match.index)));
    blocks.push({heading:'',list:false,lines:[],code:match[2].replace(/\n$/,''),language:match[1]||'PHP'});
    cursor=match.index!+match[0].length;
  }
  blocks.push(...paragraphs(text.slice(cursor)));
  return blocks;
}

export function answerCriteria(check:string):string[]{
  return check.split(/\n+/).map(line=>line.replace(/^\s*(?:•|[-*])\s+/,'').trim()).filter(Boolean);
}

export function questionCodeLanguage(question:Question):string{
  const code=question.code.trim();
  if(/^(?:HTTP\/|(?:GET|POST|PUT|DELETE|HEAD|OPTIONS)\s)/.test(code))return 'HTTP';
  if(question.subjectId==='despregamento')return /^(?:sudo |apache2ctl |service |systemctl |openssl |a2(?:en|dis)|ls )/.test(code)?'Consola':'Apache';
  if(!code.includes('<?')&&/^<(?:form|input|select|textarea|button|p|div|table)\b/i.test(code))return 'HTML';
  if(!code.includes('<?')&&/^[a-z_]+\s*=/i.test(code))return 'PHP.ini';
  return 'PHP';
}

export function hasHtmlOutput(output:string):boolean{
  return /<\/?[A-Za-z][^>]*>|&(?:lt|gt|amp|quot|#\d+|#x[0-9a-f]+);/i.test(output);
}

/** The caller sanitizes the body; both the document and its iframe prohibit scripts. */
export function previewDocument(body:string):string{
  return '<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data:; form-action \'none\'; base-uri \'none\'; sandbox"><meta name="referrer" content="no-referrer"><style>html{color-scheme:light;background:#fff;color:#17212f;font:15px/1.6 system-ui,sans-serif}body{margin:16px;overflow-wrap:anywhere}pre{white-space:pre-wrap}input,button,select{font:inherit;max-width:100%}table{border-collapse:collapse}td,th{padding:6px}</style></head><body>'+body+'</body></html>';
}
