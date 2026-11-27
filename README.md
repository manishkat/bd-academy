# Cloud & Security BD Academy

A free, self-paced course website: cloud computing, cybersecurity and B2B business development for the Australian market.

- 9 modules, 45 lessons including 9 hands-on labs
- 13 interactive tools: packet journey, Zero Trust simulator, Essential Eight scorer, downtime calculator, discovery call simulator and more
- Diagrams, tables, exercises, videos and quizzes in every lesson
- Progress tracking and search (saved in your browser)

Live site: https://manishkat.github.io/bd-academy/

## Files

- `index.html` — the site shell (home page, lesson reader, search, progress)
- `m1.js` … `m8.js` — lesson content, one file per module.
- `x.js` — interactive tools, architecture lessons and the Labs module.

## Add a lesson

Open the module file and add an object to `L.push(...)`:

```js
{m:3,id:'my-lesson',t:'Lesson title',min:10,body:`<p>HTML content…</p>`,
 vids:[['Video title','https://…']],
 quiz:[['Question?',['A','B','C'],1,'Why B is right.']]}
```
