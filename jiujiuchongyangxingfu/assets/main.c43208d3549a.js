
(function(){
  "use strict";

  /* ---------- 移动端导航折叠 ---------- */
  var navToggle = document.getElementById('navToggle');
  var siteNav = document.getElementById('siteNav');
  navToggle.addEventListener('click', function(){
    var open = siteNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
  });
  siteNav.addEventListener('click', function(e){
    if(e.target.tagName === 'A' && window.innerWidth < 900){
      siteNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded','false');
    }
  });

  /* ---------- Toast ---------- */
  var toast = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg){
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toast.classList.remove('show'); }, 2200);
  }

  /* ---------- 筛选 + 搜索 ---------- */
  var searchInput = document.getElementById('giftSearch');
  var chips = Array.prototype.slice.call(document.querySelectorAll('#chipGroup .chip'));
  var items = Array.prototype.slice.call(document.querySelectorAll('#giftList .gift'));
  var emptyTip = document.getElementById('emptyTip');
  var activeTag = 'all';

  function applyFilter(){
    var q = (searchInput.value || '').trim().toLowerCase();
    var visible = 0;
    items.forEach(function(item){
      var tag = item.getAttribute('data-tag') || '';
      var kw = (item.getAttribute('data-keywords') || '') + ' ' + item.textContent;
      var tagOk = (activeTag === 'all') || (tag === activeTag);
      var kwOk = !q || kw.toLowerCase().indexOf(q) !== -1;
      if(tagOk && kwOk){
        item.classList.remove('hidden');
        visible++;
      }else{
        item.classList.add('hidden');
      }
    });
    emptyTip.classList.toggle('show', visible === 0);
  }

  chips.forEach(function(chip){
    chip.addEventListener('click', function(){
      chips.forEach(function(c){ c.setAttribute('aria-pressed','false'); });
      chip.setAttribute('aria-pressed','true');
      activeTag = chip.getAttribute('data-tag');
      applyFilter();
    });
  });
  searchInput.addEventListener('input', applyFilter);

  /* ---------- 点赞 ---------- */
  document.querySelectorAll('.like-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
      var numEl = btn.querySelector('.like-num');
      if(!numEl) return;
      var base = parseInt(btn.getAttribute('data-count'), 10) || 0;
      var liked = btn.getAttribute('data-liked') === 'true';
      if(liked){
        btn.setAttribute('data-liked','false');
        numEl.textContent = String(base);
        btn.setAttribute('aria-pressed','false');
      }else{
        btn.setAttribute('data-liked','true');
        numEl.textContent = String(base + 1);
        btn.setAttribute('aria-pressed','true');
        showToast('感谢点赞，九九重阳幸福久久');
      }
    });
  });

  /* ---------- 收藏 ---------- */
  document.querySelectorAll('.fav-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
      var on = btn.getAttribute('aria-pressed') !== 'true';
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.textContent = on ? '已收藏' : '收藏';
      showToast(on ? '已加入收藏，稍后可再查看' : '已取消收藏');
    });
  });

  /* ---------- 复制链接 ---------- */
  var copyLink = document.getElementById('copyLink');
  copyLink.addEventListener('click', function(){
    var url = window.location.href;
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(url).then(function(){
        showToast('链接已复制，去分享给家人吧');
      }).catch(function(){
        showToast('复制失败，请手动复制地址栏链接');
      });
    }else{
      try{
        var ta = document.createElement('textarea');
        ta.value = url;
        ta.setAttribute('readonly','');
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast('链接已复制，去分享给家人吧');
      }catch(e){
        showToast('复制失败，请手动复制地址栏链接');
      }
    }
  });

  /* ---------- 分享提示 ---------- */
  document.getElementById('shareTip').addEventListener('click', function(){
    showToast('可通过微信、短信或相册分享，把重阳祝福送给牵挂的人');
  });

  /* ---------- 意见反馈弹窗 ---------- */
  var reportModal = document.getElementById('reportModal');
  var reportBtn = document.getElementById('reportBtn');
  var reportCancel = document.getElementById('reportCancel');
  var reportSend = document.getElementById('reportSend');
  var reportText = document.getElementById('reportText');

  function openModal(){
    reportModal.classList.add('show');
    setTimeout(function(){ reportText.focus(); }, 30);
  }
  function closeModal(){
    reportModal.classList.remove('show');
    reportBtn.focus();
  }
  reportBtn.addEventListener('click', openModal);
  reportCancel.addEventListener('click', closeModal);
  reportModal.addEventListener('click', function(e){
    if(e.target === reportModal) closeModal();
  });
  reportSend.addEventListener('click', function(){
    var v = (reportText.value || '').trim();
    if(!v){
      showToast('请先填写反馈内容');
      reportText.focus();
      return;
    }
    reportText.value = '';
    closeModal();
    showToast('反馈已记录，感谢您的建议');
  });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && reportModal.classList.contains('show')) closeModal();
  });

  /* ---------- 回到顶部 ---------- */
  var toTop = document.getElementById('toTop');
  window.addEventListener('scroll', function(){
    if(window.scrollY > 500){ toTop.classList.add('show'); }
    else{ toTop.classList.remove('show'); }
  }, {passive:true});
  toTop.addEventListener('click', function(){
    window.scrollTo({top:0, behavior:'smooth'});
  });

})();
