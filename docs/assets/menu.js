/* 全画面のメニュー。JS が無くても Menu は #menu へのリンクとして開く(plan-e.css の :target)。
   JS があるときは、開閉・Esc で閉じる・開いている間のフォーカスの行き来・閉じたらボタンへ戻す、を足す。 */
(function () {
  var menu = document.getElementById("menu")
  var openBtn = document.querySelector("[data-menu-open]")
  if (!menu || !openBtn) return
  var closeBtn = menu.querySelector("[data-menu-close]")

  function focusables() {
    return Array.prototype.slice.call(menu.querySelectorAll("a[href], button"))
  }
  function open(e) {
    if (e) e.preventDefault()
    menu.classList.add("is-open")
    menu.removeAttribute("hidden")
    document.body.classList.add("menu-open")
    openBtn.setAttribute("aria-expanded", "true")
    if (closeBtn) closeBtn.focus()
  }
  function close(e) {
    if (e) e.preventDefault()
    menu.classList.remove("is-open")
    document.body.classList.remove("menu-open")
    openBtn.setAttribute("aria-expanded", "false")
    if (location.hash === "#menu") history.replaceState(null, "", location.pathname + location.search)
    openBtn.focus()
  }

  openBtn.addEventListener("click", open)
  if (closeBtn) closeBtn.addEventListener("click", close)
  // ページの中の場所へのリンクを押したら閉じる(行き先へは普通に移る)
  menu.querySelectorAll("nav a").forEach(function (a) {
    a.addEventListener("click", function () {
      menu.classList.remove("is-open")
      document.body.classList.remove("menu-open")
      openBtn.setAttribute("aria-expanded", "false")
    })
  })
  document.addEventListener("keydown", function (e) {
    if (!menu.classList.contains("is-open")) return
    if (e.key === "Escape") { close(e); return }
    if (e.key === "Tab") {
      var f = focusables()
      if (!f.length) return
      var first = f[0], last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
  })
})()
