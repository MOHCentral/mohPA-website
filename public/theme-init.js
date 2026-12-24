(function () {
  try {
    var stored = localStorage.getItem('mohpa-theme') || localStorage.getItem('theme');
    var isDark = stored ? stored === 'dark' : true;
    var metaScheme = document.querySelector('meta[name="color-scheme"]');
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.style.colorScheme = 'dark';
      if (metaScheme) metaScheme.setAttribute('content', 'dark');
      if (metaTheme) metaTheme.setAttribute('content', '#071921');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.style.colorScheme = 'light';
      if (metaScheme) metaScheme.setAttribute('content', 'light');
      if (metaTheme) metaTheme.setAttribute('content', '#f2ede2');
    }
  } catch (e) {}
})();
