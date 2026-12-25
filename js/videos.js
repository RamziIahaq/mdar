/* روابط الشرح بترتيب دروس كل فصل دراسي. أي صيغة يوتيوب مقبولة: معرّف أو رابط كامل أو قائمة تشغيل */
window.VIDEOS={
'g1|t1|math':`4zDst1AUIiw DryVlhaHJkk WlKiuMml9JU 73Ous_oEwRA ZbCh6gtZGcY 36j8AtLuDbM iEHcAgja3PM 0jBR7BgBcfA Svuf33gkL_o IubP_62qCJg HNraFD_TtdU XEogcg_CNgE qvVt0DfSxlE nal_5m0yEtg Ftp7SUn1Ork hvQtHazxm5Q wJW_ush-SfA dduUQWHA7Nw f-0otsZka3M TRlRXf14IWk 7K5S3yqlcdc 684rZ5yLW4s r1HF_b4lIro fqTU-pSFUrk jGKc7Ud8gAE HfXCBvJMsAQ hlLFuWon1_c`,
'g1|t2|math':`O9-_Yy6l-Ok cBgUMegIGmI qZ637wAVdas 7cwM3QN8ByA -9yqgJnz2MM pR3-RKT1ES8 pHcUgGu1hbQ MUWgxEfgRuU ZoiQaDhqUNU D0Iliw3iO1I U-g13hj6lb4 bADIODcoqG4 JVeAO7x9ujQ H-smEAJQ1qw ptcuEIS0hHk DWas4UFlayM 7r6fEl06pWY Zok4ZCHjJeM NdwoqRn6Qj0 5MC2gAwW8BA sNGWV8SM2Lo p0A-Px4HbEw i2SwCvD41o8 CK7TceOpMfc`,
'g2|t1|math':`kIF3GJu3DGc QBE2QJNzH5Y cT5hvu92f-g TAfoOq8TSKY QqNTtIJmAIQ GtYhra4bV0U 1G4WjX0jqXA k2B6q4SyaJc ZLb2YhFtfho j6y7XmFW6v4 mYMrmz3CdtU 0aGFXcSlIYE bqxaIcQDshs UHhusFUc8LA OKqnmA7y6SU WmwFMTgIiPo 00bpCBJft-c 68Qv_7PZGd8 14Od1h-pgHI r8tIYcumkxI WaEGaSHQRHw eZpkBTAoDFE kKc0A6pzVdg HlXjrsOArl4 uU7zmdkoMXE PLOV-jObieM`,
'g2|t2|math':`zLn_ifuymbQ fmucxN5a4u4 1aQMbDlL9kw yYPE2k9FIB0 wJVkm2QSOy4 i7PP957uvOI PzkPr8vfang UDCv9B8CTRw QPQc6_QAmQY Ad6G1h_wN-w iUi7D_ED77c pAEFjMqAwVM -fCfCG3pD48 Ck_bhiEigog TpbV49bVMhM 0STu-2EcwwA 7qoIG23F8KE gZGeZLP8OAQ Yo2ks7xxRmk H1nDH1WiJgg wi2H-u2hpis hn6k0sfub8g NSh5kBrIml4 yRFRpVhE23s u0xnoscZCv8`,
/* ثالث فصل أول: الدروس 1–13 لم تصل روابطها بعد، لذلك تبقى - */
'g3|t1|math':`- - - - - - - - - - - - - ERd9-Bd-1FI 8NCARef6yB8 I-hQFuD1MHo dGuSLrSzVJk ho4QelEJr6U ARB3yFW2HBQ Uz1E9tsLruc qLdmX_bOd0Q pYpxVBgi0xE`,
'g3|t2|math':`F5blty7mr0w ukprDRLdtFQ vtRvxtYmrCk f8LL1mmDVec Yws3seMZod8 z4_xMYaFCqI IZoywOxlpPo RJQ4h5Y3a_Q QK3w_4Q4xPY cMbWfK9ZDho _lsoCk7ewH4 SxEMBhINasA Ww4dpsoqw4E AvDkUxnl_pk SOpogBdI85U 1jzQAaZvD2E sZbGPK2x1CI bb7UdulXQkQ https://www.youtube.com/embed/videoseries?list=PLK8yT47itUfnxBQS_GmHvdihYxlpqg0Ai GbGkZxoRo-I`};
/* يحوّل أي رابط يوتيوب إلى رابط تضمين youtube-nocookie، ويرجع '' لغير ذلك */
window.ytEmbed=s=>{s=(s||'').trim();const base='https://www.youtube-nocookie.com/embed/';
if(/^[\w-]{11}$/.test(s))return base+s+'?rel=0';
let u;try{u=new URL(/^https?:/i.test(s)?s:'https://'+s)}catch(e){return''}
const h=u.hostname.replace(/^(www|m|music)\./,'');if(!['youtube.com','youtu.be','youtube-nocookie.com'].includes(h))return'';
const p=u.pathname.split('/').filter(Boolean),list=u.searchParams.get('list');
let id=h=='youtu.be'?p[0]:u.searchParams.get('v')||(['embed','shorts','live'].includes(p[0])?p[1]:'');
if(!/^[\w-]{11}$/.test(id||'')||id=='videoseries')id='';
const q=new URLSearchParams({rel:'0'});if(list&&/^[\w-]+$/.test(list))q.set('list',list);
const t=parseInt(u.searchParams.get('t')||u.searchParams.get('start'));if(t)q.set('start',t);
return id?base+id+'?'+q:q.has('list')?base+'videoseries?'+q:''};
