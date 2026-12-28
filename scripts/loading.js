(function () {
  const root = document.querySelector('#root');
  if (!root || root.innerHTML !== '') return;
  root.innerHTML = `
    <style>
      html, body, #root { height: 100%; margin: 0; padding: 0; }
      .loading-wrap { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; min-height: 362px; }
      .loading-dot { position: relative; width: 32px; height: 32px; margin-bottom: 26px; transform: rotate(45deg); animation: spin 1.2s infinite linear; }
      .loading-dot i { position: absolute; width: 14px; height: 14px; border-radius: 50%; background: #1890ff; opacity: 0.3; transform: scale(0.75); animation: fade 1s infinite linear alternate; }
      .loading-dot i:nth-child(1) { top: 0; left: 0; }
      .loading-dot i:nth-child(2) { top: 0; right: 0; animation-delay: 0.4s; }
      .loading-dot i:nth-child(3) { right: 0; bottom: 0; animation-delay: 0.8s; }
      .loading-dot i:nth-child(4) { bottom: 0; left: 0; animation-delay: 1.2s; }
      .loading-title { font-size: 1.1rem; }
      .loading-sub { margin-top: 20px; font-size: 1rem; color: #888; }
      @keyframes fade { to { opacity: 1; } }
      @keyframes spin { to { transform: rotate(405deg); } }
    </style>
    <div class="loading-wrap">
      <div class="loading-dot"><i></i><i></i><i></i><i></i></div>
      <div class="loading-title">正在加载资源</div>
      <div class="loading-sub">初次加载资源可能需要较多时间 请耐心等待</div>
    </div>`;
})();
