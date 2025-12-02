/**
 * トグルメニューの開閉
 * ページ内アンカーリンクがある場合はメニューを閉じる処理を行う
 */

function clickToggleMenu() {
  const body = document.getElementById('body');
  const navContent = document.querySelector('.nav_content');
  const toggleMenu = document.getElementById('drawer');
  const navMenu = document.querySelector('.hidden');

  // console.log(toggleMenu);
  // console.log(navContent);
  // console.log(navMenu);


  // navMenuがdisplay:flexで横並びの場合は処理を終了
  if (window.getComputedStyle(navMenu).display === 'flex') return;

  // メニューを開く
  function openMenu() {
    if (!navContent || !body) return;
    // ナビゲーションの表示切り替え
    if (toggleMenu.checked) {
    // ハンバーガーメニューがクリックされたらメニューを表示する
      navContent.style.left = 0;
    }
  }

  // メニューを閉じる
  function closeMenu() {
    if (!toggleMenu.checked) {
    // ハンバーガーメニューがクリックされたらメニューを画面外に移動する
      navContent.style.left = '100%';
    }
  }

  // ページ内アンカーリンクの場合はメニューを閉じる
  function closeMenuAnchorLink() {
    // 現在のURLを取得する
    const currentPathName = location.pathname;
    const menuLinks = document.getElementById('menu').querySelectorAll('a');

    // console.log(location.pathname);
    // console.log(menuLinks);

    if (menuLinks.length == 0 || !currentPathName) return;

    menuLinks.forEach((menuLink) => {
      const href = new URL(menuLink.href);
      console.log(href.hash);
      // 同じページかつURLに'#'が含まれている場合
      if (currentPathName === href.pathname && href.hash) {
        menuLink.addEventListener('click', () => {
          navContent.style.left = '100%';

          // ハンバーガーメニューのチェックボックスをオフにする
          toggleMenu.checked = false;
        });
      };
    })
  }
  closeMenuAnchorLink()

  if (navContent && toggleMenu) {
    /**
     * トグルメニューをクリックしnavを開閉
     */
    toggleMenu.addEventListener('click', () => {
      if (toggleMenu.checked) {
        console.log(toggleMenu.checked);
        openMenu();
      } else {
        console.log(toggleMenu.checked);
        closeMenu();
      };
    });
  };
}

clickToggleMenu();
