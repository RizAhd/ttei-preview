/* Draft preview only. The phone menu works; cart, checkout and forms are switched off. */
(function(){
	var box=document.querySelector('.ttei-nav .wp-block-navigation__responsive-container'),open=document.querySelector('.ttei-nav .wp-block-navigation__responsive-container-open'),x=document.querySelector('.ttei-nav .wp-block-navigation__responsive-container-close');
	function menu(on){
		box.classList.toggle('is-menu-open',on); box.classList.toggle('has-modal-open',on); document.documentElement.classList.toggle('has-modal-open',on);
		var d=box.querySelector('.wp-block-navigation__responsive-dialog');
		if(on){ d.setAttribute('role','dialog'); d.setAttribute('aria-modal','true'); d.setAttribute('aria-label','Menu'); x.focus(); } else { ['role','aria-modal','aria-label'].forEach(function(a){ d.removeAttribute(a); }); open.focus(); }
	}
	if(box&&open&&x){ open.addEventListener('click',function(){ menu(true); }); x.addEventListener('click',function(){ menu(false); }); }
	document.querySelectorAll('.ttei-nav .has-child').forEach(function(li){
		var b=li.querySelector('.wp-block-navigation-submenu__toggle'); if(!b) return;
		function set(v){ if(!box.classList.contains('is-menu-open')) b.setAttribute('aria-expanded',v); }
		b.addEventListener('click',function(){ set(b.getAttribute('aria-expanded')!=='true'); });
		li.addEventListener('pointerenter',function(e){ if(e.pointerType==='mouse') set(true); }); li.addEventListener('pointerleave',function(){ set(false); });
		li.addEventListener('focusout',function(e){ if(!li.contains(e.relatedTarget)) set(false); });
	});
	var note,timer;
	function say(t){
		if(!note){ note=document.createElement('div'); note.className='pv-note'; note.setAttribute('role','status'); document.body.appendChild(note); }
		note.textContent=t; note.classList.add('on'); clearTimeout(timer); timer=setTimeout(function(){ note.classList.remove('on'); },4500);
	}
	document.addEventListener('submit',function(e){ e.preventDefault(); say(e.target.matches('.wpforms-form')?'This is a draft, so the form is off. Nothing was sent.':'The shop is off in this draft. It will work on the real website.'); },true);
	document.addEventListener('click',function(e){
		if(e.target.closest('[data-off],.ttei-cart button,.add_to_cart_button')){ e.preventDefault(); say('Cart and accounts are off in this draft. They will work on the real website.'); }
	});
	document.addEventListener('change',function(e){ if(e.target.matches('select.orderby')){ e.target.selectedIndex=0; say('Sorting is off in this draft. It will work on the real website.'); } });
})();
