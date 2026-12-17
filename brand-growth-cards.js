(() => {
 window.brandGrowthCards=[
  {
    "id": "david-brand-grow-nike-a",
    "techniqueIndex": 17,
    "brand": "Nike",
    "brandStatus": "visible",
    "title": "אי אפשר לנצח? אז ננצח — ספורטאית",
    "observation": "דמות ספורטאית מוצגת עם הכותרת YOU CAN’T WIN. SO WIN. ולוגו Nike.",
    "message": "הכותרת מציבה אמירה שלילית לצד קריאה להתגבר עליה.",
    "mechanism": "המתח בין המשפט YOU CAN’T WIN למשפט SO WIN נקרא יחד עם דמות הספורטאית.",
    "decode": "קוראים את שני חלקי הכותרת לצד הדמות ומפרשים את היחס ביניהם.",
    "execution": "תמונה נפרדת המופיעה במצגת; פרטי פרסום וייחוס לא אומתו.",
    "takeaway": "בדקו כיצד טענה וניגודה עשויים לייצר מתח שהדימוי וההקשר עוזרים לפענח.",
    "visibleText": "YOU CAN’T WIN. SO WIN.",
    "note": "מקור: BRAND GROW- עברית.pdf, עמוד 9. פרטי פרסום וייחוס לא אומתו; נבדקו מועמדי דמיון אך ייתכנו גרסאות כפולות שלא זוהו.",
    "image": "media/lesson-sources/david-brand-grow-nike-a.jpg",
    "thumbnail": "media/lesson-sources/david-brand-grow-nike-a.jpg",
    "width": 613,
    "height": 767,
    "sourceUrl": "",
    "externalSources": [],
    "supplemental": true,
    "unverifiedPublication": true
  },
  {
    "id": "david-brand-grow-nike-b",
    "techniqueIndex": 17,
    "brand": "Nike",
    "brandStatus": "visible",
    "title": "אי אפשר לנצח? אז ננצח — כדורסל",
    "observation": "ספורטאית מחזיקה כדור ומוצגת עם הכותרת YOU CAN’T WIN. SO WIN. ולוגו Nike.",
    "message": "הכותרת מציבה אמירה שלילית לצד קריאה להתגבר עליה.",
    "mechanism": "המתח בין המשפט YOU CAN’T WIN למשפט SO WIN נקרא יחד עם דמות הספורטאית.",
    "decode": "קוראים את שני חלקי הכותרת לצד הדמות ומפרשים את היחס ביניהם.",
    "execution": "תמונה נפרדת המופיעה במצגת; פרטי פרסום וייחוס לא אומתו.",
    "takeaway": "בדקו כיצד טענה וניגודה עשויים לייצר מתח שהדימוי וההקשר עוזרים לפענח.",
    "visibleText": "YOU CAN’T WIN. SO WIN.",
    "note": "מקור: BRAND GROW- עברית.pdf, עמוד 18. פרטי פרסום וייחוס לא אומתו; נבדקו מועמדי דמיון אך ייתכנו גרסאות כפולות שלא זוהו.",
    "image": "media/lesson-sources/david-brand-grow-nike-b.jpg",
    "thumbnail": "media/lesson-sources/david-brand-grow-nike-b.jpg",
    "width": 800,
    "height": 1000,
    "sourceUrl": "",
    "externalSources": [],
    "supplemental": true,
    "unverifiedPublication": true
  }
];
 const lessons=window.moreCreativeLessons;if(!lessons)return;
 const examples=window.brandGrowthCards.map(c=>({id:c.id,image:c.image,brand:c.brand,title:c.title,description:c.observation+' '+c.mechanism,source:c.note.replace(/^מקור:\s*/, '')}));
 for(const name of ['artcopy','brandGrowth'])if(lessons[name])(lessons[name].existing ||= []).push(...examples);
})();
