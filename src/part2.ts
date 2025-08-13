export const part2 = () => {
  document.querySelector<HTMLParagraphElement>('.logo-text')!.style.color =
    '#384241';
  document.querySelector<HTMLElement>('header')!.style.justifyContent = 'start';
  document.querySelector<HTMLElement>('header')!.style.borderBottomColor =
    'lightgray';
  document.querySelector<HTMLHeadingElement>('#recipe-name')!.innerHTML =
    'Frozen Cheescake';
  document
    .querySelector<HTMLSpanElement>('.time-container span')!
    .classList.add('material-symbols-outlined');
  document.querySelector<HTMLSpanElement>('.time')!.innerHTML = '60+ min';
  document.querySelector<HTMLImageElement>('.image-container img')!.src =
    '/src/assets/frozen-cheesecake-slice.jpg';
  document.querySelector<HTMLElement>(
    '.ingredients-container'
  )!.style.backgroundColor = '#f9f9f9';
  document.querySelector<HTMLHeadingElement>(
    '.instructions.shadow'
  )!.style.boxShadow = 'none';
  document.querySelector<HTMLElement>(
    '.ingredients-list-bottom'
  )!.innerHTML = `<li>15st digistivetex</li><li>Lite smör</li>`;

  // add list items to the end of the ingredients list
  const myList = document.querySelector<HTMLElement>(
    '.ingredients-list-paste'
  )!;
  if (!myList.innerHTML.includes('400g naturell philadelphiaost')) {
    myList.insertAdjacentHTML(
      'beforeend',
      '<li>400g naturell philadelphiaost</li>'
    );
  }

  // replace list element
  const newNode = document.createTextNode('3tsk vaniljsocker');
  const element = document.querySelector<HTMLElement>(
    '.ingredients-list-paste'
  )!.children[2];
  element.replaceChild(newNode, element.childNodes[0]);

  // change the last two instructions
  const lastEl =
    document.querySelector<HTMLElement>('.instructions-list')!
      .lastElementChild!;
  lastEl.innerHTML = 'Servera och toppa med det du känner för.';
  lastEl.previousElementSibling!.innerHTML = 'Ställ in i frysen över natten.';
};
