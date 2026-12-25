/* Phone menu: Services, Industries and Shop fold open. Without this script every link simply shows. */
(function(){
	var box=document.querySelector('.ttei-nav .wp-block-navigation__responsive-container'); if(!box) return;
	document.documentElement.classList.add('ttei-fold');
	function sync(){ if(!box.classList.contains('is-menu-open')) return;
		box.querySelectorAll('.has-child').forEach(function(li){ var b=li.querySelector('.wp-block-navigation-submenu__toggle'),v=String(li.classList.contains('is-unfolded')); if(b&&b.getAttribute('aria-expanded')!==v) b.setAttribute('aria-expanded',v); }); }
	document.addEventListener('click',function(e){
		var b=e.target.closest('.is-menu-open .wp-block-navigation-submenu__toggle'); if(!b) return;
		e.stopImmediatePropagation(); e.preventDefault();
		var li=b.closest('.has-child'),open=!li.classList.contains('is-unfolded');
		box.querySelectorAll('.is-unfolded').forEach(function(x){ x.classList.remove('is-unfolded'); });
		var ul=li.querySelector('.wp-block-navigation__submenu-container'); if(ul) ul.style.setProperty('--h',(ul.scrollHeight+24)+'px');
		li.classList.toggle('is-unfolded',open); sync();
	},true);
	/* Let the panel slide out before WordPress hides it. Works for the X, Escape and a tap beside the panel. */
	var busy=false,x=box.querySelector('.wp-block-navigation__responsive-container-close');
	function shut(e){
		if(busy){ e.stopImmediatePropagation(); e.preventDefault(); return; }
		e.stopImmediatePropagation(); e.preventDefault(); busy=true; box.classList.add('is-closing');
		setTimeout(function(){ busy='go'; x.click(); box.classList.remove('is-closing'); busy=false; },240);
	}
	if(x){
		document.addEventListener('click',function(e){ if(busy==='go'||!box.classList.contains('is-menu-open')) return; if(x.contains(e.target)||e.target===box) shut(e); },true);
		document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&box.classList.contains('is-menu-open')) shut(e); },true);
	}
	new MutationObserver(function(){ setTimeout(sync,0); }).observe(box,{attributes:true,attributeFilter:['class']});
})();

/* Service planner: pick a building or tick equipment, then carry the list into the quote form. */
(function(){
	var p=document.querySelector('.ttei-plan'); if(!p) return;
	var pick=p.querySelector('.ttei-plan__pick'),rows=[].slice.call(p.querySelectorAll('.ttei-plan__row')),go=p.querySelector('.ttei-plan__go');
	pick.hidden=false;
	function draw(){ rows.forEach(function(r){ r.classList.toggle('is-off',!r.querySelector('input').checked); }); }
	pick.addEventListener('click',function(e){ var b=e.target.closest('button'); if(!b) return;
		var set=b.dataset.set.split(' ');
		pick.querySelectorAll('button').forEach(function(x){ x.setAttribute('aria-pressed',x===b); });
		rows.forEach(function(r){ r.querySelector('input').checked=set.indexOf(r.dataset.k)>-1; }); draw(); });
	p.addEventListener('change',function(){ pick.querySelectorAll('button').forEach(function(x){ x.setAttribute('aria-pressed','false'); }); draw(); });
	go.addEventListener('click',function(){
		var list=rows.filter(function(r){ return r.querySelector('input').checked; }).map(function(r){ return r.dataset.n; }),box=document.querySelector('#quote textarea');
		if(box&&list.length){ box.value='Please quote for: '+list.join(', ')+'.\n'; box.dispatchEvent(new Event('input',{bubbles:true})); }
	});
})();

/* Services on the homepage: the picture follows the service you point at or tab to. */
(function(){
	var box=document.querySelector('.ttei-idx'); if(!box||!matchMedia('(hover:hover)').matches) return;
	var it=[].slice.call(box.querySelectorAll('.ttei-idx__item'));
	function go(x){ it.forEach(function(i){ i.classList.toggle('on',i===x); }); }
	it.forEach(function(i){ i.addEventListener('pointerenter',function(){ go(i); }); i.addEventListener('focusin',function(){ go(i); }); });
	go(it[0]); box.classList.add('is-live');
})();

/* Quote form: load its code when the form is about a screen and a half away. */
(function(){
	var form=document.querySelector('.wpforms-container'),q=[].slice.call(document.querySelectorAll('script[data-ttei-src]')),done=false; if(!q.length) return;
	function load(){
		if(done) return; done=true;
		q.forEach(function(o){ var s=document.createElement('script'); s.src=o.getAttribute('data-ttei-src'); s.id=o.id; s.async=false; o.replaceWith(s); });
	}
	if(!form||!('IntersectionObserver' in window)||location.hash==='#quote') return load();
	new IntersectionObserver(function(e,io){ if(e[0].isIntersecting){ io.disconnect(); load(); } },{rootMargin:'1400px 0px'}).observe(form);
	form.addEventListener('focusin',load);
	document.addEventListener('click',function(e){ if(e.target.closest('a[href*="#quote"]')) load(); });
})();

/* The clicked product photo carries its name to the next page, so it grows into the product page. */
document.addEventListener('click',function(e){
	var a=e.target.closest('.ttei-cards a,.wc-block-product a[href]'); if(!a||a.closest('.wp-block-button')) return;
	var img=(a.closest('.wc-block-product')||a).querySelector('img'); if(!img) return;
	img.style.viewTransitionName='ttei-product';
	setTimeout(function(){ img.style.viewTransitionName=''; },4000);
});
