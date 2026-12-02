/*
  ============================================================
  这是网站的"交互"文件 (JavaScript)，目前只做一件事：切换中英文。

  原理：
    index.html 最外层的 <html> 标签上有 data-lang="en" 或 "zh"。
    style.css 根据这个值决定显示 .en 还是 .zh 的内容。
    这个文件只负责：点按钮时把 data-lang 改掉，并记住你的选择。

  // 开头的一行，和这种 斜杠星号 包住的内容，都是注释。
  ============================================================
*/

// 两种语言下，浏览器标签页上显示的标题
var titles = {
  en: 'Justin Zhao Dingjia · NUS Electrical Engineering',
  zh: '赵玎佳 · 新加坡国立大学电气工程'
};

// document.documentElement 就是 <html> 标签
var root = document.documentElement;

// 把页面设成某种语言。lang 只会是 'en' 或 'zh'
function setLanguage(lang) {
  root.setAttribute('data-lang', lang);                 // 改 data-lang，CSS 会跟着切换显示的内容
  root.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');   // 告诉浏览器和搜索引擎现在是什么语言
  document.title = titles[lang];                        // 改标签页标题

  // 把选择存进浏览器，下次打开还是这个语言。
  // 有些浏览器（比如隐私模式）不让存，所以用 try 包起来：存不了就算了，不影响切换
  try {
    localStorage.setItem('lang', lang);
  } catch (error) {}
}

// 页面打开时：看看上次有没有选过语言。没选过就保持默认的英文
var saved = null;
try {
  saved = localStorage.getItem('lang');
} catch (error) {}

if (saved === 'zh' || saved === 'en') {
  setLanguage(saved);
}

// 找到右上角的按钮，告诉它：被点击时，在 en 和 zh 之间切换
var button = document.getElementById('lang-btn');
button.addEventListener('click', function () {
  var current = root.getAttribute('data-lang');
  setLanguage(current === 'en' ? 'zh' : 'en');
});
