export const part1 = () => {
  // get the elements from the DOM
  const img = document.querySelector<HTMLImageElement>('.image-container img')!;
  const recipeName =
    document.querySelector<HTMLHeadingElement>('#recipe-name')!;
  const description =
    document.querySelector<HTMLParagraphElement>('.description')!;
  const ingredientsListPaste = document.querySelectorAll<HTMLLIElement>(
    '.ingredients-list-paste li'
  )!;
  const instructions = document.querySelectorAll<HTMLLIElement>(
    '.instructions-list li'
  );

  // extract the required information
  const title: string = recipeName.innerHTML;
  const titleElement: string = recipeName.tagName;
  const descriptionFontSize: string =
    window.getComputedStyle(description).fontSize;
  const ingredientsPaste: number = ingredientsListPaste.length;
  const ingredientsPasteFourth: string = ingredientsListPaste[3].innerHTML;
  const instructionsArray: { order: number; text: string }[] = Array.from(
    instructions
  ).map((instruction, index) => ({
    order: index + 1,
    text: instruction.textContent.trim(),
  }));

  const imageInfo = {
    url: img.src,
    height: img.naturalHeight,
    width: img.naturalWidth,
  };

  // log the information to the console
  console.log('1. The title is: ', title);
  console.log('2. The title element is:', titleElement);
  console.log('3. The font size of the description is:', descriptionFontSize);
  console.log('4. The image alt text is:', img.alt);
  console.log('5. The image info is:', imageInfo);
  console.log(
    '6. The number of ingredients in the paste is:',
    ingredientsPaste
  );
  console.log(
    '7. The fourth ingredient in the paste is:',
    ingredientsPasteFourth
  );
  console.log('8. The instructions array is:', instructionsArray);
};
