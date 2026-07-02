let selector = 'body';
(() => {

  let myClass = 'dkfont';

  const linkTags = `
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Henny+Penny&display=swap" rel="stylesheet">
`;
  
  const css = `
    .${myClass}, .${myClass} * {
      font-family: "Henny Penny", system-ui !important;
      font-weight: 400;
      font-style: normal;
    }
  `;
  
const links = linkTags
    .trim()
    .split("\n")
    .map((t) => {
        const rel = t.match(/rel="(.*?)"/)?.[1];
        const href = t.match(/href="(.*?)"/)?.[1];
        const crossorigin = /\bcrossorigin\b/.test(t);

        return { rel, href, crossorigin };
    });

  for (const attrs of links) {
    const link = document.createElement("link");
    for (const [key, value] of Object.entries(attrs)) {
      link.setAttribute(key, value);
    }
    document.head.appendChild(link);
  }

  // Add CSS
  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  // Apply CSS to selector
  document.querySelectorAll(selector).forEach((el) => {
      el.classList.add(myClass);
  });


})(selector);