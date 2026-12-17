(() => {
  window.messageToCreativeCards = [
  {
    "id": "david-cadbury-sharing-2",
    "techniqueIndex": 23,
    "brand": "Cadbury Dairy Milk",
    "brandStatus": "visible",
    "title": "מי זוכר את יום ההולדת",
    "observation": "אריזת השוקולד מחולקת לשני חלקים לא שווים, עם כיתוב למי שזוכר ימי הולדת ולמי שחותם על הברכות.",
    "message": "שיתוף שוקולד יכול לבטא את החלוקה הלא תמיד שווה של משימות ומחוות.",
    "mechanism": "החלוקה מציעה לתגמל באופן הומוריסטי את מי שעושה יותר.",
    "decode": "קוראים למי מיועד כל חלק ומשווים את החלוקה למצב המוכר מהחיים.",
    "execution": "תמונת ביצוע נפרדת מתוך המצגת; הניתוח הוא פרשנות.",
    "takeaway": "אפשר להפוך את אופן השימוש במוצר עצמו לחלק מהסיפור.",
    "visibleText": "Made to Share",
    "note": "מקור: ממסר לקריאייטיב PDF PDF.pdf, עמוד 2. פרטי פרסום וייחוס לא אומתו עצמאית; נבדקו מועמדי דמיון אך ייתכן שקיימת גרסה כפולה שלא זוהתה.",
    "image": "media/lesson-sources/david-cadbury-sharing-2.jpg",
    "thumbnail": "media/lesson-sources/david-cadbury-sharing-2.jpg",
    "width": 860,
    "height": 430,
    "sourceUrl": "",
    "externalSources": [],
    "supplemental": true,
    "unverifiedPublication": true
  },
  {
    "id": "david-cadbury-sharing-3",
    "techniqueIndex": 23,
    "brand": "Cadbury Dairy Milk",
    "brandStatus": "visible",
    "title": "מי הזמין את הטיסה",
    "observation": "שלושה אזורים על האריזה מתייחסים למי שהזמין את הטיסות, מי שהזמין את המלון ומי שרק יוצא לחופשה.",
    "message": "שיתוף שוקולד יכול לבטא את החלוקה הלא תמיד שווה של משימות ומחוות.",
    "mechanism": "גודל החלקים והטקסט הופכים חלוקת משימות לחלוקת שוקולד.",
    "decode": "קוראים למי מיועד כל חלק ומשווים את החלוקה למצב המוכר מהחיים.",
    "execution": "תמונת ביצוע נפרדת מתוך המצגת; הניתוח הוא פרשנות.",
    "takeaway": "אפשר להפוך את אופן השימוש במוצר עצמו לחלק מהסיפור.",
    "visibleText": "Made to Share",
    "note": "מקור: ממסר לקריאייטיב PDF PDF.pdf, עמוד 3. פרטי פרסום וייחוס לא אומתו עצמאית; נבדקו מועמדי דמיון אך ייתכן שקיימת גרסה כפולה שלא זוהתה.",
    "image": "media/lesson-sources/david-cadbury-sharing-3.jpg",
    "thumbnail": "media/lesson-sources/david-cadbury-sharing-3.jpg",
    "width": 1344,
    "height": 679,
    "sourceUrl": "",
    "externalSources": [],
    "supplemental": true,
    "unverifiedPublication": true
  },
  {
    "id": "david-cadbury-sharing-4",
    "techniqueIndex": 23,
    "brand": "Cadbury Dairy Milk",
    "brandStatus": "visible",
    "title": "מי בוחר מה רואים",
    "observation": "האריזה מחולקת בין מי שבוחר מה לצפות ומי שנותן לאחר לבחור.",
    "message": "שיתוף שוקולד יכול לבטא את החלוקה הלא תמיד שווה של משימות ומחוות.",
    "mechanism": "פער בגודל החלקים מתרגם מחווה קטנה של ויתור לחלוקת שוקולד.",
    "decode": "קוראים למי מיועד כל חלק ומשווים את החלוקה למצב המוכר מהחיים.",
    "execution": "תמונת ביצוע נפרדת מתוך המצגת; הניתוח הוא פרשנות.",
    "takeaway": "אפשר להפוך את אופן השימוש במוצר עצמו לחלק מהסיפור.",
    "visibleText": "Made to Share",
    "note": "מקור: ממסר לקריאייטיב PDF PDF.pdf, עמוד 4. פרטי פרסום וייחוס לא אומתו עצמאית; נבדקו מועמדי דמיון אך ייתכן שקיימת גרסה כפולה שלא זוהתה.",
    "image": "media/lesson-sources/david-cadbury-sharing-4.jpg",
    "thumbnail": "media/lesson-sources/david-cadbury-sharing-4.jpg",
    "width": 1344,
    "height": 679,
    "sourceUrl": "",
    "externalSources": [],
    "supplemental": true,
    "unverifiedPublication": true
  }
];
  const lessons=window.moreCreativeLessons;
  if (!lessons) return;
  const examples=window.messageToCreativeCards.map(c=>({id:c.id,image:c.image,brand:c.brand,title:c.title,description:c.observation+' '+c.mechanism,source:c.note.replace(/^מקור:\s*/, '')}));
  for (const name of ['product','campaignSystem']) if(lessons[name]) (lessons[name].existing ||= []).push(...examples);
  if (lessons.campaignSystem) lessons.campaignSystem.sections.splice(-1,0,['סדרה לבחינה','חוק אחד, מצבים שונים','<p>בסדרת דוגמאות Cadbury המופיעה במצגת, האריזה מחולקת לחלקים לא שווים לפי תפקידים במצב יומיומי. בכל ביצוע משתנה הסיטואציה, אבל העוגן החזותי והרעיון של חלוקה חוזרים.</p><p>בחינת הסדרה אינה מאמתת את תנאי הפרסום או את נתוני ההשפעה במקור. השוו את הדוגמאות שבהמשך: מה קבוע ומה משתנה, והאם כל אחת מובנת בפני עצמה?</p><p class="note">מקור: ממסר לקריאייטיב PDF PDF.pdf, עמודים 2–7.</p>']);
})();
