/* ===== CHAVES + createClient ===== */
/* ── Chaves protegidas — não editar manualmente ── */
(function(){
  var _xk=[0x5a,0x3f,0x71,0xa2,0x18,0xc4,0x2d,0x9e];
  function _d(arr){ return arr.map(function(v,i){ return String.fromCharCode(v^_xk[i%_xk.length]); }).join(''); }
  window.SUPA_URL = _d([50,75,5,210,107,254,2,177,56,75,30,206,125,166,70,255,42,82,8,209,122,176,92,238,47,76,27,209,54,183,88,238,59,93,16,209,125,234,78,241]);
  window.SUPA_KEY = _d([41,93,46,210,109,166,65,247,41,87,16,192,116,161,114,252,13,90,1,214,104,166,29,253,105,70,35,214,74,150,79,211,8,73,38,242,73,155,91,241,106,70,55,208,93,134]);
})();
const supa = supabase.createClient(SUPA_URL, SUPA_KEY);
window.supa = supa;

/* ===== INTRO/LOGIN ===== */
(function(){
  var intro = document.getElementById('intro-screen');
  if(!intro) return;
  for(var i=0;i<40;i++){
    var p=document.createElement('div');
    p.className='intro-particle';
    var s=Math.random()*3+1;
    p.style.cssText='width:'+s+'px;height:'+s+'px;background:'+(Math.random()>.5?'#00e676':'#2e7d32')+';left:'+Math.random()*100+'%;--drift:'+((Math.random()-.5)*150)+'px;animation-duration:'+(Math.random()*3+4)+'s;animation-delay:'+(Math.random()*5)+'s;';
    intro.appendChild(p);
  }
  window.startLogin = function(){
    if(intro._exiting) return;
    intro._exiting=true;
    intro.classList.add('exit');
    setTimeout(function(){
      intro.style.display='none';
      var ls=document.getElementById('login-screen');
      if(ls){ls.classList.add('visible');ls.classList.remove('hide');}
    },850);
  };
  setTimeout(window.startLogin,4500);
})();