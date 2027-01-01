// Counts WhatsApp taps, phone taps and data sheet opens in Google Analytics.
// Sends only which page the tap happened on. Never send names, numbers or message text.
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href]');
  if(!a||typeof window.gtag!=='function')return;
  var h=a.getAttribute('href')||'',n='',p={};
  if(/^https:\/\/wa\.me\//.test(h)){n='whatsapp_tap';p.button=a.classList.contains('wafab')?'floating button':'page link'}
  else if(/^tel:/.test(h)){n='phone_tap'}
  else if(/^data-sheet-[\w-]+\.pdf/.test(h)){n='data_sheet_open';p.data_sheet=h.replace(/^data-sheet-|\.pdf.*$/g,'')}
  if(n){p.transport_type='beacon';window.gtag('event',n,p)}
},true);
