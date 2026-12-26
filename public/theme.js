try {
  if (localStorage.getItem('portfolio-theme') === 'dark') {
    const root = document.documentElement
    root.classList.add('dark')
    root.dataset.theme = 'dark'
    root.style.colorScheme = 'dark'
    document.querySelector('meta[name="theme-color"]').content = '#07142B'
  }
} catch {
  // Light is the default if browser storage is unavailable.
}
