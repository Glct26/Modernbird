/* Independent implementation using documented Thunderbird MailExtension APIs. */
function cleanExcerpt(value) {
  if(typeof value!=='string'||value.length>512*1024)return '';
  // Bound all synchronous cleanup. Allow a larger, still bounded CSS
  // artifact prefix so long newsletter rules do not hide readable text.
  // The more expensive Markdown cleanup has its own smaller budget.
  const prefix=(text,max)=>{
    if(text.length<=max)return text;
    const last=text.charCodeAt(max-1);
    return text.slice(0,last>=0xd800&&last<=0xdbff?max-1:max);
  };
  value=prefix(value,16384);
  // Remove only presentation artifacts; no parsing, fetching or decoding URLs.
  let text=value.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g,' ');
  if(/<!doctype\b|<\/?(?:html|head|body|style|script|meta|div|table|p|br|img|a)(?:\s|>|\/)/i.test(text))return '';
  text=text
    .replace(/(?:\b(?:table|thead|tbody|tfoot|tr|td|th|body|html|div|span|img|p|a|h[1-6])\b|[.#][a-z_][\w-]{0,63})(?:[ \t]{0,8}[.#][a-z_][\w-]{0,63}|[ \t]{0,8},[ \t]{0,8}(?:\d{1,4}[ \t]{1,4})?(?:\b(?:table|thead|tbody|tfoot|tr|td|th|body|html|div|span|img|p|a|h[1-6])\b|[.#][a-z_][\w-]{0,63})){0,8}[ \t]{0,8}\{([^{}]*)(\}|$)/gi,(rule,body,close)=>{
      // The input is already capped at 16384 code units. Inspect only the first 512
      // characters for a strong CSS declaration; avoid allocating arrays of
      // all declarations. A clipped native snippet may end mid-declaration.
      const cssStart=/^\s*(?:border(?:-[a-z-]+)?|padding(?:-[a-z-]+)?|margin(?:-[a-z-]+)?|font(?:-[a-z-]+)?|background(?:-[a-z-]+)?|color|display|width|height|max-width|min-width|line-height|text-align|vertical-align|mso-[a-z-]+)\s*:/i;
      const prefix=body.slice(0,512);
      if(cssStart.test(prefix))return ' ';
      // Preserve the old conservative check for other short, complete rules.
      if(!close||body.length>512)return rule;
      const declarations=body.split(';').map(part=>part.trim()).filter(Boolean);
      return declarations.length&&declarations.every(part=>/^(?:--[\w-]+|[a-z][a-z-]*)\s*:\s*[^{}]+$/i.test(part))&&declarations.some(part=>cssStart.test(part))?' ':rule;
    });
  text=prefix(text,4096)
    .replace(/!?\[(?:image\s*:|cid\s*:)[^\]\r\n]{0,512}\](?:\(\s*(?:https?:\/\/|cid:)[^\s)]*\s*\))?/gi,' ')
    .replace(/!\[[^\]\r\n]{0,512}\]\(\s*(?:https?:\/\/|cid:)[^\s)]*\s*\)/gi,' ')
    .replace(/\[([^\]\r\n]{1,512})\]\(\s*(?:https?:\/\/|cid:)[^\s)]*\s*\)/gi,(_,label)=>/\b(?:logo|image|banner|icon|pixel)\b/i.test(label)?' ':label+' ')
    .replace(/!?\[([^\]\r\n]{1,512})\]\(\s*(?:https?:\/\/|cid:)[^\s)]*$/gi,(_,label)=>/\b(?:logo|image|banner|icon|pixel)\b/i.test(label)?' ':label+' ')
    .replace(/!?\[(?:image\s*:|cid\s*:)[^\]\r\n]{0,512}$/gi,' ')
    .replace(/(?:https?:\/\/|\bwww\.|\bcid:)[^\s<>\[\]"']+/gi,' ')
    .replace(/\s+/g,' ').trim();
  // Stop after 300 Unicode code points instead of allocating an array for the entire body.
  let end=0,points=0;
  for(const ch of text){end+=ch.length;if(++points===300)break;}
  const excerpt=text.slice(0,end);
  return /[^\p{White_Space}\p{Default_Ignorable_Code_Point}\p{Cc}]/u.test(excerpt)?excerpt:'';
}
async function extractExcerpt(api,id){
  const parts=await api.messages.listInlineTextParts(id);
  if(!Array.isArray(parts))return '';
  const plain=parts.find(p=>p.contentType?.toLowerCase()==='text/plain'&&typeof p.content==='string'&&p.content.trim());
  const html=parts.find(p=>p.contentType?.toLowerCase()==='text/html'&&typeof p.content==='string'&&p.content.trim());
  let text=plain?.content||'';
  const markup=/<!doctype\b|<\/?(?:html|head|body|style|script|meta|div|table|p|br)(?:\s|>|\/)/i;
  if(!text||markup.test(text)){
    const source=html?.content||text;
    if(!source)return '';
    // Bound processing after retrieval. Native API can retrieve the entire MIME message.
    if(source.length>512*1024)return '';
    text=await api.messengerUtilities.convertToPlainText(source);
  }
  if(typeof text!=='string'||markup.test(text))return '';
  return cleanExcerpt(text);
}
