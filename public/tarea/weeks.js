/* ====== WEEKLY CONTENT ======
   One block per week. Copy a block to add a week.
   id:     unique; never rename it after parents use it (results are saved under it)
   start:  the Monday the homework opens (YYYY-MM-DD); the newest open week is the
           big "Tarea de esta semana" button
   icon:   picture for the calendar and the big button (an image path or an emoji)
   story:  the week's illustrated story, read aloud page by page.
           Wrap key words in **double stars**: they're highlighted and kids can tap them.
   words:  [word, picture, plural] for Listen & tap. Picture can be an image path or an emoji.
   countScene: one picture full of things + "How many…?" questions with the right number (a).
           (Without it, Count builds a random picture from `count` / `words`.)
   questions: story questions — the child hears q and taps the picture of a (opts: 3 words from `words`).
           Optional img: a picture shown with the question. names: true → the choices are spoken
           name buttons instead of pictures (each has a speaker to hear the name first).
   directions: "Put the X in the Y" — item and to must be words from `words`
   acts:   (optional) which activity cards this week shows. Without it: story, listen, quiz, count,
           tpr (Follow directions), memory. Colors, Say it and Trace are still built in; add them here
           to bring them back, e.g. acts: ['story','listen','quiz','count','tpr','memory','say']
   say:    words the child records out loud
   colors: red, blue, yellow, green, orange, purple, pink, brown, black, white
   trace:  letters / numbers to trace
   audio:  (optional) on a story page: your own recording, e.g. '/tarea/stories/emily/p1.mp3'.
           When there's a file it plays instead of the device voice.
   sounds: (optional) { word: '/path/word.mp3' } recordings for the highlighted words.
   Images live in /tarea/stories/<story>/ — replace a file with one of the same name to update it.
*/
/* Homework sets. Each class picks one set in the admin page (column "Tarea").
   To make homework for another class, copy the K3 block into a new set, e.g.  K2: [ ...weeks... ],
   then choose "K2" for that class in /tarea/admin. */
window.WEEK_SETS = {
K3: [
  {
    id: '2026-w1-emily-cake', start: '2026-11-23', title: 'Emily Makes a Cake', es: 'Emily hace un pastel',
    icon: '/tarea/stories/emily/cake.jpg',
    story: {
      pages: [
        { img: '/tarea/stories/emily/cover.jpg', text: 'Emily Makes a Cake' },
        { img: '/tarea/stories/emily/p1.jpg',    text: 'Emily puts **eggs**, **milk** and **flour** in a **bowl**.' },
        { img: '/tarea/stories/emily/p2.jpg',    text: 'Emily **stirs** the ingredients.' },
        { img: '/tarea/stories/emily/p3.jpg',    text: 'Emily **bakes** the **cake** in the **oven**.' }
      ]
    },
    words: [['eggs','/tarea/stories/emily/eggs.jpg','eggs'],['milk','/tarea/stories/emily/milk.jpg','milk'],
            ['flour','/tarea/stories/emily/flour.jpg','flour'],['bowl','/tarea/stories/emily/bowl.jpg','bowls'],
            ['cake','/tarea/stories/emily/cake.jpg','cakes'],['oven','/tarea/stories/emily/oven.jpg','ovens']],
    countScene: {
      img: '/tarea/stories/emily/count.jpg',
      questions: [
        { q: 'How many cakes?',                a: 4 },
        { q: 'How many bowls are on the table?', a: 4 },
        { q: 'How many milk cartons?',         a: 3 },
        { q: 'How many eggs?',                 a: 9 }
      ]
    },
    questions: [
      { q: 'What is her name?', img: '/tarea/stories/emily/emily.jpg', names: true, a: 'Emily', opts: ['Emily','Anna','Sofia'] },
      { q: 'What is she making?', a: 'cake', opts: ['cake','eggs','milk'] }
    ],
    directions: [
      { say: 'Put the eggs in the bowl.',  item: 'eggs',  to: 'bowl' },
      { say: 'Put the milk in the bowl.',  item: 'milk',  to: 'bowl' },
      { say: 'Put the flour in the bowl.', item: 'flour', to: 'bowl' },
      { say: 'Put the cake in the oven.',  item: 'cake',  to: 'oven' }
    ],
    say: ['eggs','milk','flour','cake'],
    colors: ['red','blue','yellow','pink'], countMax: 6, trace: ['E','e','4']
  },
  {
    id: '2026-w2-snowman', start: '2026-11-30', title: 'Our Snowman', es: 'Nuestro muñeco de nieve',
    icon: '/tarea/stories/snowman/snowman.jpg',
    story: {
      pages: [
        { img: '/tarea/stories/snowman/cover.jpg', text: 'Our Snowman' },
        { img: '/tarea/stories/snowman/p1.jpg',    text: 'The **boy** makes a **snowman**.' },
        { img: '/tarea/stories/snowman/p2.jpg',    text: 'The **girl** gives him an **orange** **nose**.' },
        { img: '/tarea/stories/snowman/p3.jpg',    text: 'The **teacher** gives him a **red** **scarf**.' }
      ]
    },
    words: [['snowman','/tarea/stories/snowman/snowman.jpg','snowmen'],['boy','/tarea/stories/snowman/boy.jpg','boys'],['girl','/tarea/stories/snowman/girl.jpg','girls'],
            ['teacher','/tarea/stories/snowman/teacher.jpg','teachers'],['nose','/tarea/stories/snowman/nose.jpg','noses'],['scarf','/tarea/stories/snowman/scarf.jpg','scarves'],
            ['hat','/tarea/stories/snowman/hat.jpg','hats']],
    questions: [
      { q: 'Who makes the snowman?',       a: 'boy',  opts: ['boy','girl','teacher'] },
      { q: 'What does the girl give him?', a: 'nose', opts: ['nose','scarf','hat'] }
    ],
    directions: [
      { say: 'Put the nose on the snowman.',  item: 'nose',  to: 'snowman' },
      { say: 'Put the scarf on the snowman.', item: 'scarf', to: 'snowman' },
      { say: 'Give the hat to the girl.',     item: 'hat',   to: 'girl' },
      { say: 'Give the scarf to the boy.',    item: 'scarf', to: 'boy' }
    ],
    /* Dress up: drag each thing onto the picture. x, y, wd = where it goes, in % of the picture */
    dress: {
      t: 'Snowman', es: 'Viste al muñeco', done: 'Our snowman is ready!',
      base: '/tarea/stories/snowman/dress-base.svg',
      items: [
        { w: 'scarf', img: '/tarea/stories/snowman/dress-scarf.svg', x: 25,   y: 33.8, wd: 50,   say: 'Put the scarf on the snowman.' },
        { w: 'nose',  img: '/tarea/stories/snowman/dress-nose.svg',  x: 49.3, y: 28.1, wd: 23.3, say: 'Put the nose on the snowman.' },
        { w: 'hat',   img: '/tarea/stories/snowman/dress-hat.svg',   x: 28.3, y: 1,    wd: 43.3, say: 'Put the hat on the snowman.' }
      ]
    },
    /* no count picture yet (countScene): Count mixes these in a random scene */
    count: [['snowman','⛄','snowmen'],['carrot','🥕','carrots'],['scarf','🧣','scarves'],['snowflake','❄️','snowflakes'],['hat','🎩','hats']],
    say: ['snowman','nose','scarf','boy'],
    colors: ['red','orange','white','blue'], countMax: 6, trace: ['S','s','3']
  }
],
};
window.WEEKS = window.WEEK_SETS.K3;   // default set

