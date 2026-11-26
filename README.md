# Cloud & Security BD Academy

A free, self-paced course website: cloud computing, cybersecurity and B2B business development for the Australian market.

- 8 modules, 34 lessons (~8.5 hours of reading)
- Diagrams, tables, exercises, videos and quizzes in every lesson
- Progress tracking and search (saved in your browser)

Live site: https://manishkat.github.io/bd-academy/

## Files

- `index.html` — the site shell (home page, lesson reader, search, progress)
- `m1.js` … `m8.js` — lesson content, one file per module. Edit these to add or change lessons.

## Add a lesson

Open the module file and add an object to `L.push(...)`:

```js
{m:3,id:'my-lesson',t:'Lesson title',min:10,body:`<p>HTML content…</p>`,
 vids:[['Video title','https://…']],
 quiz:[['Question?',['A','B','C'],1,'Why B is right.']]}
```
