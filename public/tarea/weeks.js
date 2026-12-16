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
              With colors: true the opts are color names and show as colored squares.
              With record: true the child presses the microphone and says the answer (say: 'The boy');
              img shows a picture, after: is what the teacher's voice says once it's sent,
              answers: ['Sleeping','She is sleeping'] shows more than one good answer for the parents.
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
    id: '2026-w1-emily-cake', start: '2026-11-30', title: 'Emily Makes a Cake', es: 'Emily hace un pastel',
    icon: '/tarea/stories/emily/cake.jpg?v=2',
    story: {
      pages: [
        { img: '/tarea/stories/emily/cover.jpg', text: 'Emily Makes a Cake' },
        { img: '/tarea/stories/emily/p1.jpg',    text: 'Emily puts **eggs**, **milk** and **flour** in a **bowl**.' },
        { img: '/tarea/stories/emily/p2.jpg',    text: 'Emily **stirs** the ingredients.' },
        { img: '/tarea/stories/emily/p3.jpg',    text: 'Emily **bakes** the **cake** in the **oven**.' }
      ]
    },
    words: [['eggs','/tarea/stories/emily/eggs.jpg?v=2','eggs'],['milk','/tarea/stories/emily/milk.jpg?v=2','milk'],
            ['flour','/tarea/stories/emily/flour.jpg?v=2','flour'],['bowl','/tarea/stories/emily/bowl.jpg?v=2','bowls'],
            ['cake','/tarea/stories/emily/cake.jpg?v=2','cakes'],['oven','/tarea/stories/emily/oven.jpg?v=2','ovens']],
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
    id: '2026-w3-christmas-tree', start: '2026-12-07', title: 'Our Christmas Tree', es: 'Nuestro árbol de Navidad',
    icon: '/tarea/stories/christmas/cover.jpg?v=2',
    acts: ['story','bubble','memory','listen','count','quiz'],
    story: {
      pages: [
        { img: '/tarea/stories/christmas/cover.jpg?v=2', text: 'Our Christmas Tree' },
        { img: '/tarea/stories/christmas/p1.jpg?v=2',    text: 'The **Christmas tree** is **green**.' },
        { img: '/tarea/stories/christmas/p2.jpg?v=2',    text: 'The **girl** puts **lights** on the **tree**.' },
        { img: '/tarea/stories/christmas/p3.jpg?v=2',    text: 'The **boy** puts a **yellow** **star** on the **tree**.' }
      ]
    },
    words: [['tree','/tarea/stories/christmas/tree.jpg','trees'],['star','/tarea/stories/christmas/star.jpg','stars'],['lights','/tarea/stories/christmas/lights.jpg','lights'],['present','/tarea/stories/christmas/present.jpg','presents'],
            ['boy','/tarea/stories/snowman/boy.jpg?v=2','boys'],['girl','/tarea/stories/snowman/girl.jpg?v=2','girls'],['teacher','/tarea/stories/snowman/teacher.jpg?v=2','teachers']],
    bubble: ['tree','star','lights','present','boy','girl'],
    listen: ['tree','star','lights','present','boy','girl'],
    questions: [
      { q: 'What color is the Christmas tree?', record: true, say: 'Green', img: '/tarea/stories/christmas/p1.jpg?v=2', after: 'The Christmas tree is green.' },   // answered out loud
      { q: 'Who puts the lights on the tree?',  record: true, say: 'The girl', img: '/tarea/stories/christmas/p2.jpg?v=2' },                                     // answered out loud
      { q: 'What does the boy put on the tree?', a: 'star', opts: ['star','lights','present'] }
    ],
    count: [['tree','/tarea/stories/christmas/tree.jpg','trees'],['star','/tarea/stories/christmas/star.jpg','stars'],['present','/tarea/stories/christmas/present.jpg','presents'],['boy','/tarea/stories/snowman/boy.jpg?v=2','boys'],['girl','/tarea/stories/snowman/girl.jpg?v=2','girls']],
    countMax: 6
  },
  {
    id: '2026-w2-snowman', start: '2026-12-14', title: 'Our Snowman', es: 'Nuestro muñeco de nieve',
    icon: '/tarea/stories/snowman/snowman.jpg?v=2',
    acts: ['story','memory','listen','count','dress','quiz'],   // no Directions card this week (the Snowman game replaces it)
    story: {
      pages: [
        { img: '/tarea/stories/snowman/cover.jpg', text: 'Our Snowman' },
        { img: '/tarea/stories/snowman/p1.jpg',    text: 'The **boy** makes a **snowman**.' },
        { img: '/tarea/stories/snowman/p2.jpg',    text: 'The **girl** gives him an **orange** **nose**.' },
        { img: '/tarea/stories/snowman/p3.jpg',    text: 'The **teacher** gives him a **red** **scarf**.' }
      ]
    },
    words: [['snowman','/tarea/stories/snowman/snowman.jpg?v=2','snowmen'],['boy','/tarea/stories/snowman/boy.jpg?v=2','boys'],['girl','/tarea/stories/snowman/girl.jpg?v=2','girls'],
            ['teacher','/tarea/stories/snowman/teacher.jpg?v=2','teachers'],['nose','/tarea/stories/snowman/nose.jpg?v=2','noses'],['scarf','/tarea/stories/snowman/scarf.jpg?v=2','scarves'],
            ['hat','/tarea/stories/snowman/hat.jpg?v=2','hats']],
    questions: [
      { q: 'Who makes the snowman?', record: true, say: 'The boy', img: '/tarea/stories/snowman/p1.jpg', after: 'The boy makes a snowman.' },   // answered out loud
      { q: 'What does the girl give him?', a: 'nose', opts: [['nose','/tarea/stories/snowman/carrot.jpg'],'scarf','hat'] }   // the snowman's nose is the carrot
    ],
    directions: [
      { say: 'Put the nose on the snowman.',  item: 'nose',  to: 'snowman' },
      { say: 'Put the scarf on the snowman.', item: 'scarf', to: 'snowman' },
      { say: 'Give the hat to the girl.',     item: 'hat',   to: 'girl' },
      { say: 'Give the scarf to the boy.',    item: 'scarf', to: 'boy' }
    ],
    /* Dress up: drag each thing onto the picture. x, y, wd = where it goes, in % of the picture.
       colors: one picture per color; the game asks for a random one. (Or img: '...' + say: '...' for one picture.) */
    dress: {
      t: 'Snowman', es: 'Viste al muñeco', done: 'Our snowman is ready!',
      base: '/tarea/stories/snowman/dress-base.png',
      say: 'Give the snowman a {color} {thing}.',   // a random color each time
      show: 4,   // how many colors of each thing to show (always includes the one asked for)
      items: [
        { w: 'hat',   x: 23.7, y: 2.8,  wd: 51.6, colors: { red: '/tarea/stories/snowman/dress-hat-red.png', blue: '/tarea/stories/snowman/dress-hat-blue.png', pink: '/tarea/stories/snowman/dress-hat-pink.png', green: '/tarea/stories/snowman/dress-hat-green.png', purple: '/tarea/stories/snowman/dress-hat-purple.png', yellow: '/tarea/stories/snowman/dress-hat-yellow.png', orange: '/tarea/stories/snowman/dress-hat-orange.png', black: '/tarea/stories/snowman/dress-hat-black.png' } },
        { w: 'scarf', x: 21.3, y: 40.5, wd: 56.4, colors: { red: '/tarea/stories/snowman/dress-scarf-red.png', blue: '/tarea/stories/snowman/dress-scarf-blue.png', pink: '/tarea/stories/snowman/dress-scarf-pink.png', green: '/tarea/stories/snowman/dress-scarf-green.png', purple: '/tarea/stories/snowman/dress-scarf-purple.png', yellow: '/tarea/stories/snowman/dress-scarf-yellow.png', orange: '/tarea/stories/snowman/dress-scarf-orange.png', black: '/tarea/stories/snowman/dress-scarf-black.png' } },
        { w: 'nose',  x: 39.3, y: 32.8, wd: 20.1, colors: { red: '/tarea/stories/snowman/dress-nose-red.png', blue: '/tarea/stories/snowman/dress-nose-blue.png', pink: '/tarea/stories/snowman/dress-nose-pink.png', green: '/tarea/stories/snowman/dress-nose-green.png', purple: '/tarea/stories/snowman/dress-nose-purple.png', yellow: '/tarea/stories/snowman/dress-nose-yellow.png', orange: '/tarea/stories/snowman/dress-nose-orange.png', black: '/tarea/stories/snowman/dress-nose-black.png' } }
      ]
    },
    /* no count picture yet (countScene): Count mixes these in a random scene */
    count: [['snowman','/tarea/stories/snowman/snowman.jpg?v=2','snowmen'],['boy','/tarea/stories/snowman/boy.jpg?v=2','boys'],['girl','/tarea/stories/snowman/girl.jpg?v=2','girls'],['scarf','/tarea/stories/snowman/scarf.jpg?v=2','scarves'],['hat','/tarea/stories/snowman/hat.jpg?v=2','hats']],
    say: ['snowman','nose','scarf','boy'],
    colors: ['red','orange','white','blue'], countMax: 6, trace: ['S','s','3']
  },
  {
    /* from the booklet "Let's Make a Milkshake!" (First, Then, Last) */
    id: '2027-w1-milkshake', start: '2027-01-11', title: "Let's Make a Milkshake!", es: 'Hagamos una malteada',
    icon: '/tarea/stories/milkshake/milkshake.jpg', cover: '/tarea/stories/milkshake/cover.jpg',
    acts: ['story','listen','bubble','quiz','tpr','count','memory','trace'],
    story: {
      pages: [
        { img: '/tarea/stories/milkshake/cover.jpg', text: "Let's Make a Milkshake!" },
        { img: '/tarea/stories/milkshake/p1.jpg',    text: 'First, add the **milk**.' },
        { img: '/tarea/stories/milkshake/p2.jpg',    text: 'Then, add the **strawberries** and **bananas**.' },
        { img: '/tarea/stories/milkshake/p3.jpg',    text: 'Last, drink the **milkshake**!' }
      ]
    },
    words: [['milk','/tarea/stories/milkshake/milk.jpg','milk'],['strawberry','/tarea/stories/milkshake/strawberry.jpg','strawberries'],['banana','/tarea/stories/milkshake/banana.jpg','bananas'],
            ['blender','/tarea/stories/milkshake/blender.jpg','blenders'],['milkshake','/tarea/stories/milkshake/milkshake.jpg','milkshakes'],['glass','/tarea/stories/milkshake/glass.jpg','glasses']],
    count: [['strawberry','/tarea/stories/milkshake/strawberry.jpg','strawberries'],['banana','/tarea/stories/milkshake/banana.jpg','bananas'],['glass','/tarea/stories/milkshake/glass.jpg','glasses']], countMax: 6,
    questions: [
      { q: 'What does he put in first?', a: 'milk', opts: ['milk','banana','strawberry'] },
      { q: 'What fruit is yellow?', a: 'banana', opts: ['banana','strawberry','milk'] },
      { q: 'What color are the strawberries?', record: true, say: 'Red', answers: ['Red', 'They are red'], img: '/tarea/stories/milkshake/p2.jpg', after: 'The strawberries are red.' },   // answered out loud
      { q: 'What does he drink?', a: 'milkshake', opts: ['milkshake','milk','banana'] }
    ],
    directions: [
      { say: 'Put the milk in the blender.',         item: 'milk',       to: 'blender' },
      { say: 'Put the strawberries in the blender.', item: 'strawberry', to: 'blender' },
      { say: 'Put the bananas in the blender.',      item: 'banana',     to: 'blender' }
    ],
    trace: ['M','m','3']
  },
  {
    /* written by Teacher Gina: family (mother, father, aunt, uncle) */
    id: '2027-k3-family', start: '2027-01-18', title: 'My Family', es: 'Mi familia',
    icon: '/tarea/stories/family/family.jpg', cover: '/tarea/stories/family/cover.jpg',
    acts: ['story','listen','bubble','quiz','memory','trace'],
    story: {
      pages: [
        { img: '/tarea/stories/family/cover.jpg', text: 'My Family' },
        { img: '/tarea/stories/family/p1.jpg',    text: 'This is my **mother** and my **father**.' },
        { img: '/tarea/stories/family/p2.jpg',    text: 'This is my **aunt** and my **uncle**.' },
        { img: '/tarea/stories/family/p3.jpg',    text: 'I love my **family**!' }
      ]
    },
    words: [['mother','/tarea/stories/family/mother.jpg'],['father','/tarea/stories/family/father.jpg'],['aunt','/tarea/stories/family/aunt.jpg'],['uncle','/tarea/stories/family/uncle.jpg'],['family','/tarea/stories/family/family.jpg']],
    questions: [
      { q: 'Who is this?', record: true, say: 'Mother', answers: ['Mother','My mother','This is my mother'], img: '/tarea/stories/family/mother.jpg', after: 'This is my mother.' },
      { q: 'Who is this?', record: true, say: 'Uncle',  answers: ['Uncle','My uncle','This is my uncle'],    img: '/tarea/stories/family/uncle.jpg',  after: 'This is my uncle.' },
      { q: 'Which is the aunt?', a: 'aunt', opts: ['aunt','mother','uncle'] },
      { q: 'Who do you love?', record: true, say: 'My family', answers: ['My family','I love my family','Family'], img: '/tarea/stories/family/p3.jpg', after: 'I love my family!' }
    ],
    trace: ['F','f','4']
  },
  {
    /* Crickets 3 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k3-house', start: '2027-01-25', title: "My House", es: "Mi casa",
    icon: "🏠",
    acts: ['story','listen','bubble','quiz','memory','trace'],
    story: {
      pages: [
        { img: "🏠", text: "My House" },
        { img: "🏙️", text: "I live in a **house** in the **city**." },
        { img: "🌷", text: "My house has a **garden**." },
        { img: "🏠", text: "I love my **house**!" }
      ]
    },
    words: [["house", "🏠", "houses"], ["apartment", "🏢", "apartments"], ["city", "🏙️"], ["garden", "🌷", "gardens"], ["farm", "🚜", "farms"]],
    questions: [
      { q: "Where do you live?", a: "house", opts: ["house", "farm", "apartment"] },
      {"q": "What does my house have?", "record": true, "say": "A garden", "answers": ["A garden", "Garden", "It has a garden"], "img": "🏠", "after": "My house has a garden."}
    ],
    trace: ["H", "h", "5"]
  },
  {
    /* Crickets 3 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k3-after-school', start: '2027-02-01', title: "After School", es: "Después de la escuela",
    icon: "🏊",
    acts: ['story','listen','bubble','quiz','memory','trace'],
    story: {
      pages: [
        { img: "🏊", text: "After School" },
        { img: "🏊", text: "On **Monday**, I go to **swimming** class." },
        { img: "🩰", text: "On **Tuesday**, I go to **ballet** class." },
        { img: "🎨", text: "On **Wednesday**, I go to **art** class!" }
      ]
    },
    words: [["swimming", "🏊", "", "Swimming!"], ["ballet", "🩰", "", "Ballet!"], ["art", "🎨", "", "Art!"], ["karate", "🥋", "", "Karate!"], ["music", "🎵", "", "Music!"]],
    questions: [
      { q: "What do I do on Tuesday?", a: "ballet", opts: ["ballet", "swimming", "art"] },
      {"q": "What do you do after school?", "record": true, "say": "Swimming", "answers": ["Swimming", "I go to swimming class", "Ballet", "Art", "Karate", "Music"], "img": "🏊", "after": "I go to swimming class."}
    ],
    trace: ["M", "m", "6"]
  },
  {
    /* Crickets 3 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k3-free-time', start: '2027-02-08', title: "My Free Time", es: "Mi tiempo libre",
    icon: "🥾",
    acts: ['story','listen','bubble','quiz','memory','trace'],
    story: {
      pages: [
        { img: "🥾", text: "My Free Time" },
        { img: "🌳", text: "I like to go to the **park**." },
        { img: "🥾", text: "I like to go **hiking**." },
        { img: "🥾", text: "I like to **watch movies**!" }
      ]
    },
    words: [["park", "🌳", "parks"], ["hiking", "🥾", "", "Hiking!"], ["movies", "🎬"], ["bike", "🚲", "bikes"], ["horse", "🐴", "horses"]],
    questions: [
      { q: "What do I like to watch?", a: "movies", opts: ["movies", "park", "horse"] },
      {"q": "What do you like to do?", "record": true, "say": "I like to go to the park", "answers": ["I like to go to the park", "Park", "Hiking", "Movies"], "img": "🥾", "after": "I like to go to the park!"}
    ],
    trace: ["P", "p", "7"]
  },
  {
    /* Crickets 3 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k3-weekend', start: '2027-02-15', title: "My Weekend", es: "Mi fin de semana",
    icon: "🚲",
    acts: ['story','listen','bubble','quiz','memory','trace'],
    story: {
      pages: [
        { img: "🚲", text: "My Weekend" },
        { img: "🌳", text: "On **Saturday**, I went to the **park**." },
        { img: "🚲", text: "On **Sunday**, I rode my **bike**." },
        { img: "⛑️", text: "I wore my **helmet**!" }
      ]
    },
    words: [["park", "🌳", "parks"], ["bike", "🚲", "bikes"], ["helmet", "⛑️", "helmets"], ["dinosaur", "🦕", "dinosaurs"], ["horse", "🐴", "horses"]],
    questions: [
      { q: "What did I ride on Sunday?", a: "bike", opts: ["bike", "horse", "dinosaur"] },
      {"q": "What did I wear?", "record": true, "say": "A helmet", "answers": ["A helmet", "Helmet", "You wore a helmet"], "img": "🚲", "after": "I wore my helmet!"}
    ],
    trace: ["S", "s", "8"]
  },
  {
    /* Crickets 3 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k3-vacation', start: '2027-02-22', title: "Vacation!", es: "¡Vacaciones!",
    icon: "🏖️",
    acts: ["story", "listen", "action", "bubble", "quiz", "memory", "trace"],
    story: {
      pages: [
        { img: "🏖️", text: "Vacation!" },
        { img: "🏖️", text: "I am going to the **beach**." },
        { img: "🏊", text: "I am going to **run** and **swim**." },
        { img: "🏖️", text: "I am going to **jump** in the **sand**!" }
      ]
    },
    words: [["beach", "🏖️", "beaches"], ["run", "🏃", "", "Run!"], ["swim", "🏊", "", "Swim!"], ["jump", "🤸", "", "Jump!"], ["park", "🌳", "parks"], ["zoo", "🦁", "zoos"]],
    actions: [['jump','🤸','Jump, jump, jump!'],['run','🏃','Run in place!'],['swim','🏊','Swim with your arms!']],
    questions: [
      { q: "Where am I going?", a: "beach", opts: ["beach", "park", "zoo"] },
      {"q": "Where are you going to go?", "record": true, "say": "The beach", "answers": ["The beach", "Beach", "I am going to the beach"], "img": "🏖️", "after": "I am going to the beach!"}
    ],
    trace: ["B", "b", "9"]
  },
  {
    /* Crickets 3 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k3-zoo', start: '2027-03-01', title: "At the Zoo", es: "En el zoológico",
    icon: "🦒",
    acts: ['story','listen','peek','bubble','quiz','memory','trace'],
    story: {
      pages: [
        { img: "🦒", text: "At the Zoo" },
        { img: "🦒", text: "Let's go to the **zoo**!" },
        { img: "🦒", text: "This is a **giraffe**." },
        { img: "🦒", text: "These are **zebras**!" }
      ]
    },
    words: [["giraffe", "🦒", "giraffes"], ["zebra", "🦓", "zebras"], ["elephant", "🐘", "elephants"], ["lion", "🦁", "lions"], ["monkey", "🐒", "monkeys"]],
    questions: [
      { q: "Which is the giraffe?", a: "giraffe", opts: ["giraffe", "zebra", "lion"] },
      {"q": "What is this?", "record": true, "say": "A zebra", "answers": ["A zebra", "Zebra", "It is a zebra", "These are zebras"], "img": "🦒", "after": "These are zebras!"}
    ],
    peek: { say: 'Find the {w}!' },
    trace: ["Z", "z", "1"]
  },
  {
    /* Crickets 3 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k3-animals-doing', start: '2027-03-08', title: "What Is It Doing?", es: "¿Qué está haciendo?",
    icon: "🦘",
    acts: ['story','listen','peek','bubble','quiz','memory','trace'],
    story: {
      pages: [
        { img: "🦘", text: "What Is It Doing?" },
        { img: "🦘", text: "The **tiger** is **sleeping**." },
        { img: "🦘", text: "The **kangaroo** is **jumping**." },
        { img: "🦘", text: "The **monkey** is **hiding**!" }
      ]
    },
    words: [["tiger", "🐅", "tigers"], ["kangaroo", "🦘", "kangaroos"], ["monkey", "🐒", "monkeys"], ["iguana", "🦎", "iguanas"]],
    questions: [
      { q: "Who is jumping?", a: "kangaroo", opts: ["kangaroo", "tiger", "monkey"] },
      {"q": "What is the tiger doing?", "record": true, "say": "Sleeping", "answers": ["Sleeping", "It is sleeping", "The tiger is sleeping"], "img": "🦘", "after": "The tiger is sleeping."}
    ],
    peek: { say: 'Find the {w}!' },
    trace: ["T", "t", "2"]
  },
  {
    /* Crickets 3 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k3-animal-bodies', start: '2027-03-15', title: "Animal Bodies", es: "Cuerpos de animales",
    icon: "🐻",
    acts: ["story", "listen", "match", "bubble", "quiz", "memory", "trace"],
    story: {
      pages: [
        { img: "🐻", text: "Animal Bodies" },
        { img: "🐒", text: "A **lion** has a long **tail**." },
        { img: "🐻", text: "A **bear** has big **paws**." },
        { img: "🐻", text: "A **kangaroo** has a **pouch**!" }
      ]
    },
    words: [["lion", "🦁", "lions"], ["bear", "🐻", "bears"], ["kangaroo", "🦘", "kangaroos"], ["tail", "🐒"], ["paw", "🐾", "paws"]],
    match: { say: 'Oops! Who lost the {part}?', items: [['pouch','👝','kangaroo'],['paws','🐾','bear'],['feather','🪶','parrot'],['shell','🐚','turtle']],
             animals: [['kangaroo','🦘'],['bear','🐻'],['parrot','🦜'],['turtle','🐢'],['lion','🦁']] },
    questions: [
      { q: "Who has a pouch?", a: "kangaroo", opts: ["kangaroo", "bear", "lion"] },
      {"q": "What does a lion have?", "record": true, "say": "A long tail", "answers": ["A long tail", "A tail", "Tail", "It has a tail"], "img": "🐻", "after": "A lion has a long tail."}
    ],
    trace: ["L", "l", "3"]
  },
  {
    /* Crickets 3 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k3-big-small', start: '2027-03-22', title: "Big and Small", es: "Grande y pequeño",
    icon: "🐘",
    acts: ["story", "listen", "order", "bubble", "quiz", "memory", "trace"],
    story: {
      pages: [
        { img: "🐘", text: "Big and Small" },
        { img: "🐘", text: "The **cat** is **small**." },
        { img: "🐘", text: "The **hippo** is **big**." },
        { img: "🐘", text: "The **elephant** is the **biggest**!" }
      ]
    },
    words: [["cat", "🐱", "cats"], ["hippo", "🦛", "hippos"], ["elephant", "🐘", "elephants"], ["mouse", "🐭", "mice"]],
    order: { say: 'Small to big! Put them in order.', sets: [[['mouse','🐭'],['cat','🐱'],['hippo','🦛'],['elephant','🐘']], [['ant','🐜'],['dog','🐕'],['horse','🐎'],['whale','🐋']]] },
    questions: [
      { q: "Which animal is the biggest?", a: "elephant", opts: ["elephant", "cat", "mouse"] },
      {"q": "Is the cat big or small?", "record": true, "say": "Small", "answers": ["Small", "It is small", "The cat is small"], "img": "🐘", "after": "The cat is small."}
    ],
    trace: ["E", "e", "4"]
  },
  {
    /* Crickets 3 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k3-helpers', start: '2027-03-29', title: "People Who Help", es: "Personas que ayudan",
    icon: "🚒",
    acts: ['story','listen','sort','bubble','quiz','memory','trace'],
    story: {
      pages: [
        { img: "🚒", text: "People Who Help" },
        { img: "🧑‍⚕️", text: "She is a **doctor**." },
        { img: "🧑‍🚒", text: "He is a **firefighter**." },
        { img: "👮", text: "She is a **police officer**!" }
      ]
    },
    words: [["doctor", "🧑‍⚕️", "doctors"], ["firefighter", "🧑‍🚒", "firefighters"], ["police officer", "👮", "police officers"], ["dentist", "🦷", "dentists"], ["vet", "🐶", "vets"]],
    questions: [
      { q: "Which is the firefighter?", a: "firefighter", opts: ["firefighter", "doctor", "police officer"] },
      {"q": "Who is she?", "record": true, "say": "A doctor", "answers": ["A doctor", "Doctor", "She is a doctor"], "img": "🚒", "after": "She is a doctor."}
    ],
    sort: { say: 'Who uses it?', boxes: [['doctor','🧑‍⚕️'],['firefighter','🧑‍🚒'],['police officer','👮']],
            items: [['stethoscope','🩺','doctor'],['medicine','💊','doctor'],['fire extinguisher','🧯','firefighter'],['fire truck','🚒','firefighter'],['police car','🚓','police officer'],['siren','🚨','police officer']] },
    trace: ["D", "d", "5"]
  },
  {
    /* Crickets 3 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k3-work', start: '2027-04-05', title: "Where Do They Work?", es: "¿Dónde trabajan?",
    icon: "🏥",
    acts: ['story','listen','bubble','quiz','memory','trace'],
    story: {
      pages: [
        { img: "🏥", text: "Where Do They Work?" },
        { img: "🏥", text: "My mom works in a **hospital**." },
        { img: "🏦", text: "My dad works in a **bank**." },
        { img: "💇", text: "My aunt works in a **hair salon**!" }
      ]
    },
    words: [["hospital", "🏥", "hospitals"], ["bank", "🏦", "banks"], ["hair salon", "💇"], ["school", "🏫", "schools"]],
    questions: [
      { q: "Where does my dad work?", a: "bank", opts: ["bank", "hospital", "hair salon"] },
      {"q": "Where does my mom work?", "record": true, "say": "In a hospital", "answers": ["In a hospital", "Hospital", "She works in a hospital"], "img": "🏥", "after": "My mom works in a hospital."}
    ],
    trace: ["W", "w", "6"]
  },
  {
    /* Crickets 3 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k3-busy-day', start: '2027-04-12', title: "Busy Day", es: "Un día ocupado",
    icon: "🚦",
    acts: ["story", "listen", "riddle", "bubble", "quiz", "memory", "trace"],
    story: {
      pages: [
        { img: "🚦", text: "Busy Day" },
        { img: "🔥", text: "The **firefighter** puts out the **fire**." },
        { img: "🚦", text: "The **police officer** stops the **traffic**." },
        { img: "🍽️", text: "The **chef** cooks in the **restaurant**!" }
      ]
    },
    words: [["fire", "🔥", "fires"], ["traffic", "🚦"], ["chef", "🧑‍🍳", "chefs"], ["restaurant", "🍽️", "restaurants"], ["firefighter", "🧑‍🚒", "firefighters"], ["police officer", "👮", "police officers"]],
    riddles: [['I put out fires. Who am I?','firefighter'],['I cook in a restaurant. Who am I?','chef'],['I stop the traffic. Who am I?','police officer']],
    questions: [
      { q: "Who cooks?", a: "chef", opts: ["chef", "firefighter", "police officer"] },
      {"q": "What does the firefighter put out?", "record": true, "say": "The fire", "answers": ["The fire", "Fire", "A fire"], "img": "🚦", "after": "The firefighter puts out the fire."}
    ],
    trace: ["F", "f", "7"]
  },
  {
    /* Crickets 3 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k3-grow-up', start: '2027-05-03', title: "When I Grow Up", es: "Cuando sea grande",
    icon: "🔬",
    acts: ["story", "listen", "riddle", "bubble", "quiz", "memory", "trace"],
    story: {
      pages: [
        { img: "🔬", text: "When I Grow Up" },
        { img: "🐶", text: "I want to be a **vet**." },
        { img: "🧑‍🔬", text: "My sister wants to be a **scientist**." },
        { img: "🔬", text: "What do **you** want to be?" }
      ]
    },
    words: [["vet", "🐶", "vets"], ["scientist", "🧑‍🔬", "scientists"], ["doctor", "🧑‍⚕️", "doctors"], ["chef", "🧑‍🍳", "chefs"], ["firefighter", "🧑‍🚒", "firefighters"]],
    riddles: [['I help sick animals. Who am I?','vet'],['I help sick people. Who am I?','doctor'],['I cook food. Who am I?','chef'],['I put out fires. Who am I?','firefighter']],
    questions: [
      { q: "What does my sister want to be?", a: "scientist", opts: ["scientist", "vet", "chef"] },
      {"q": "What do you want to be?", "record": true, "say": "A doctor", "answers": ["A doctor", "A vet", "A scientist", "A chef", "A firefighter", "I want to be a doctor", "I want to be a vet"], "img": "🔬", "after": "Great job!"}
    ],
    trace: ["V", "v", "8"]
  },
  {
    /* Crickets 3 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k3-mom', start: '2027-05-10', title: "I Love My Mom", es: "Quiero a mi mamá",
    icon: "💐",
    acts: ['story','card','listen','bubble','quiz','memory','trace'],
    story: {
      pages: [
        { img: "💐", text: "I Love My Mom" },
        { img: "👩", text: "This is my **mom**." },
        { img: "💐", text: "My mom **hugs** me." },
        { img: "💐", text: "I **love** you, Mom!" }
      ]
    },
    words: [["mom", "👩", "moms"], ["hug", "🤗", "hugs"], ["heart", "❤️", "hearts"], ["flower", "🌷", "flowers"]],
    questions: [
      { q: "Which is the heart?", a: "heart", opts: ["heart", "flower", "hug"] },
      {"q": "Who is this?", "record": true, "say": "My mom", "answers": ["My mom", "Mom", "This is my mom"], "img": "💐", "after": "This is my mom."}
    ],
    card: { to: 'Mom', title: 'I love you, Mom!', say: 'I love you, Mom!', word: 'I love you Mom', file: 'tarjeta-mama',
            stickers: ['❤️','💐','🌷','⭐','🦋','🌈','🎀','😘'] },
    trace: ["M", "m", "9"]
  },
  {
    /* Crickets 3 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k3-weather', start: '2027-05-17', title: "What's the Weather?", es: "¿Cómo está el clima?",
    icon: "🌦️",
    acts: ['story','listen','sort','bubble','quiz','memory','trace'],
    story: {
      pages: [
        { img: "🌦️", text: "What's the Weather?" },
        { img: "🌦️", text: "It's **sunny** and **hot**." },
        { img: "🌬️", text: "It's **cloudy** and **windy**." },
        { img: "☂️", text: "It's **rainy**! Where is my **umbrella**?" }
      ]
    },
    words: [["sunny", "☀️", "", "Sunny!"], ["cloudy", "☁️", "", "Cloudy!"], ["windy", "🌬️", "", "Windy!"], ["rainy", "🌧️", "", "Rainy!"], ["umbrella", "☂️", "umbrellas"]],
    questions: [
      { q: "Which one is rainy?", a: "rainy", opts: ["rainy", "sunny", "cloudy"] },
      {"q": "What's the weather like today?", "record": true, "say": "Sunny", "answers": ["Sunny", "It is sunny", "It's sunny", "Cloudy", "Rainy", "Windy"], "img": "🌦️", "after": "It's sunny today!"}
    ],
    sort: { say: 'Sunny or rainy? What do you need?', boxes: [['sunny','☀️'],['rainy','🌧️']],
            items: [['sunglasses','🕶️','sunny'],['ice cream','🍦','sunny'],['swimsuit','🩱','sunny'],['umbrella','☂️','rainy'],['boots','🥾','rainy'],['raincoat','🧥','rainy']] },
    trace: ["R", "r", "1"]
  },
  {
    /* Crickets 3 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k3-river', start: '2027-05-24', title: "The River", es: "El río",
    icon: "🏞️",
    acts: ['story','listen','bubble','quiz','memory','trace'],
    story: {
      pages: [
        { img: "🏞️", text: "The River" },
        { img: "⛰️", text: "This is a big **mountain**." },
        { img: "🏞️", text: "The **rain** makes a **river**." },
        { img: "🏞️", text: "A **fish** lives in the **river**!" }
      ]
    },
    words: [["mountain", "⛰️", "mountains"], ["rain", "🌧️"], ["river", "🏞️", "rivers"], ["fish", "🐟", "fish"]],
    questions: [
      { q: "What lives in the river?", a: "fish", opts: ["fish", "mountain", "rain"] },
      {"q": "What makes a river?", "record": true, "say": "The rain", "answers": ["The rain", "Rain", "Rain makes a river"], "img": "🏞️", "after": "The rain makes a river."}
    ],
    trace: ["R", "r", "2"]
  },
  {
    /* Crickets 3 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k3-animal-homes', start: '2027-05-31', title: "Animal Homes", es: "Casas de animales",
    icon: "🐬",
    acts: ['story','listen','sort','peek','bubble','quiz','memory','trace'],
    story: {
      pages: [
        { img: "🐬", text: "Animal Homes" },
        { img: "🌴", text: "The **monkey** lives in the **jungle**." },
        { img: "🌊", text: "The **dolphin** lives in the **sea**." },
        { img: "🐬", text: "The **deer** lives in the **forest**!" }
      ]
    },
    words: [["monkey", "🐒", "monkeys"], ["dolphin", "🐬", "dolphins"], ["deer", "🦌", "deer"], ["jungle", "🌴"], ["sea", "🌊"]],
    questions: [
      { q: "Who lives in the sea?", a: "dolphin", opts: ["dolphin", "monkey", "deer"] },
      {"q": "Where does the monkey live?", "record": true, "say": "In the jungle", "answers": ["In the jungle", "Jungle", "The jungle"], "img": "🐬", "after": "The monkey lives in the jungle."}
    ],
    sort: { say: 'Where does it live?', boxes: [['jungle','🌴'],['sea','🌊'],['forest','🌲']],
            items: [['monkey','🐒','jungle'],['parrot','🦜','jungle'],['dolphin','🐬','sea'],['fish','🐟','sea'],['deer','🦌','forest'],['bear','🐻','forest']] },
    peek: { say: 'Find the {w}!', words: ['monkey','dolphin','deer'] },
    trace: ["J", "j", "3"]
  },
  {
    /* Crickets 3 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k3-beach', start: '2027-06-07', title: "At the Beach", es: "En la playa",
    icon: "🦀",
    acts: ["story", "listen", "scene", "bubble", "quiz", "memory", "trace"],
    story: {
      pages: [
        { img: "🦀", text: "At the Beach" },
        { img: "🏖️", text: "I went to the **beach**." },
        { img: "🏰", text: "I made a **sandcastle**." },
        { img: "⭐", text: "I saw a **crab** and a **starfish**!" }
      ]
    },
    words: [["beach", "🏖️", "beaches"], ["sandcastle", "🏰", "sandcastles"], ["crab", "🦀", "crabs"], ["starfish", "⭐", "starfish"], ["shell", "🐚", "shells"]],
    scene: { bg: 'beach', say: 'Put the {w} at the beach!', items: [['crab','🦀',28,82],['starfish','⭐',70,86],['shell','🐚',48,76],['sandcastle','🏰',18,68],['boat','⛵',62,48],['sun','☀️',84,14]] },
    questions: [
      { q: "What did I make?", a: "sandcastle", opts: ["sandcastle", "crab", "shell"] },
      {"q": "What did you see at the beach?", "record": true, "say": "A crab", "answers": ["A crab", "Crab", "A starfish", "I saw a crab"], "img": "🦀", "after": "I saw a crab and a starfish!"}
    ],
    trace: ["C", "c", "4"]
  },
  {
    /* Crickets 3 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k3-dad', start: '2027-06-14', title: "My Dad", es: "Mi papá",
    icon: "⚽",
    acts: ['story','card','listen','bubble','quiz','memory','trace'],
    story: {
      pages: [
        { img: "⚽", text: "My Dad" },
        { img: "👨", text: "This is my **dad**." },
        { img: "⚽", text: "My dad and I **play** **ball**." },
        { img: "⚽", text: "I **love** you, Dad!" }
      ]
    },
    words: [["dad", "👨", "dads"], ["ball", "⚽", "balls"], ["heart", "❤️", "hearts"], ["play", "🤾", "", "Play!"]],
    questions: [
      { q: "What do we play with?", a: "ball", opts: ["ball", "heart", "dad"] },
      {"q": "Who is this?", "record": true, "say": "My dad", "answers": ["My dad", "Dad", "This is my dad"], "img": "⚽", "after": "This is my dad."}
    ],
    card: { to: 'Dad', title: 'I love you, Dad!', say: 'I love you, Dad!', word: 'I love you Dad', file: 'tarjeta-papa',
            stickers: ['❤️','⚽','⭐','🏆','🚗','🌈','👔','😎'], edge: '#2B5FE0', bg1: '#DDEBFF', bg2: '#FFF4D6', ink: '#2B5FE0' },
    trace: ["D", "d", "5"]
  },
  {
    /* Crickets 3 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k3-summer', start: '2027-06-21', title: "Summer Is Here!", es: "¡Llegó el verano!",
    icon: "☀️",
    acts: ['story','listen','bubble','quiz','memory','trace'],
    story: {
      pages: [
        { img: "☀️", text: "Summer Is Here!" },
        { img: "☀️", text: "It is **summer**. It is **hot**!" },
        { img: "🏊", text: "I go **swimming**." },
        { img: "🍦", text: "I eat **ice cream**!" }
      ]
    },
    words: [["sun", "☀️", "suns"], ["swimming", "🏊", "", "Swimming!"], ["ice cream", "🍦", "ice creams"], ["beach", "🏖️", "beaches"]],
    questions: [
      { q: "What do I eat?", a: "ice cream", opts: ["ice cream", "sun", "beach"] },
      {"q": "Is summer hot or cold?", "record": true, "say": "Hot", "answers": ["Hot", "It is hot", "Summer is hot"], "img": "☀️", "after": "It is summer. It is hot!"}
    ],
    trace: ["S", "s", "6"]
  },
  {
    /* Crickets 3 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k3-friend', start: '2027-06-28', title: "My Friend", es: "Mi amiga",
    icon: "👧",
    acts: ['story','listen','bubble','quiz','memory','trace'],
    story: {
      pages: [
        { img: "👧", text: "My Friend" },
        { img: "👧", text: "This is my **friend**." },
        { img: "💇", text: "She has **long**, **curly** **hair**." },
        { img: "🤸", text: "We **play** together!" }
      ]
    },
    words: [["friend", "👧", "friends"], ["hair", "💇"], ["play", "🤸", "", "Play!"], ["ball", "⚽", "balls"]],
    questions: [
      { q: "Which is my friend?", a: "friend", opts: ["friend", "ball", "hair"] },
      {"q": "What does she look like?", "record": true, "say": "She has long hair", "answers": ["She has long hair", "Long hair", "Curly hair", "She has curly hair", "She has long, curly hair"], "img": "👧", "after": "She has long, curly hair."}
    ],
    trace: ["F", "f", "7"]
  },
  {
    /* Crickets 3 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k3-goodbye', start: '2027-07-05', title: "Goodbye, Kinder 3!", es: "¡Adiós, Kínder 3!",
    icon: "🎓",
    acts: ["story", "listen", "bubble", "quiz", "memory", "trace", "album"],
    story: {
      pages: [
        { img: "🎓", text: "Goodbye, Kinder 3!" },
        { img: "🎓", text: "**Goodbye**, Kinder 3!" },
        { img: "🎓", text: "I am going to **first grade**." },
        { img: "🎓", text: "**Thank you**, teacher!" }
      ]
    },
    words: [["school", "🏫", "schools"], ["teacher", "🧑‍🏫", "teachers"], ["backpack", "🎒", "backpacks"], ["graduation", "🎓"]],
    questions: [
      { q: "Which is the backpack?", a: "backpack", opts: ["backpack", "school", "teacher"] },
      {"q": "What do you say to your teacher?", "record": true, "say": "Thank you", "answers": ["Thank you", "Thank you teacher", "Thanks"], "img": "🎓", "after": "Thank you, teacher!"}
    ],
    trace: ["G", "g", "8"]
  }
],

/* ---------- Kinder 2 ---------- */
K2: [
  {
    id: '2026-k2-w1-caterpillar', start: '2026-12-07', title: 'Little Caterpillar', es: 'La pequeña oruga',
    icon: '/tarea/stories/caterpillar/caterpillar.jpg',
    acts: ['story','bubble','listen','count','quiz'],
    /* pictures used in Listen & tap: words from the list below, or [word, picture] */
    listen: ['caterpillar','leaf','butterfly',
             ['eat',   '/tarea/stories/caterpillar/eat.jpg',   '', 'Which picture is eat?'],
             ['sleep', '/tarea/stories/caterpillar/sleep.jpg', '', 'Which picture is sleep?']],
    /* pictures used in the Bubbles game: words from the list above, or [word, picture] */
    bubble: ['caterpillar','leaf','butterfly',
             ['eat',   '/tarea/stories/caterpillar/eat.jpg',   ''],
             ['sleep', '/tarea/stories/caterpillar/sleep.jpg', '']],
    story: {
      pages: [
        { img: '/tarea/stories/caterpillar/cover.jpg', text: 'Little Caterpillar' },
        { img: '/tarea/stories/caterpillar/p1.jpg',    text: 'The **caterpillar** is **green**.' },
        { img: '/tarea/stories/caterpillar/p2.jpg',    text: 'She eats a **leaf**.' },
        { img: '/tarea/stories/caterpillar/p3.jpg',    text: 'She **sleeps**.' },
        { img: '/tarea/stories/caterpillar/p4.jpg',    text: 'Now she is a **butterfly**!' }
      ]
    },
    words: [['caterpillar','/tarea/stories/caterpillar/caterpillar.jpg','caterpillars'],['leaf','/tarea/stories/caterpillar/leaf.jpg','leaves'],['butterfly','/tarea/stories/caterpillar/butterfly.jpg','butterflies'],
            ['flower','/tarea/stories/caterpillar/flower.jpg','flowers'],['apple','/tarea/stories/caterpillar/apple.jpg','apples'],['sun','/tarea/stories/caterpillar/sun.jpg','suns']],
    questions: [
      { q: 'What color is the caterpillar?', record: true, say: 'Green', img: '/tarea/stories/caterpillar/p1.jpg', after: 'The caterpillar is green.' },   // answered out loud
      { q: 'What color is the butterfly?', record: true, say: 'The butterfly is purple', img: '/tarea/stories/caterpillar/p4.jpg' },   // answered out loud
      { q: 'What does she eat?', a: 'leaf',      opts: ['leaf','apple','flower'] },
      { q: 'What is the caterpillar doing?', record: true, say: 'Sleeping', answers: ['Sleeping', 'She is sleeping'], img: '/tarea/stories/caterpillar/p3.jpg' }   // answered out loud, one word or the sentence
    ],
    countScene: {
      img: '/tarea/stories/caterpillar/count.jpg',
      questions: [
        { q: 'How many caterpillars?', a: 3 },
        { q: 'How many butterflies?',  a: 4 },
        { q: 'How many flowers?',      a: 5 },
        { q: 'How many leaves?',       a: 2 }
      ]
    },
    colors: ['green','red','yellow','blue'], countMax: 5, trace: ['C','c','1']
  },
  {
    id: '2026-k2-w2-bee', start: '2026-12-14', title: 'Little Bee', es: 'La pequeña abeja',
    icon: '/tarea/stories/bee/bee.jpg',
    acts: ['story','bubble','listen','count','quiz','colors'],
    story: {
      review: ['bee','wings','flower','honey'],
      pages: [
        { img: '/tarea/stories/bee/cover.jpg', text: 'Little Bee' },
        { img: '/tarea/stories/bee/p1.jpg', text: 'The **bee** is **yellow**.' },
        { img: '/tarea/stories/bee/p2.jpg', text: 'The **bee** has **wings**.' },
        { img: '/tarea/stories/bee/p3.jpg', text: 'The **bee** can **fly**!' }
      ]
    },
    words: [['bee','/tarea/stories/bee/bee.jpg','bees'],['wings','/tarea/stories/bee/wings.jpg','wings'],['flower','/tarea/stories/bee/flower.jpg','flowers'],
            ['honey','/tarea/stories/bee/honey.jpg','honey'],['butterfly','/tarea/stories/caterpillar/butterfly.jpg','butterflies'],['sun','/tarea/stories/caterpillar/sun.jpg','suns']],
    bubble: ['bee','wings','flower','honey','butterfly'],
    questions: [
      { q: 'What has wings?', a: 'bee', opts: ['bee','flower','honey'] },
      { q: 'What can fly?',   a: 'bee', opts: ['bee','flower','sun'] }
    ],
    count: [['bee','/tarea/stories/bee/bee.jpg','bees'],['flower','/tarea/stories/bee/flower.jpg','flowers'],['butterfly','/tarea/stories/caterpillar/butterfly.jpg','butterflies']],
    colors: ['yellow','red','blue','green'], countMax: 5
  },
  {
    /* written by Teacher Gina (not a booklet) */
    id: '2027-k2-monkey', start: '2027-01-11', title: 'The Monkey', es: 'El mono',
    icon: '/tarea/stories/monkey/monkey.jpg', cover: '/tarea/stories/monkey/cover.jpg',
    acts: ['story','listen','bubble','sort','quiz','tpr','count','colors','memory','trace'],
    story: {
      pages: [
        { img: '/tarea/stories/monkey/cover.jpg', text: 'The Monkey' },
        { img: '/tarea/stories/monkey/p1.jpg',    text: 'The **monkey** likes to eat **red** **apples**.' },
        { img: '/tarea/stories/monkey/p2.jpg',    text: 'The **monkey** likes to eat **yellow** **bananas**.' },
        { img: '/tarea/stories/monkey/p3.jpg',    text: "The **monkey** doesn't like to eat **yellow** **crayons**." }
      ]
    },
    words: [['monkey','/tarea/stories/monkey/monkey.jpg','monkeys'],['apple','/tarea/stories/monkey/apple.jpg','apples'],['banana','/tarea/stories/monkey/banana.jpg','bananas'],
            ['crayon','/tarea/stories/monkey/crayon.jpg','crayons'],['box','/tarea/stories/monkey/box.jpg','boxes']],
    /* Yum or yuck: drag each picture to the monkey who wants it. items: [word, picture, box] */
    sort: { say: 'Does the monkey like to eat it?', boxes: [['Yum!','/tarea/stories/monkey/monkey-yum.jpg'],['Yuck!','/tarea/stories/monkey/monkey-yuck.jpg']],
            items: [['apple','/tarea/stories/monkey/apple.jpg','Yum!'], ['banana','/tarea/stories/monkey/banana.jpg','Yum!'], ['orange','/tarea/stories/monkey/orange.jpg','Yum!'],
                    ['crayon','/tarea/stories/monkey/crayon.jpg','Yuck!'], ['shoe','/tarea/stories/monkey/shoe.jpg','Yuck!'], ['book','/tarea/stories/monkey/book.jpg','Yuck!']] },
    questions: [
      { q: 'What does the monkey like to eat?', a: 'banana', opts: ['banana','crayon','shoe'] },
      { q: 'What color are the apples?', record: true, say: 'Red', answers: ['Red','They are red'], img: '/tarea/stories/monkey/p1.jpg', after: 'The apples are red.' },   // answered out loud
      { q: 'Does the monkey like to eat crayons?', record: true, say: 'No', answers: ['No'], img: '/tarea/stories/monkey/p3.jpg', after: "No! The monkey doesn't like to eat crayons." }
    ],
    directions: [
      { say: 'Give the banana to the monkey.', item: 'banana', to: 'monkey' },
      { say: 'Give the apple to the monkey.',  item: 'apple',  to: 'monkey' },
      { say: 'Put the crayon in the box.',     item: 'crayon', to: 'box' }
    ],
    count: [['monkey','/tarea/stories/monkey/monkey.jpg','monkeys'],['apple','/tarea/stories/monkey/apple.jpg','apples'],['banana','/tarea/stories/monkey/banana.jpg','bananas'],['crayon','/tarea/stories/monkey/crayon.jpg','crayons']], countMax: 5,
    colors: ['yellow','red'],
    trace: ['M','m','2']
  },
  {
    /* written by Teacher Gina: sweet and sour */
    id: '2027-k2-sweet-sour', start: '2027-01-18', title: 'Sweet and Sour', es: 'Dulce y ácido',
    icon: '/tarea/stories/sweetsour/lemon.jpg', cover: '/tarea/stories/sweetsour/cover.jpg',
    acts: ['story','listen','bubble','sort','quiz','count','memory','trace'],
    story: {
      pages: [
        { img: '/tarea/stories/sweetsour/cover.jpg', text: 'Sweet and Sour' },
        { img: '/tarea/stories/sweetsour/p1.jpg',    text: 'My **sister** likes **sweet** food.' },
        { img: '/tarea/stories/sweetsour/p2.jpg',    text: 'I like **sour** food.' },
        { img: '/tarea/stories/sweetsour/p3.jpg',    text: "My **mother** doesn't like **sour** food." }
      ]
    },
    words: [['sister','/tarea/stories/sweetsour/sister.jpg'],['mother','/tarea/stories/family/mother.jpg'],['candy','/tarea/stories/sweetsour/candy.jpg','candies'],['cake','/tarea/stories/sweetsour/cake.jpg','cakes'],
            ['lemon','/tarea/stories/sweetsour/lemon.jpg','lemons'],['pickle','/tarea/stories/sweetsour/pickle.jpg','pickles']],
    /* Sweet or sour: drag each food to its box. items: [word, picture, box] */
    sort: { say: 'Is it sweet or sour?', boxes: [['sweet','/tarea/stories/sweetsour/sweet.jpg'],['sour','/tarea/stories/sweetsour/sour.jpg']],
            items: [['candy','/tarea/stories/sweetsour/candy.jpg','sweet'], ['cake','/tarea/stories/sweetsour/cake.jpg','sweet'], ['ice cream','/tarea/stories/sweetsour/icecream.jpg','sweet'],
                    ['lemon','/tarea/stories/sweetsour/lemon.jpg','sour'], ['lime','/tarea/stories/sweetsour/lime.jpg','sour'], ['pickle','/tarea/stories/sweetsour/pickle.jpg','sour']] },
    questions: [
      { q: 'What does my sister like?', a: 'candy', opts: ['candy','lemon','pickle'] },
      { q: 'Is a lemon sweet or sour?', record: true, say: 'Sour', answers: ['Sour','It is sour'], img: '/tarea/stories/sweetsour/lemon.jpg', after: 'A lemon is sour.' },
      { q: 'Does my mother like sour food?', record: true, say: 'No', answers: ['No'], img: '/tarea/stories/sweetsour/p3.jpg', after: "No! My mother doesn't like sour food." }
    ],
    count: [['lemon','/tarea/stories/sweetsour/lemon.jpg','lemons'],['candy','/tarea/stories/sweetsour/candy.jpg','candies'],['cake','/tarea/stories/sweetsour/cake.jpg','cakes']], countMax: 5,
    trace: ['S','s','5']
  },
  {
    /* Crickets 2 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k2-favorite-food', start: '2027-01-25', title: "My Favorite Food", es: "Mi comida favorita",
    icon: "🍕",
    acts: ["story", "listen", "bubble", "quiz", "memory", "trace"],
    story: {
      pages: [
        { img: "🍕", text: "My Favorite Food" },
        { img: "🍕", text: "I like **pizza**." },
        { img: "🍕", text: "My sister likes **hot dogs**." },
        { img: "🌽", text: "My **favorite** food is **corn**!" }
      ]
    },
    words: [["pizza", "🍕", "pizzas"], ["hot dog", "🌭", "hot dogs"], ["corn", "🌽"], ["hamburger", "🍔", "hamburgers"], ["soup", "🍲"], ["fish", "🐟", "fish"]],
    questions: [
      { q: "What is my favorite food?", a: "corn", opts: ["corn", "pizza", "hot dog"] },
      {"q": "Do you like pizza?", "record": true, "say": "Yes I do", "answers": ["Yes I do", "Yes", "No I dont", "No"], "img": "🍕", "after": "Yum! I like pizza!"}
    ],
    trace: ["P", "p", "3"]
  },
  {
    /* Crickets 2 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k2-breakfast', start: '2027-02-01', title: "Breakfast", es: "El desayuno",
    icon: "🍳",
    acts: ["story", "listen", "bubble", "quiz", "memory", "trace"],
    story: {
      pages: [
        { img: "🍳", text: "Breakfast" },
        { img: "🍳", text: "I eat **eggs** for **breakfast**." },
        { img: "🧃", text: "I drink **orange juice**." },
        { img: "🍲", text: "I eat **soup** for **dinner**!" }
      ]
    },
    words: [["eggs", "🍳"], ["orange juice", "🧃"], ["soup", "🍲"], ["bread", "🍞"], ["milk", "🥛"], ["sandwich", "🥪", "sandwiches"]],
    questions: [
      { q: "What do I drink?", a: "orange juice", opts: ["orange juice", "eggs", "soup"] },
      {"q": "What do you eat for breakfast?", "record": true, "say": "Eggs", "answers": ["Eggs", "Bread", "Milk", "I eat eggs", "Cereal"], "img": "🍳", "after": "Yum! Breakfast!"}
    ],
    trace: ["E", "e", "4"]
  },
  {
    /* Crickets 2 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k2-family', start: '2027-02-08', title: "My Family", es: "Mi familia",
    icon: "👨‍👩‍👧‍👦",
    acts: ["story", "listen", "count", "bubble", "quiz", "memory", "trace"],
    story: {
      pages: [
        { img: "👨‍👩‍👧‍👦", text: "My Family" },
        { img: "👨", text: "This is my **mom** and my **dad**." },
        { img: "👶", text: "This is my **brother** and my **baby** sister." },
        { img: "👨‍👩‍👧‍👦", text: "There are **five** people in my family!" }
      ]
    },
    words: [["mom", "👩", "moms"], ["dad", "👨", "dads"], ["brother", "👦", "brothers"], ["baby", "👶", "babies"], ["grandma", "👵", "grandmas"], ["grandpa", "👴", "grandpas"]],
    count: [['baby','👶','babies'],['brother','👦','brothers'],['grandma','👵','grandmas']], countMax: 5,
    questions: [
      { q: "Which is the baby?", a: "baby", opts: ["baby", "brother", "dad"] },
      {"q": "Who is this?", "record": true, "say": "My mom", "answers": ["My mom", "Mom", "This is my mom"], "img": "👨‍👩‍👧‍👦", "after": "This is my mom."}
    ],
    trace: ["F", "f", "5"]
  },
  {
    /* Crickets 2 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k2-rooms', start: '2027-02-15', title: "My House", es: "Mi casa",
    icon: "🏠",
    acts: ["story", "listen", "sort", "bubble", "quiz", "memory", "trace"],
    story: {
      pages: [
        { img: "🏠", text: "My House" },
        { img: "🍳", text: "This is the **kitchen**." },
        { img: "🛏️", text: "This is my **bedroom**." },
        { img: "🛋️", text: "I watch TV in the **living room**!" }
      ]
    },
    words: [["kitchen", "🍳"], ["bedroom", "🛏️", "bedrooms"], ["living room", "🛋️"], ["bathroom", "🛁", "bathrooms"], ["TV", "📺"]],
    sort: { say: 'Where does it go?', boxes: [['kitchen','🍳'],['bedroom','🛏️'],['bathroom','🛁']],
            items: [['plate','🍽️','kitchen'],['spoon','🥄','kitchen'],['teddy bear','🧸','bedroom'],['socks','🧦','bedroom'],['toothbrush','🪥','bathroom'],['soap','🧼','bathroom']] },
    questions: [
      { q: "Where do I sleep?", a: "bedroom", opts: ["bedroom", "kitchen", "bathroom"] },
      {"q": "What is your favorite room?", "record": true, "say": "My bedroom", "answers": ["My bedroom", "Bedroom", "Kitchen", "The kitchen", "Living room", "The living room"], "img": "🏠", "after": "I like my bedroom!"}
    ],
    trace: ["K", "k", "6"]
  },
  {
    /* Crickets 2 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k2-houses', start: '2027-02-22', title: "Houses", es: "Casas",
    icon: "🏡",
    acts: ["story", "listen", "bubble", "quiz", "memory", "trace"],
    story: {
      pages: [
        { img: "🏡", text: "Houses" },
        { img: "🏙️", text: "This is a **house** in the **city**." },
        { img: "🧊", text: "This is an **igloo**. It is **cold**!" },
        { img: "🏢", text: "I live in an **apartment**!" }
      ]
    },
    words: [["house", "🏡", "houses"], ["city", "🏙️"], ["igloo", "🧊", "igloos"], ["apartment", "🏢", "apartments"], ["farm", "🚜", "farms"]],
    questions: [
      { q: "Which house is cold?", a: "igloo", opts: ["igloo", "house", "apartment"] },
      {"q": "Where do you live?", "record": true, "say": "In a house", "answers": ["In a house", "House", "In an apartment", "Apartment"], "img": "🏡", "after": "I live in a house!"}
    ],
    trace: ["H", "h", "7"]
  },
  {
    /* Crickets 2 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k2-on-under', start: '2027-03-01', title: "Where Is the Cat?", es: "¿Dónde está el gato?",
    icon: "🐱",
    acts: ["story", "listen", "bubble", "quiz", "memory", "trace"],
    story: {
      pages: [
        { img: "🐱", text: "Where Is the Cat?" },
        { img: "🛏️", text: "The **cat** is **on** the **bed**." },
        { img: "🪑", text: "The **ball** is **under** the **chair**." },
        { img: "🛏️", text: "My **toys** are **under** the **bed**!" }
      ]
    },
    words: [["cat", "🐱", "cats"], ["ball", "⚽", "balls"], ["toys", "🧸"], ["bed", "🛏️", "beds"], ["chair", "🪑", "chairs"]],
    questions: [
      { q: "What is on the bed?", a: "cat", opts: ["cat", "ball", "chair"] },
      {"q": "Where is the cat?", "record": true, "say": "On the bed", "answers": ["On the bed", "The cat is on the bed", "Bed"], "img": "🐱", "after": "The cat is on the bed."}
    ],
    trace: ["C", "c", "8"]
  },
  {
    /* Crickets 2 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k2-fun-places', start: '2027-03-08', title: "Fun Places", es: "Lugares divertidos",
    icon: "🎪",
    acts: ["story", "listen", "bubble", "quiz", "memory", "trace"],
    story: {
      pages: [
        { img: "🎪", text: "Fun Places" },
        { img: "🦒", text: "Let's go to the **zoo**!" },
        { img: "🎪", text: "Let's go to the **circus**!" },
        { img: "🎬", text: "Let's go to the **movies**!" }
      ]
    },
    words: [["zoo", "🦒", "zoos"], ["circus", "🎪"], ["movies", "🎬"], ["popcorn", "🍿"], ["lion", "🦁", "lions"]],
    questions: [
      { q: "Where do we eat popcorn?", a: "movies", opts: ["movies", "zoo", "circus"] },
      {"q": "Where do you want to go?", "record": true, "say": "The zoo", "answers": ["The zoo", "Zoo", "The circus", "Circus", "The movies", "Movies"], "img": "🎪", "after": "Let's go!"}
    ],
    trace: ["Z", "z", "9"]
  },
  {
    /* Crickets 2 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k2-amusement-park', start: '2027-03-15', title: "The Amusement Park", es: "La feria",
    icon: "🎡",
    acts: ["story", "listen", "bubble", "quiz", "memory", "trace"],
    story: {
      pages: [
        { img: "🎡", text: "The Amusement Park" },
        { img: "🎡", text: "I like the **Ferris wheel**." },
        { img: "🎢", text: "I like the **roller coaster**." },
        { img: "🛝", text: "I like the **slide**!" }
      ]
    },
    words: [["Ferris wheel", "🎡"], ["roller coaster", "🎢", "roller coasters"], ["slide", "🛝", "slides"], ["carousel", "🎠", "carousels"], ["balloon", "🎈", "balloons"]],
    questions: [
      { q: "Which is the roller coaster?", a: "roller coaster", opts: ["roller coaster", "Ferris wheel", "slide"] },
      {"q": "What do you like?", "record": true, "say": "The slide", "answers": ["The slide", "Slide", "The Ferris wheel", "The roller coaster", "I like the slide"], "img": "🎡", "after": "Wheee! Fun!"}
    ],
    trace: ["F", "f", "1"]
  },
  {
    /* Crickets 2 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k2-circus', start: '2027-03-22', title: "At the Circus", es: "En el circo",
    icon: "🤡",
    acts: ["story", "listen", "bubble", "quiz", "memory", "trace"],
    story: {
      pages: [
        { img: "🤡", text: "At the Circus" },
        { img: "🤡", text: "The **clown** is **funny**." },
        { img: "🎩", text: "The **magician** does a **magic trick**." },
        { img: "🐴", text: "The **dancer** rides a **horse**!" }
      ]
    },
    words: [["clown", "🤡", "clowns"], ["magician", "🎩", "magicians"], ["dancer", "💃", "dancers"], ["horse", "🐴", "horses"], ["juggler", "🤹", "jugglers"]],
    questions: [
      { q: "Who rides a horse?", a: "dancer", opts: ["dancer", "clown", "magician"] },
      {"q": "Is the clown funny?", "record": true, "say": "Yes", "answers": ["Yes", "Yes he is", "Yes it is"], "img": "🤡", "after": "The clown is funny!"}
    ],
    trace: ["C", "c", "2"]
  },
  {
    /* Crickets 2 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k2-i-can', start: '2027-03-29', title: "I Can!", es: "¡Yo puedo!",
    icon: "👏",
    acts: ["story", "listen", "action", "bubble", "quiz", "memory", "trace"],
    story: {
      pages: [
        { img: "👏", text: "I Can!" },
        { img: "👏", text: "I can **clap**." },
        { img: "🤸", text: "I can **jump**." },
        { img: "🤹", text: "Can you **juggle**? No, I can't!" }
      ]
    },
    words: [["clap", "👏", "", "Clap!"], ["jump", "🤸", "", "Jump!"], ["juggle", "🤹", "", "Juggle!"], ["dance", "💃", "", "Dance!"], ["sing", "🎤", "", "Sing!"]],
    actions: [['clap','👏','Clap, clap, clap!'],['jump','🤸','Jump, jump, jump!'],['dance','💃','Dance!'],['sing','🎤','Sing la la la!']],
    questions: [
      { q: "What can I do?", a: "clap", opts: ["clap", "juggle", "sing"] },
      {"q": "Can you jump?", "record": true, "say": "Yes I can", "answers": ["Yes I can", "Yes", "No I cant"], "img": "👏", "after": "Jump, jump, jump!"}
    ],
    trace: ["J", "j", "3"]
  },
  {
    /* Crickets 2 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k2-farm', start: '2027-04-05', title: "On the Farm", es: "En la granja",
    icon: "🐄",
    acts: ["story", "listen", "peek", "bubble", "quiz", "memory", "trace"],
    story: {
      pages: [
        { img: "🐄", text: "On the Farm" },
        { img: "🐄", text: "This is a **cow**." },
        { img: "🐄", text: "These are **ducks**." },
        { img: "🐐", text: "This is a **goat**!" }
      ]
    },
    words: [["cow", "🐄", "cows"], ["duck", "🦆", "ducks"], ["goat", "🐐", "goats"], ["sheep", "🐑", "sheep"], ["hen", "🐔", "hens"], ["horse", "🐴", "horses"]],
    peek: { say: 'Find the {w}!' },
    questions: [
      { q: "Which is the goat?", a: "goat", opts: ["goat", "cow", "sheep"] },
      {"q": "What is this?", "record": true, "say": "A cow", "answers": ["A cow", "Cow", "It is a cow", "This is a cow"], "img": "🐄", "after": "This is a cow. Moo!"}
    ],
    trace: ["D", "d", "4"]
  },
  {
    /* Crickets 2 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k2-baby-animals', start: '2027-04-12', title: "Baby Animals", es: "Animales bebés",
    icon: "🐣",
    acts: ["story", "listen", "bubble", "quiz", "memory", "trace"],
    story: {
      pages: [
        { img: "🐣", text: "Baby Animals" },
        { img: "🐄", text: "The **calf** is the **cow**'s baby." },
        { img: "🦆", text: "The **duckling** is the **duck**'s baby." },
        { img: "🐔", text: "The **chick** is the **hen**'s baby!" }
      ]
    },
    words: [["calf", "🐮", "calves"], ["cow", "🐄", "cows"], ["duckling", "🐥", "ducklings"], ["duck", "🦆", "ducks"], ["chick", "🐣", "chicks"], ["hen", "🐔", "hens"]],
    /* Memory: find each mom and her baby */
    memory: [['cow','🐄','🐮'],['hen','🐔','🐣'],['duck','🦆','🐥'],['dog','🐕','🐶'],['cat','🐈','🐱']],
    questions: [
      { q: "Who is the hen's baby?", a: "chick", opts: ["chick", "calf", "duckling"] },
      {"q": "What is the cow's baby?", "record": true, "say": "A calf", "answers": ["A calf", "Calf", "The calf"], "img": "🐣", "after": "The calf is the cow's baby."}
    ],
    trace: ["B", "b", "5"]
  },
  {
    /* Crickets 2 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k2-busy-farm', start: '2027-05-03', title: "Busy Farm", es: "La granja ocupada",
    icon: "🥚",
    acts: ["story", "listen", "peek", "bubble", "quiz", "memory", "trace"],
    story: {
      pages: [
        { img: "🥚", text: "Busy Farm" },
        { img: "🥚", text: "I **collect** the **eggs**." },
        { img: "🐄", text: "I **milk** the **cow**." },
        { img: "🐑", text: "I **feed** the **sheep**!" }
      ]
    },
    words: [["eggs", "🥚"], ["cow", "🐄", "cows"], ["sheep", "🐑", "sheep"], ["milk", "🥛"], ["hen", "🐔", "hens"], ["horse", "🐴", "horses"]],
    peek: { say: 'Find the {w}!', words: ['cow','sheep','hen','horse'] },
    questions: [
      { q: "What do I collect?", a: "eggs", opts: ["eggs", "milk", "sheep"] },
      {"q": "What does the cow give us?", "record": true, "say": "Milk", "answers": ["Milk", "The cow gives milk"], "img": "🥚", "after": "Milk! Yum!"}
    ],
    trace: ["M", "m", "6"]
  },
  {
    /* Crickets 2 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k2-mom', start: '2027-05-10', title: "I Love My Mom", es: "Quiero a mi mamá",
    icon: "💐",
    acts: ["story", "card", "listen", "bubble", "quiz", "memory", "trace"],
    story: {
      pages: [
        { img: "💐", text: "I Love My Mom" },
        { img: "👩", text: "This is my **mom**." },
        { img: "💐", text: "My mom **sings** to me." },
        { img: "💐", text: "I **love** you, Mom!" }
      ]
    },
    words: [["mom", "👩", "moms"], ["sing", "🎤", "", "Sing!"], ["heart", "❤️", "hearts"], ["flower", "🌷", "flowers"]],
    card: { to: 'Mom', title: 'I love you, Mom!', say: 'I love you, Mom!', word: 'I love you Mom', file: 'tarjeta-mama',
            stickers: ['❤️','💐','🌷','⭐','🦋','🌈','🎀','😘'] },
    questions: [
      { q: "Which is the heart?", a: "heart", opts: ["heart", "flower", "mom"] },
      {"q": "Who is this?", "record": true, "say": "My mom", "answers": ["My mom", "Mom", "This is my mom"], "img": "💐", "after": "This is my mom."}
    ],
    trace: ["M", "m", "7"]
  },
  {
    /* Crickets 2 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k2-neat', start: '2027-05-17', title: "Ready for School", es: "Listo para la escuela",
    icon: "🪥",
    acts: ["story", "listen", "bubble", "quiz", "memory", "trace"],
    story: {
      pages: [
        { img: "🪥", text: "Ready for School" },
        { img: "🪥", text: "I **brush** my **hair**." },
        { img: "🪥", text: "I **brush** my **teeth**." },
        { img: "👟", text: "I put on my **shoes**!" }
      ]
    },
    words: [["hairbrush", "🪮", "hairbrushes"], ["toothbrush", "🪥", "toothbrushes"], ["shoes", "👟"], ["soap", "🧼"], ["clothes", "👕"]],
    questions: [
      { q: "What do I brush my teeth with?", a: "toothbrush", opts: ["toothbrush", "hairbrush", "soap"] },
      {"q": "Can you brush your teeth?", "record": true, "say": "Yes I can", "answers": ["Yes I can", "Yes"], "img": "🪥", "after": "Brush, brush, brush!"}
    ],
    trace: ["T", "t", "8"]
  },
  {
    /* Crickets 2 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k2-sunny-rainy', start: '2027-05-24', title: "Sunny Day, Rainy Day", es: "Día de sol, día de lluvia",
    icon: "🌦️",
    acts: ["story", "listen", "sort", "bubble", "quiz", "memory", "trace"],
    story: {
      pages: [
        { img: "🌦️", text: "Sunny Day, Rainy Day" },
        { img: "🧢", text: "It's **sunny**! I wear my **cap**." },
        { img: "🥾", text: "It's **rainy**! I wear my **boots**." },
        { img: "☂️", text: "Where is my **umbrella**?" }
      ]
    },
    words: [["sunny", "☀️", "", "Sunny!"], ["rainy", "🌧️", "", "Rainy!"], ["cap", "🧢", "caps"], ["boots", "🥾"], ["umbrella", "☂️", "umbrellas"]],
    sort: { say: 'Sunny or rainy? What do you need?', boxes: [['sunny','☀️'],['rainy','🌧️']],
            items: [['cap','🧢','sunny'],['sunglasses','🕶️','sunny'],['ice cream','🍦','sunny'],['umbrella','☂️','rainy'],['boots','🥾','rainy'],['raincoat','🧥','rainy']] },
    questions: [
      { q: "What do I wear when it is rainy?", a: "boots", opts: ["boots", "cap", "umbrella"] },
      {"q": "What's the weather like?", "record": true, "say": "Sunny", "answers": ["Sunny", "It's sunny", "Rainy", "It's rainy", "Cloudy"], "img": "🌦️", "after": "Thank you!"}
    ],
    trace: ["U", "u", "9"]
  },
  {
    /* Crickets 2 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k2-wearing', start: '2027-05-31', title: "What Are You Wearing?", es: "¿Qué llevas puesto?",
    icon: "👕",
    acts: ["story", "listen", "colors", "bubble", "quiz", "memory", "trace"],
    story: {
      pages: [
        { img: "👕", text: "What Are You Wearing?" },
        { img: "👕", text: "I'm wearing a **yellow** **shirt**." },
        { img: "🩳", text: "I'm wearing **blue** **shorts**." },
        { img: "👒", text: "I'm wearing a **pink** **hat**!" }
      ]
    },
    words: [["shirt", "👕", "shirts"], ["shorts", "🩳"], ["hat", "👒", "hats"], ["dress", "👗", "dresses"], ["shoes", "👟"]],
    colors: ['yellow','blue','pink'],
    questions: [
      { q: "Which is the hat?", a: "hat", opts: ["hat", "shirt", "shorts"] },
      {"q": "What color is your shirt?", "record": true, "say": "Blue", "answers": ["Blue", "Red", "Yellow", "Green", "White", "Pink", "Orange", "Purple", "Black"], "img": "👕", "after": "Nice shirt!"}
    ],
    trace: ["S", "s", "1"]
  },
  {
    /* Crickets 2 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k2-pet-sick', start: '2027-06-07', title: "My Pet Is Sick", es: "Mi mascota está enferma",
    icon: "🐶",
    acts: ["story", "listen", "riddle", "bubble", "quiz", "memory", "trace"],
    story: {
      pages: [
        { img: "🐶", text: "My Pet Is Sick" },
        { img: "🐶", text: "My **dog** is **sick**." },
        { img: "🩺", text: "We go to the **vet**." },
        { img: "🐶", text: "Now my dog is **happy**!" }
      ]
    },
    words: [["dog", "🐶", "dogs"], ["vet", "🩺", "vets"], ["doctor", "🧑‍⚕️", "doctors"], ["hospital", "🏥", "hospitals"], ["cat", "🐱", "cats"]],
    riddles: [['I help sick animals. Who am I?','vet'],['I say woof woof. Who am I?','dog'],['I say meow. Who am I?','cat'],['I help sick people. Who am I?','doctor']],
    questions: [
      { q: "Who helps my dog?", a: "vet", opts: ["vet", "hospital", "cat"] },
      {"q": "Is the dog happy now?", "record": true, "say": "Yes", "answers": ["Yes", "Yes it is", "Happy"], "img": "🐶", "after": "Now my dog is happy!"}
    ],
    trace: ["V", "v", "2"]
  },
  {
    /* Crickets 2 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k2-dad', start: '2027-06-14', title: "I Love My Dad", es: "Quiero a mi papá",
    icon: "⚽",
    acts: ["story", "card", "listen", "bubble", "quiz", "memory", "trace"],
    story: {
      pages: [
        { img: "⚽", text: "I Love My Dad" },
        { img: "👨", text: "This is my **dad**." },
        { img: "⚽", text: "My dad and I **play** **ball**." },
        { img: "⚽", text: "I **love** you, Dad!" }
      ]
    },
    words: [["dad", "👨", "dads"], ["ball", "⚽", "balls"], ["heart", "❤️", "hearts"], ["play", "🤾", "", "Play!"]],
    card: { to: 'Dad', title: 'I love you, Dad!', say: 'I love you, Dad!', word: 'I love you Dad', file: 'tarjeta-papa',
            stickers: ['❤️','⚽','⭐','🏆','🚗','🌈','👔','😎'], edge: '#2B5FE0', bg1: '#DDEBFF', bg2: '#FFF4D6', ink: '#2B5FE0' },
    questions: [
      { q: "What do we play with?", a: "ball", opts: ["ball", "heart", "dad"] },
      {"q": "Who is this?", "record": true, "say": "My dad", "answers": ["My dad", "Dad", "This is my dad"], "img": "⚽", "after": "This is my dad."}
    ],
    trace: ["D", "d", "3"]
  },
  {
    /* Crickets 2 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k2-garden', start: '2027-06-21', title: "My Garden", es: "Mi jardín",
    icon: "🌷",
    acts: ["story", "listen", "scene", "bubble", "quiz", "memory", "trace"],
    story: {
      pages: [
        { img: "🌷", text: "My Garden" },
        { img: "🌷", text: "These are **flowers**." },
        { img: "🐞", text: "This is a **ladybug**." },
        { img: "☀️", text: "Plants need **water** and **sun**!" }
      ]
    },
    words: [["flower", "🌷", "flowers"], ["ladybug", "🐞", "ladybugs"], ["water", "💧"], ["sun", "☀️"], ["tree", "🌳", "trees"]],
    scene: { bg: 'garden', say: 'Put the {w} in the picture!', items: [['flower','🌷',22,72],['ladybug','🐞',48,80],['tree','🌳',78,58],['sun','☀️',82,14],['bee','🐝',35,30],['butterfly','🦋',60,26]] },
    questions: [
      { q: "Which is the ladybug?", a: "ladybug", opts: ["ladybug", "flower", "tree"] },
      {"q": "What do plants need?", "record": true, "say": "Water", "answers": ["Water", "Sun", "Water and sun"], "img": "🌷", "after": "Plants need water and sun!"}
    ],
    trace: ["L", "l", "4"]
  },
  {
    /* Crickets 2 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k2-seed', start: '2027-06-28', title: "Let's Plant a Seed", es: "Sembremos una semilla",
    icon: "🌱",
    acts: ["story", "listen", "bubble", "quiz", "memory", "trace"],
    story: {
      pages: [
        { img: "🌱", text: "Let's Plant a Seed" },
        { img: "🕳️", text: "**First**, I dig a **hole**." },
        { img: "🌱", text: "**Then**, I put in the **seed**." },
        { img: "💧", text: "**Last**, I **water** it!" }
      ]
    },
    words: [["seed", "🌱", "seeds"], ["hole", "🕳️", "holes"], ["water", "💧"], ["flower", "🌻", "flowers"], ["sun", "☀️"]],
    questions: [
      { q: "What do I put in the hole?", a: "seed", opts: ["seed", "water", "flower"] },
      {"q": "What do seeds need?", "record": true, "say": "Water", "answers": ["Water", "Sun", "Water and sun"], "img": "🌱", "after": "Seeds need water!"}
    ],
    trace: ["S", "s", "5"]
  },
  {
    /* Crickets 2 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k2-goodbye', start: '2027-07-05', title: "See You in Kinder 3!", es: "¡Nos vemos en Kínder 3!",
    icon: "🎒",
    acts: ["story", "listen", "bubble", "quiz", "memory", "trace", "album"],
    story: {
      pages: [
        { img: "🎒", text: "See You in Kinder 3!" },
        { img: "🎒", text: "**Goodbye**, Kinder 2!" },
        { img: "🎒", text: "It's **summer**!" },
        { img: "🎒", text: "I am going to **Kinder 3**!" }
      ]
    },
    words: [["backpack", "🎒", "backpacks"], ["school", "🏫", "schools"], ["teacher", "🧑‍🏫", "teachers"], ["sun", "☀️"]],
    questions: [
      { q: "Which is the backpack?", a: "backpack", opts: ["backpack", "school", "sun"] },
      {"q": "What do you say?", "record": true, "say": "Goodbye", "answers": ["Goodbye", "Bye", "Goodbye Kinder 2"], "img": "🎒", "after": "Goodbye! See you in Kinder 3!"}
    ],
    trace: ["K", "k", "6"]
  }
],

/* ---------- Kinder 1 ---------- */
K1: [
  {
    id: '2026-k1-w1-crayons', start: '2026-12-07', title: 'My Crayons', es: 'Mis crayolas',
    icon: '/tarea/stories/crayons/red-crayon.jpg',
    acts: ['story','bubble','listen','count','colors'],
    story: {
      pages: [
        { img: '/tarea/stories/crayons/cover.jpg', text: 'My Crayons' },
        { img: '/tarea/stories/crayons/p1.jpg',    text: 'I have a **red** **crayon**.' },
        { img: '/tarea/stories/crayons/p2.jpg',    text: 'I have a **blue** **crayon**.' },
        { img: '/tarea/stories/crayons/p3.jpg',    text: 'I have a **yellow** **crayon**.' },
        { img: '/tarea/stories/crayons/p4.jpg',    text: 'I have a **pencil**!' }
      ]
    },
    words: [['red crayon','/tarea/stories/crayons/red-crayon.jpg','red crayons'],['blue crayon','/tarea/stories/crayons/blue-crayon.jpg','blue crayons'],
            ['yellow crayon','/tarea/stories/crayons/yellow-crayon.jpg','yellow crayons'],['green crayon','/tarea/stories/crayons/green-crayon.jpg','green crayons'],
            ['pencil','/tarea/stories/crayons/pencil.jpg','pencils']],
    countScene: {
      img: '/tarea/stories/crayons/count.jpg',
      questions: [
        { q: 'How many red crayons?',    a: 3 },
        { q: 'How many blue crayons?',   a: 2 },
        { q: 'How many yellow crayons?', a: 4 },
        { q: 'How many green crayons?',  a: 1 },
        { q: 'How many pencils?',        a: 2 }
      ]
    },
    colors: ['red','blue','yellow','green'], countMax: 4, trace: ['1','2','3']
  },
  {
    id: '2026-k1-w2-our-crayons', start: '2026-12-14', title: 'Our Crayons', es: 'Nuestras crayolas',
    icon: '/tarea/stories/crayons2/cover.jpg',
    acts: ['story','bubble','listen','count','quiz'],
    story: {
      pages: [
        { img: '/tarea/stories/crayons2/cover.jpg', text: 'Our Crayons' },
        { img: '/tarea/stories/crayons2/p1.jpg', text: 'The **teacher** has a **red** **crayon**.' },
        { img: '/tarea/stories/crayons2/p2.jpg', text: 'The **student** has a **blue** **crayon**.' },
        { img: '/tarea/stories/crayons2/p3.jpg', text: 'The **dog** has a **green** **crayon**.' }
      ]
    },
    words: [['teacher','/tarea/stories/crayons2/teacher.jpg?v=2','teachers'],['student','/tarea/stories/crayons2/student.jpg?v=2','students'],['dog','/tarea/stories/crayons2/dog.jpg?v=2','dogs'],
            ['red crayon','/tarea/stories/crayons2/red-crayon.jpg','red crayons'],['blue crayon','/tarea/stories/crayons2/blue-crayon.jpg','blue crayons'],
            ['green crayon','/tarea/stories/crayons2/green-crayon.jpg','green crayons']],
    questions: [
      { q: 'Who has the red crayon?',             a: 'teacher',    opts: ['teacher','student','dog'] },
      { q: 'Who has the green crayon?',           a: 'dog',        opts: ['teacher','student','dog'] },
      { q: 'Which crayon does the teacher have?', a: 'red crayon', opts: ['red crayon','blue crayon','green crayon'] }
    ],
    count: [['red crayon','/tarea/stories/crayons2/red-crayon.jpg','red crayons'],['blue crayon','/tarea/stories/crayons2/blue-crayon.jpg','blue crayons'],['green crayon','/tarea/stories/crayons2/green-crayon.jpg','green crayons']],
    colors: ['red','blue','green'], countMax: 4
  },
  {
    /* no date yet: the teacher gives it a week on the Teacher page -> Lecciones (draft = hidden from children until then).
       Story pictures: 3D illustrations in stories/fruit/; word pictures reuse the Milkshake stickers. */
    id: '2026-k1-fruit', start: '2027-01-11', title: 'My Fruit', es: 'Mi fruta',
    icon: '/tarea/stories/fruit/cover.jpg', cover: '/tarea/stories/fruit/cover.jpg',
    acts: ['story','bubble','listen','colors','count','quiz'],
    story: {
      pages: [
        { img: '/tarea/stories/fruit/cover.jpg',     text: 'My Fruit' },
        { img: '/tarea/stories/fruit/p1.jpg', text: 'The **apple** is **red**.' },
        { img: '/tarea/stories/fruit/p2.jpg', text: 'The **banana** is **yellow**.' },
        { img: '/tarea/stories/fruit/p3.jpg', text: 'The **orange** is **orange**.' },
        { img: '/tarea/stories/fruit/p4.jpg', text: 'I like **fruit**!' }
      ]
    },
    words: [['apple','/tarea/stories/milkshake/apple.jpg','apples'],['banana','/tarea/stories/milkshake/banana.jpg','bananas'],['orange','/tarea/stories/milkshake/orange.jpg','oranges']],
    questions: [
      { q: 'What color is the apple?',  a: 'red',    colors: true, img: '/tarea/stories/milkshake/apple.jpg', opts: ['red','yellow','orange'] },
      { q: 'What color is the banana?', a: 'yellow', colors: true, img: '/tarea/stories/milkshake/banana.jpg', opts: ['red','yellow','orange'] },
      { q: 'What color is the orange?', a: 'orange', colors: true, img: '/tarea/stories/milkshake/orange.jpg', opts: ['red','yellow','orange'] },
      { q: 'Which fruit is yellow?',    a: 'banana', opts: ['apple','banana','orange'] }
    ],
    colors: ['red','yellow','orange'], countMax: 4
  },
  {
    /* Crickets 1 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k1-lunchtime', start: '2027-01-18', title: "Lunchtime", es: "Hora de comer",
    icon: "🍱",
    acts: ["story", "bubble", "listen", "colors", "quiz"],
    story: {
      pages: [
        { img: "🍱", text: "Lunchtime" },
        { img: "🥛", text: "The **milk** is **white**." },
        { img: "🫛", text: "The **peas** are **green**." },
        { img: "🍌", text: "The **banana** is **yellow**!" }
      ]
    },
    words: [["milk", "🥛"], ["peas", "🫛"], ["banana", "🍌", "bananas"], ["carrot", "🥕", "carrots"], ["sandwich", "🥪", "sandwiches"]],
    colors: ['white','green','yellow'],
    questions: [{"q": "What color are the peas?", "a": "green", "colors": true, "opts": ["green", "white", "yellow"]}, {"q": "Which is the milk?", "a": "milk", "opts": ["milk", "banana", "peas"]}]
  },
  {
    /* Crickets 1 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k1-good-food', start: '2027-01-25', title: "Good Food", es: "Comida buena",
    icon: "🍉",
    acts: ["story", "bubble", "listen", "sort", "quiz"],
    story: {
      pages: [
        { img: "🍉", text: "Good Food" },
        { img: "💧", text: "**Water** is good for me." },
        { img: "🍬", text: "**Candy** is not good for me." },
        { img: "🍉", text: "**Watermelon** is good for me!" }
      ]
    },
    words: [["water", "💧"], ["candy", "🍬", "candies"], ["watermelon", "🍉", "watermelons"], ["apple", "🍎", "apples"], ["cake", "🍰", "cakes"]],
    sort: { say: 'Is it good for me?', boxes: [['Yes!','😀'],['No!','🙁']],
            items: [['water','💧','Yes!'],['apple','🍎','Yes!'],['watermelon','🍉','Yes!'],['candy','🍬','No!'],['soda','🥤','No!'],['cake','🍰','No!']] },
    questions: [{"q": "Which is good for me?", "a": "watermelon", "opts": ["watermelon", "candy", "cake"]}]
  },
  {
    /* Crickets 1 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k1-i-like', start: '2027-02-01', title: "I Like Cheese", es: "Me gusta el queso",
    icon: "🧀",
    acts: ["story", "bubble", "listen", "quiz"],
    story: {
      pages: [
        { img: "🧀", text: "I Like Cheese" },
        { img: "🥚", text: "I like **eggs**." },
        { img: "🧀", text: "I like **cheese**." },
        { img: "🍞", text: "I like **bread**!" }
      ]
    },
    words: [["eggs", "🥚"], ["cheese", "🧀"], ["bread", "🍞"], ["yogurt", "🥣"], ["cereal", "🥣"]],
    questions: [{"q": "Which is the cheese?", "a": "cheese", "opts": ["cheese", "eggs", "bread"]}]
  },
  {
    /* Crickets 1 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k1-family', start: '2027-02-08', title: "This Is My Family", es: "Esta es mi familia",
    icon: "👨‍👩‍👦",
    acts: ["story", "bubble", "listen", "count", "quiz"],
    story: {
      pages: [
        { img: "👨‍👩‍👦", text: "This Is My Family" },
        { img: "👩", text: "This is **Mom**." },
        { img: "👨", text: "This is **Dad**." },
        { img: "👨‍👩‍👦", text: "This is my **baby brother**!" }
      ]
    },
    words: [["mom", "👩", "moms"], ["dad", "👨", "dads"], ["baby", "👶", "babies"], ["grandma", "👵", "grandmas"], ["grandpa", "👴", "grandpas"]],
    count: [['baby','👶','babies'],['grandma','👵','grandmas']], countMax: 4,
    questions: [{"q": "Which is the baby?", "a": "baby", "opts": ["baby", "mom", "dad"]}]
  },
  {
    /* Crickets 1 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k1-happy', start: '2027-02-15', title: "I Love Grandpa", es: "Quiero al abuelo",
    icon: "🥰",
    acts: ["story", "bubble", "listen", "quiz"],
    story: {
      pages: [
        { img: "🥰", text: "I Love Grandpa" },
        { img: "😀", text: "I am **happy**." },
        { img: "👵", text: "**Grandma** reads to me." },
        { img: "👴", text: "I **love** you, **Grandpa**!" }
      ]
    },
    words: [["happy", "😀", "", "Happy!"], ["sad", "😢", "", "Sad!"], ["grandma", "👵", "grandmas"], ["grandpa", "👴", "grandpas"], ["book", "📖", "books"]],
    questions: [{"q": "Who is happy?", "a": "happy", "opts": ["happy", "sad", "book"]}, {"q": "Which is the grandpa?", "a": "grandpa", "opts": ["grandpa", "grandma", "book"]}]
  },
  {
    /* Crickets 1 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k1-our-pets', start: '2027-02-22', title: "Our Pets", es: "Nuestras mascotas",
    icon: "🐰",
    acts: ["story", "bubble", "listen", "peek", "quiz"],
    story: {
      pages: [
        { img: "🐰", text: "Our Pets" },
        { img: "🐰", text: "We have a **rabbit**." },
        { img: "🐦", text: "We have a **bird**." },
        { img: "🐟", text: "We have a **fish**!" }
      ]
    },
    words: [["rabbit", "🐰", "rabbits"], ["bird", "🐦", "birds"], ["fish", "🐟", "fish"], ["dog", "🐶", "dogs"], ["cat", "🐱", "cats"]],
    peek: { say: 'Find the {w}!' },
    questions: [{"q": "Which is the rabbit?", "a": "rabbit", "opts": ["rabbit", "bird", "fish"]}]
  },
  {
    /* Crickets 1 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k1-fun-together', start: '2027-03-01', title: "Fun Together", es: "Juntos nos divertimos",
    icon: "⚽",
    acts: ["story", "bubble", "listen", "count", "quiz"],
    story: {
      pages: [
        { img: "⚽", text: "Fun Together" },
        { img: "⚽", text: "We **play** with a **ball**." },
        { img: "⚽", text: "We **read** **books**." },
        { img: "🖍️", text: "We **draw** together!" }
      ]
    },
    words: [["ball", "⚽", "balls"], ["book", "📖", "books"], ["draw", "🖍️", "", "Draw!"], ["puzzle", "🧩", "puzzles"], ["truck", "🚚", "trucks"]],
    count: [['ball','⚽','balls'],['book','📖','books'],['truck','🚚','trucks']], countMax: 4,
    questions: [{"q": "What do we read?", "a": "book", "opts": ["book", "ball", "truck"]}]
  },
  {
    /* Crickets 1 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k1-playground', start: '2027-03-08', title: "The Playground", es: "El parque",
    icon: "🛝",
    acts: ["story", "bubble", "listen", "action", "quiz"],
    story: {
      pages: [
        { img: "🛝", text: "The Playground" },
        { img: "🧗", text: "I **climb**." },
        { img: "🛝", text: "I go down the **slide**." },
        { img: "🎠", text: "I go on the **swing**!" }
      ]
    },
    words: [["climb", "🧗", "", "Climb!"], ["slide", "🛝", "slides"], ["swing", "🎠", "swings"], ["ball", "⚽", "balls"], ["run", "🏃", "", "Run!"]],
    actions: [['climb','🧗','Climb, climb, climb!'],['run','🏃','Run in place!'],['swing','🎠','Swing your arms!']],
    questions: [{"q": "Which is the slide?", "a": "slide", "opts": ["slide", "ball", "swing"]}]
  },
  {
    /* Crickets 1 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k1-lets-play', start: '2027-03-15', title: "Let's Play!", es: "¡A jugar!",
    icon: "⚽",
    acts: ["story", "bubble", "listen", "action", "quiz"],
    story: {
      pages: [
        { img: "⚽", text: "Let's Play!" },
        { img: "⚽", text: "I **kick** the **ball**." },
        { img: "⚽", text: "We play **hide-and-seek**." },
        { img: "🤸", text: "I **jump**!" }
      ]
    },
    words: [["kick", "🦵", "", "Kick!"], ["ball", "⚽", "balls"], ["hide", "🙈", "", "Hide!"], ["jump", "🤸", "", "Jump!"], ["car", "🚗", "cars"]],
    actions: [['jump','🤸','Jump, jump, jump!'],['kick','🦵','Kick, kick!'],['hide','🙈','Hide your eyes!']],
    questions: [{"q": "What do I kick?", "a": "ball", "opts": ["ball", "car", "jump"]}]
  },
  {
    /* Crickets 1 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k1-friend', start: '2027-03-22', title: "My Friend", es: "Mi amigo",
    icon: "🧒",
    acts: ["story", "bubble", "listen", "quiz"],
    story: {
      pages: [
        { img: "🧒", text: "My Friend" },
        { img: "🧒", text: "This is my **friend**." },
        { img: "😨", text: "He is **scared**." },
        { img: "😀", text: "I **help** him. Now he is **happy**!" }
      ]
    },
    words: [["friend", "🧒", "friends"], ["scared", "😨", "", "Scared!"], ["happy", "😀", "", "Happy!"], ["sad", "😢", "", "Sad!"]],
    questions: [{"q": "Who is happy?", "a": "happy", "opts": ["happy", "scared", "sad"]}, {"q": "Who is scared?", "a": "scared", "opts": ["scared", "happy", "sad"]}]
  },
  {
    /* Crickets 1 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k1-up-down', start: '2027-03-29', title: "Up and Down", es: "Arriba y abajo",
    icon: "⚽",
    acts: ["story", "bubble", "listen", "action", "quiz"],
    story: {
      pages: [
        { img: "⚽", text: "Up and Down" },
        { img: "⬆️", text: "The **ball** goes **up**." },
        { img: "⬇️", text: "The ball goes **down**." },
        { img: "🙌", text: "I **catch** the ball!" }
      ]
    },
    words: [["ball", "⚽", "balls"], ["up", "⬆️", "", "Up!"], ["down", "⬇️", "", "Down!"], ["catch", "🙌", "", "Catch!"]],
    actions: [['up','⬆️','Hands up!'],['down','⬇️','Sit down!'],['catch','🙌','Catch the ball!']],
    questions: [{"q": "Which one is up?", "a": "up", "opts": ["up", "down", "ball"]}]
  },
  {
    /* Crickets 1 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k1-my-pet', start: '2027-04-05', title: "My Pet", es: "Mi mascota",
    icon: "🐶",
    acts: ["story", "bubble", "listen", "count", "order", "quiz"],
    story: {
      pages: [
        { img: "🐶", text: "My Pet" },
        { img: "🐶", text: "This is my **dog**." },
        { img: "🐶", text: "My dog is **big**." },
        { img: "🐟", text: "My **fish** is **small**!" }
      ]
    },
    words: [["dog", "🐶", "dogs"], ["fish", "🐟", "fish"], ["cat", "🐱", "cats"], ["bird", "🐦", "birds"], ["turtle", "🐢", "turtles"]],
    count: [['dog','🐶','dogs'],['fish','🐟','fish'],['turtle','🐢','turtles']], countMax: 4,
    order: { say: 'Small to big!', sets: [[['fish','🐟'],['cat','🐱'],['dog','🐕'],['horse','🐎']]] },
    questions: [{"q": "Which is the fish?", "a": "fish", "opts": ["fish", "dog", "cat"]}]
  },
  {
    /* Crickets 1 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k1-animal-colors', start: '2027-04-12', title: "Animal Colors", es: "Colores de animales",
    icon: "🐸",
    acts: ["story", "bubble", "listen", "colors", "quiz"],
    story: {
      pages: [
        { img: "🐸", text: "Animal Colors" },
        { img: "🐸", text: "The **frog** is **green**." },
        { img: "🕷️", text: "The **spider** is **black**." },
        { img: "🐍", text: "The **snake** is **long**!" }
      ]
    },
    words: [["frog", "🐸", "frogs"], ["spider", "🕷️", "spiders"], ["snake", "🐍", "snakes"], ["fly", "🪰", "flies"]],
    colors: ['green','black','yellow'],
    questions: [{"q": "What color is the frog?", "a": "green", "colors": true, "opts": ["green", "black", "yellow"]}, {"q": "Which is the snake?", "a": "snake", "opts": ["snake", "frog", "spider"]}]
  },
  {
    /* Crickets 1 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k1-good-dog', start: '2027-05-03', title: "Good Dog", es: "Buen perro",
    icon: "🐕",
    acts: ["story", "bubble", "listen", "peek", "quiz"],
    story: {
      pages: [
        { img: "🐕", text: "Good Dog" },
        { img: "🏃", text: "My **dog** can **run**." },
        { img: "🐕", text: "My dog can **help** me." },
        { img: "🦜", text: "My **parrot** can **talk**!" }
      ]
    },
    words: [["dog", "🐕", "dogs"], ["run", "🏃", "", "Run!"], ["parrot", "🦜", "parrots"], ["cat", "🐈", "cats"], ["ball", "⚽", "balls"]],
    peek: { say: 'Find the {w}!', words: ['dog','parrot','cat'] },
    questions: [{"q": "Who can talk?", "a": "parrot", "opts": ["parrot", "dog", "cat"]}]
  },
  {
    /* Crickets 1 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k1-mom', start: '2027-05-10', title: "I Love My Mom", es: "Quiero a mi mamá",
    icon: "💐",
    acts: ["story", "card", "bubble", "listen", "quiz"],
    story: {
      pages: [
        { img: "💐", text: "I Love My Mom" },
        { img: "👩", text: "This is my **mom**." },
        { img: "💐", text: "My mom **hugs** me." },
        { img: "💐", text: "I **love** you, Mom!" }
      ]
    },
    words: [["mom", "👩", "moms"], ["hug", "🤗", "", "Hug!"], ["heart", "❤️", "hearts"], ["flower", "🌷", "flowers"]],
    card: { to: 'Mom', title: 'I love you, Mom!', say: 'I love you, Mom!', word: 'I love you Mom', file: 'tarjeta-mama',
            stickers: ['❤️','💐','🌷','⭐','🦋','🌈','🎀','😘'] },
    questions: [{"q": "Which is the heart?", "a": "heart", "opts": ["heart", "flower", "mom"]}]
  },
  {
    /* Crickets 1 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k1-pet-care', start: '2027-05-17', title: "I Take Care of My Pet", es: "Cuido a mi mascota",
    icon: "🐦",
    acts: ["story", "bubble", "listen", "quiz"],
    story: {
      pages: [
        { img: "🐦", text: "I Take Care of My Pet" },
        { img: "🐦", text: "I **feed** my **bird**." },
        { img: "🐶", text: "I **brush** my **dog**." },
        { img: "💧", text: "I give my **cat** **water**!" }
      ]
    },
    words: [["bird", "🐦", "birds"], ["dog", "🐶", "dogs"], ["cat", "🐱", "cats"], ["water", "💧"], ["food", "🥣"]],
    questions: [{"q": "Who drinks water?", "a": "cat", "opts": ["cat", "bird", "dog"]}]
  },
  {
    /* Crickets 1 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k1-jobs', start: '2027-05-24', title: "Jobs", es: "Trabajos",
    icon: "🧑‍🏫",
    acts: ["story", "bubble", "listen", "quiz"],
    story: {
      pages: [
        { img: "🧑‍🏫", text: "Jobs" },
        { img: "🧑‍🏫", text: "I am a **teacher**." },
        { img: "🧑‍🍳", text: "Dad is a **chef**." },
        { img: "🧑‍⚕️", text: "Grandpa is a **doctor**!" }
      ]
    },
    words: [["teacher", "🧑‍🏫", "teachers"], ["chef", "🧑‍🍳", "chefs"], ["doctor", "🧑‍⚕️", "doctors"], ["pilot", "🧑‍✈️", "pilots"]],
    questions: [{"q": "Which is the chef?", "a": "chef", "opts": ["chef", "teacher", "doctor"]}]
  },
  {
    /* Crickets 1 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k1-at-work', start: '2027-05-31', title: "At Work", es: "En el trabajo",
    icon: "✈️",
    acts: ["story", "bubble", "listen", "riddle", "quiz"],
    story: {
      pages: [
        { img: "✈️", text: "At Work" },
        { img: "✈️", text: "The **pilot** flies a **plane**." },
        { img: "🔥", text: "The **firefighter** puts out the **fire**." },
        { img: "🚌", text: "The **bus driver** drives a **bus**!" }
      ]
    },
    words: [["pilot", "🧑‍✈️", "pilots"], ["plane", "✈️", "planes"], ["firefighter", "🧑‍🚒", "firefighters"], ["fire", "🔥", "fires"], ["bus driver", "🚌", "bus drivers"]],
    riddles: [['I fly a plane. Who am I?','pilot'],['I put out fires. Who am I?','firefighter'],['I drive a bus. Who am I?','bus driver']],
    questions: [{"q": "Who flies a plane?", "a": "pilot", "opts": ["pilot", "firefighter", "bus driver"]}]
  },
  {
    /* Crickets 1 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k1-tools', start: '2027-06-07', title: "Helpers and Their Things", es: "Ayudantes y sus cosas",
    icon: "🩺",
    acts: ["story", "bubble", "listen", "sort", "quiz"],
    story: {
      pages: [
        { img: "🩺", text: "Helpers and Their Things" },
        { img: "🩺", text: "The **doctor** has a **stethoscope**." },
        { img: "🧑‍🚒", text: "The **firefighter** has a **hose**." },
        { img: "🥄", text: "The **chef** has a **spoon**!" }
      ]
    },
    words: [["doctor", "🧑‍⚕️", "doctors"], ["firefighter", "🧑‍🚒", "firefighters"], ["chef", "🧑‍🍳", "chefs"], ["stethoscope", "🩺"], ["spoon", "🥄", "spoons"]],
    sort: { say: 'Who uses it?', boxes: [['doctor','🧑‍⚕️'],['firefighter','🧑‍🚒'],['chef','🧑‍🍳']],
            items: [['stethoscope','🩺','doctor'],['medicine','💊','doctor'],['fire truck','🚒','firefighter'],['fire','🔥','firefighter'],['spoon','🥄','chef'],['pan','🍳','chef']] },
    questions: [{"q": "Who has a spoon?", "a": "chef", "opts": ["chef", "doctor", "firefighter"]}]
  },
  {
    /* Crickets 1 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k1-dad', start: '2027-06-14', title: "I Love My Dad", es: "Quiero a mi papá",
    icon: "⚽",
    acts: ["story", "card", "bubble", "listen", "quiz"],
    story: {
      pages: [
        { img: "⚽", text: "I Love My Dad" },
        { img: "👨", text: "This is my **dad**." },
        { img: "⚽", text: "My dad and I **play** **ball**." },
        { img: "⚽", text: "I **love** you, Dad!" }
      ]
    },
    words: [["dad", "👨", "dads"], ["ball", "⚽", "balls"], ["heart", "❤️", "hearts"], ["play", "🤾", "", "Play!"]],
    card: { to: 'Dad', title: 'I love you, Dad!', say: 'I love you, Dad!', word: 'I love you Dad', file: 'tarjeta-papa',
            stickers: ['❤️','⚽','⭐','🏆','🚗','🌈','👔','😎'], edge: '#2B5FE0', bg1: '#DDEBFF', bg2: '#FFF4D6', ink: '#2B5FE0' },
    questions: [{"q": "What do we play with?", "a": "ball", "opts": ["ball", "heart", "dad"]}]
  },
  {
    /* Crickets 1 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k1-sky', start: '2027-06-21', title: "In the Sky", es: "En el cielo",
    icon: "☀️",
    acts: ["story", "bubble", "listen", "scene", "quiz"],
    story: {
      pages: [
        { img: "☀️", text: "In the Sky" },
        { img: "☀️", text: "I see the **sun**." },
        { img: "☀️", text: "I see the **clouds**." },
        { img: "✈️", text: "I see a **plane**!" }
      ]
    },
    words: [["sun", "☀️"], ["cloud", "☁️", "clouds"], ["plane", "✈️", "planes"], ["bird", "🐦", "birds"], ["kite", "🪁", "kites"]],
    scene: { bg: 'sky', say: 'Put the {w} in the sky!', items: [['sun','☀️',82,18],['cloud','☁️',30,22],['plane','✈️',55,45],['bird','🐦',22,62],['kite','🪁',72,70]] },
    questions: [{"q": "Which is the sun?", "a": "sun", "opts": ["sun", "cloud", "plane"]}]
  },
  {
    /* Crickets 1 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k1-night', start: '2027-06-28', title: "Good Night", es: "Buenas noches",
    icon: "🌙",
    acts: ["story", "bubble", "listen", "scene", "quiz"],
    story: {
      pages: [
        { img: "🌙", text: "Good Night" },
        { img: "🌙", text: "I see the **moon**." },
        { img: "🌙", text: "I see the **stars**." },
        { img: "🌙", text: "Good **night**!" }
      ]
    },
    words: [["moon", "🌙", "moons"], ["star", "⭐", "stars"], ["owl", "🦉", "owls"], ["bed", "🛏️", "beds"]],
    scene: { bg: 'night', say: 'Put the {w} in the night sky!', items: [['moon','🌙',78,22],['star','⭐',25,20],['owl','🦉',30,70],['cloud','☁️',55,45]] },
    questions: [{"q": "Which is the moon?", "a": "moon", "opts": ["moon", "star", "owl"]}]
  },
  {
    /* Crickets 1 plan (Jan–Jul 2027): text only for now; emoji pictures + automatic voice until Pollo pictures and teacher voice are added */
    id: '2027-k1-goodbye', start: '2027-07-05', title: "Goodbye, Kinder 1!", es: "¡Adiós, Kínder 1!",
    icon: "🌈",
    acts: ["story", "bubble", "listen", "quiz", "album"],
    story: {
      pages: [
        { img: "🌈", text: "Goodbye, Kinder 1!" },
        { img: "🌈", text: "It is **summer**!" },
        { img: "🌈", text: "I see a **rainbow**." },
        { img: "🌈", text: "**Goodbye**, Kinder 1!" }
      ]
    },
    words: [["sun", "☀️"], ["rainbow", "🌈", "rainbows"], ["school", "🏫", "schools"], ["teacher", "🧑‍🏫", "teachers"]],
    questions: [{"q": "Which is the rainbow?", "a": "rainbow", "opts": ["rainbow", "sun", "school"]}]
  }
],
/* ---------- ES = Spanish lessons ----------
   Every Spanish lesson's id MUST start with "es-": that is how the app puts it in the Español tab and how a
   Spanish-only teacher is allowed to see and schedule it.
   lang: 'es' = Spanish titles, Spanish voice and Spanish praise. Its teacher assigns the weeks on the Teacher page -> Lecciones.
   Pictures are emoji for now; a [word, picture] can use an image file later, like the English weeks. */
ES: [
  {
    id: 'es-silabas-m', start: '2026-12-07', lang: 'es', title: 'Ma, me, mi, mo, mu', es: 'Sílabas con M',
    icon: 'Mm', cover: '/tarea/stories/es/m/cover.jpg',
    acts: ['story','listen','bubble','quiz','build','sort','memory','count','say','trace'],   // a sampler of every kind of activity: the teacher picks what she likes
    /* the syllable book: one page per syllable */
    story: {
      review: [['mamá','/tarea/stories/es/m/mama.jpg'],['melón','/tarea/stories/es/m/melon.jpg'],['micrófono','/tarea/stories/es/m/microfono.jpg'],['mono','/tarea/stories/es/m/mono.jpg'],['música','/tarea/stories/es/m/musica.jpg']],
      pages: [
        { img: 'Mm',             text: 'Esta es la letra **m**.' },
        { img: '/tarea/stories/es/m/mama.jpg',          text: '**ma**, **ma**, **mamá**.' },
        { img: '/tarea/stories/es/m/melon.jpg',             text: '**me**, **me**, **melón**.' },
        { img: '/tarea/stories/es/m/microfono.jpg',             text: '**mi**, **mi**, **micrófono**.' },
        { img: '/tarea/stories/es/m/mono.jpg',             text: '**mo**, **mo**, **mono**.' },
        { img: '/tarea/stories/es/m/musica.jpg',             text: '**mu**, **mu**, **música**.' },
        { img: 'ma me mi mo mu', text: '**ma**, **me**, **mi**, **mo**, **mu**.' }
      ]
    },
    words: [['mamá','/tarea/stories/es/m/mama.jpg'],['mano','/tarea/stories/es/m/mano.jpg'],['mapa','/tarea/stories/es/m/mapa.jpg'],['melón','/tarea/stories/es/m/melon.jpg'],['micrófono','/tarea/stories/es/m/microfono.jpg'],['mono','/tarea/stories/es/m/mono.jpg'],['moto','/tarea/stories/es/m/moto.jpg'],['música','/tarea/stories/es/m/musica.jpg']],
    stickers: [['mamá','/tarea/stories/es/m/mama.jpg'],['mano','/tarea/stories/es/m/mano.jpg'],['mapa','/tarea/stories/es/m/mapa.jpg'],['melón','/tarea/stories/es/m/melon.jpg'],['micrófono','/tarea/stories/es/m/microfono.jpg'],['mono','/tarea/stories/es/m/mono.jpg'],['moto','/tarea/stories/es/m/moto.jpg'],['música','/tarea/stories/es/m/musica.jpg'],['maleta','/tarea/stories/es/m/maleta.jpg'],['mochila','/tarea/stories/es/m/mochila.jpg'],['mango','/tarea/stories/es/m/mango.jpg'],['mesa','/tarea/stories/es/m/mesa.jpg']],
    /* Listen & tap and Bubbles: syllable cards */
    listen: [['ma','ma'],['me','me'],['mi','mi'],['mo','mo'],['mu','mu']],
    bubble: [['ma','ma'],['me','me'],['mi','mi'],['mo','mo'],['mu','mu']],
    /* which syllable does the picture start with? */
    questions: [
      { q: '¿Con qué sílaba empieza mono?',      a: 'mo', img: '/tarea/stories/es/m/mono.jpg', opts: [['mo','mo'],['ma','ma'],['mu','mu']] },
      { q: '¿Con qué sílaba empieza mamá?',      a: 'ma', img: '/tarea/stories/es/m/mama.jpg', opts: [['ma','ma'],['me','me'],['mo','mo']] },
      { q: '¿Con qué sílaba empieza melón?',     a: 'me', img: '/tarea/stories/es/m/melon.jpg', opts: [['me','me'],['mi','mi'],['ma','ma']] },
      { q: '¿Con qué sílaba empieza micrófono?', a: 'mi', img: '/tarea/stories/es/m/microfono.jpg', opts: [['mi','mi'],['mu','mu'],['me','me']] },
      { q: '¿Con qué sílaba empieza música?',    a: 'mu', img: '/tarea/stories/es/m/musica.jpg', opts: [['mu','mu'],['mo','mo'],['mi','mi']] }
    ],
    /* Build the word: [word, picture, syllables in order] (two wrong syllables are added from the other words) */
    build: [['mano','/tarea/stories/es/m/mano.jpg',['ma','no']], ['mapa','/tarea/stories/es/m/mapa.jpg',['ma','pa']], ['moto','/tarea/stories/es/m/moto.jpg',['mo','to']], ['mono','/tarea/stories/es/m/mono.jpg',['mo','no']], ['melón','/tarea/stories/es/m/melon.jpg',['me','lón']], ['mamá','/tarea/stories/es/m/mama.jpg',['ma','má']]],
    /* Memory: find the syllable that goes with each picture */
    memory: [['ma','ma','/tarea/stories/es/m/mama.jpg'], ['me','me','/tarea/stories/es/m/melon.jpg'], ['mi','mi','/tarea/stories/es/m/microfono.jpg'], ['mo','mo','/tarea/stories/es/m/mono.jpg'], ['mu','mu','/tarea/stories/es/m/musica.jpg']],
    /* Sort: drag each picture into the box of the syllable it starts with. items: [word, picture, box] */
    sort: { boxes: ['me','ma'],
            items: [['mesa','/tarea/stories/es/m/mesa.jpg','me'], ['melón','/tarea/stories/es/m/melon.jpg','me'], ['medalla','/tarea/stories/es/m/medalla.jpg','me'],
                    ['mango','/tarea/stories/es/m/mango.jpg','ma'], ['mamá','/tarea/stories/es/m/mama.jpg','ma'], ['mano','/tarea/stories/es/m/mano.jpg','ma']] },
    /* Count: ¿Cuántos monos hay? [word, picture, plural, question if it isn't "¿Cuántos … hay?"] */
    count: [['mono','/tarea/stories/es/m/mono.jpg','monos'],['melón','/tarea/stories/es/m/melon.jpg','melones'],['moto','/tarea/stories/es/m/moto.jpg','motos','¿Cuántas motos hay?'],['mano','/tarea/stories/es/m/mano.jpg','manos','¿Cuántas manos hay?']], countMax: 5,
    /* Read it out loud (recorded) */
    say: [['ma','ma'],['me','me'],['mi','mi'],['mo','mo'],['mu','mu']],
    trace: ['M','m','ma','mo']
  },
  {
    /* same as "Ma, me, mi, mo, mu", with S */
    id: 'es-silabas-s', start: '2026-12-14', lang: 'es', title: 'Sa, se, si, so, su', es: 'Sílabas con S',
    icon: 'Ss', cover: '/tarea/stories/es/s/cover.jpg',
    acts: ['story','listen','bubble','quiz','build','sort','memory','count','say','trace'],
    story: {
      review: [['sapo','/tarea/stories/es/s/sapo.jpg'],['semáforo','/tarea/stories/es/s/semaforo.jpg'],['silla','/tarea/stories/es/s/silla.jpg'],['sol','/tarea/stories/es/s/sol.jpg'],['sushi','/tarea/stories/es/s/sushi.jpg']],
      pages: [
        { img: 'Ss',             text: 'Esta es la letra **s**.' },
        { img: '/tarea/stories/es/s/sapo.jpg',      text: '**sa**, **sa**, **sapo**.' },
        { img: '/tarea/stories/es/s/semaforo.jpg',  text: '**se**, **se**, **semáforo**.' },
        { img: '/tarea/stories/es/s/silla.jpg',     text: '**si**, **si**, **silla**.' },
        { img: '/tarea/stories/es/s/sol.jpg',       text: '**so**, **so**, **sol**.' },
        { img: '/tarea/stories/es/s/sushi.jpg',     text: '**su**, **su**, **sushi**.' },
        { img: 'sa se si so su', text: '**sa**, **se**, **si**, **so**, **su**.' }
      ]
    },
    words: [['sapo','/tarea/stories/es/s/sapo.jpg'],['sandía','/tarea/stories/es/s/sandia.jpg'],['semáforo','/tarea/stories/es/s/semaforo.jpg'],['serpiente','/tarea/stories/es/s/serpiente.jpg'],['silla','/tarea/stories/es/s/silla.jpg'],['sirena','/tarea/stories/es/s/sirena.jpg'],['sol','/tarea/stories/es/s/sol.jpg'],['sopa','/tarea/stories/es/s/sopa.jpg'],['sombrero','/tarea/stories/es/s/sombrero.jpg'],['sofá','/tarea/stories/es/s/sofa.jpg'],['sushi','/tarea/stories/es/s/sushi.jpg']],
    stickers: [['sapo','/tarea/stories/es/s/sapo.jpg'],['sandía','/tarea/stories/es/s/sandia.jpg'],['semáforo','/tarea/stories/es/s/semaforo.jpg'],['serpiente','/tarea/stories/es/s/serpiente.jpg'],['silla','/tarea/stories/es/s/silla.jpg'],['sirena','/tarea/stories/es/s/sirena.jpg'],['sol','/tarea/stories/es/s/sol.jpg'],['sopa','/tarea/stories/es/s/sopa.jpg'],['sombrero','/tarea/stories/es/s/sombrero.jpg'],['sofá','/tarea/stories/es/s/sofa.jpg'],['sushi','/tarea/stories/es/s/sushi.jpg'],['suéter','/tarea/stories/es/s/sueter.jpg'],['sartén','/tarea/stories/es/s/sarten.jpg'],['sandalias','/tarea/stories/es/s/sandalias.jpg'],['saxofón','/tarea/stories/es/s/saxofon.jpg']],
    listen: [['sa','sa'],['se','se'],['si','si'],['so','so'],['su','su']],
    bubble: [['sa','sa'],['se','se'],['si','si'],['so','so'],['su','su']],
    questions: [
      { q: '¿Con qué sílaba empieza sapo?',      a: 'sa', img: '/tarea/stories/es/s/sapo.jpg', opts: [['sa','sa'],['so','so'],['su','su']] },
      { q: '¿Con qué sílaba empieza semáforo?',  a: 'se', img: '/tarea/stories/es/s/semaforo.jpg', opts: [['se','se'],['si','si'],['sa','sa']] },
      { q: '¿Con qué sílaba empieza silla?',     a: 'si', img: '/tarea/stories/es/s/silla.jpg', opts: [['si','si'],['su','su'],['se','se']] },
      { q: '¿Con qué sílaba empieza sopa?',      a: 'so', img: '/tarea/stories/es/s/sopa.jpg', opts: [['so','so'],['sa','sa'],['si','si']] },
      { q: '¿Con qué sílaba empieza sushi?',     a: 'su', img: '/tarea/stories/es/s/sushi.jpg', opts: [['su','su'],['so','so'],['se','se']] }
    ],
    build: [['sapo','/tarea/stories/es/s/sapo.jpg',['sa','po']], ['sopa','/tarea/stories/es/s/sopa.jpg',['so','pa']], ['sofá','/tarea/stories/es/s/sofa.jpg',['so','fá']], ['silla','/tarea/stories/es/s/silla.jpg',['si','lla']], ['sushi','/tarea/stories/es/s/sushi.jpg',['su','shi']]],
    memory: [['sa','sa','/tarea/stories/es/s/sapo.jpg'], ['se','se','/tarea/stories/es/s/semaforo.jpg'], ['si','si','/tarea/stories/es/s/silla.jpg'], ['so','so','/tarea/stories/es/s/sol.jpg'], ['su','su','/tarea/stories/es/s/sushi.jpg']],
    sort: { boxes: ['sa','so'],
            items: [['sapo','/tarea/stories/es/s/sapo.jpg','sa'], ['sandía','/tarea/stories/es/s/sandia.jpg','sa'], ['sal','/tarea/stories/es/s/sal.jpg','sa'],
                    ['sol','/tarea/stories/es/s/sol.jpg','so'], ['sopa','/tarea/stories/es/s/sopa.jpg','so'], ['sombrero','/tarea/stories/es/s/sombrero.jpg','so']] },
    count: [['sapo','/tarea/stories/es/s/sapo.jpg','sapos'],['sandía','/tarea/stories/es/s/sandia.jpg','sandías','¿Cuántas sandías hay?'],['silla','/tarea/stories/es/s/silla.jpg','sillas','¿Cuántas sillas hay?'],['sol','/tarea/stories/es/s/sol.jpg','soles']], countMax: 5,
    say: [['sa','sa'],['se','se'],['si','si'],['so','so'],['su','su']],
    trace: ['S','s','sa','so']
  },
  /* ---------- Math sampler: shapes and counting to ten ---------- */
  {
    id: 'es-figuras-numeros', start: '2026-11-30', lang: 'es', title: 'Figuras y números', es: 'Matemáticas: figuras y contar hasta 10',
    icon: '/tarea/stories/es/triangulo.svg', cover: '/tarea/stories/es/figuras-cover.jpg',
    acts: ['story','listen','quiz','sort','memory','count','bubble','trace'],
    story: {
      review: ['círculo','cuadrado','triángulo','rectángulo'],
      pages: [
        { img: '/tarea/stories/es/circulo.svg',    text: 'Este es un **círculo**. Es redondo.' },
        { img: '/tarea/stories/es/cuadrado.svg',   text: 'Este es un **cuadrado**. Tiene 4 lados iguales.' },
        { img: '/tarea/stories/es/triangulo.svg',  text: 'Este es un **triángulo**. Tiene 3 lados.' },
        { img: '/tarea/stories/es/rectangulo.svg', text: 'Este es un **rectángulo**. Tiene 2 lados largos y 2 lados cortos.' },
        { img: '/tarea/stories/es/fig/galleta.jpg',                text: 'La galleta es un **círculo**.' },
        { img: '/tarea/stories/es/fig/pizza.jpg',                text: 'La pizza es un **triángulo**.' }
      ]
    },
    words: [['círculo','/tarea/stories/es/circulo.svg'],['cuadrado','/tarea/stories/es/cuadrado.svg'],['triángulo','/tarea/stories/es/triangulo.svg'],['rectángulo','/tarea/stories/es/rectangulo.svg']],
    stickers: [['círculo','/tarea/stories/es/circulo.svg'],['cuadrado','/tarea/stories/es/cuadrado.svg'],['triángulo','/tarea/stories/es/triangulo.svg'],['rectángulo','/tarea/stories/es/rectangulo.svg'],
               ['galleta','/tarea/stories/es/fig/galleta.jpg'],['dado','/tarea/stories/es/fig/dado.jpg'],['pizza','/tarea/stories/es/fig/pizza.jpg'],['puerta','/tarea/stories/es/fig/puerta.jpg'],['globo','/tarea/stories/es/fig/globo.jpg']],
    /* Listen & tap: ¿Dónde está el triángulo? */
    listen: [['círculo','/tarea/stories/es/circulo.svg','','¿Dónde está el círculo?'],['cuadrado','/tarea/stories/es/cuadrado.svg','','¿Dónde está el cuadrado?'],
             ['triángulo','/tarea/stories/es/triangulo.svg','','¿Dónde está el triángulo?'],['rectángulo','/tarea/stories/es/rectangulo.svg','','¿Dónde está el rectángulo?']],
    /* which shape is it? (things from real life) */
    questions: [
      { q: '¿Qué figura es la galleta?', a: 'círculo',    img: '/tarea/stories/es/fig/galleta.jpg', opts: ['círculo','cuadrado','triángulo'] },
      { q: '¿Qué figura es el dado?',    a: 'cuadrado',   img: '/tarea/stories/es/fig/dado.jpg', opts: ['cuadrado','círculo','rectángulo'] },
      { q: '¿Qué figura es la pizza?',   a: 'triángulo',  img: '/tarea/stories/es/fig/pizza.jpg', opts: ['triángulo','círculo','cuadrado'] },
      { q: '¿Qué figura es la puerta?',  a: 'rectángulo', img: '/tarea/stories/es/fig/puerta.jpg', opts: ['rectángulo','triángulo','círculo'] },
      { q: '¿Cuántos lados tiene el triángulo?', a: '3', img: '/tarea/stories/es/triangulo.svg', opts: [['3','3'],['4','4'],['2','2']] }
    ],
    /* Sort: round things to the circle, pointy things to the triangle */
    sort: { say: 'Arrastra cada cosa a su figura.', boxes: [['círculo','/tarea/stories/es/circulo.svg'],['triángulo','/tarea/stories/es/triangulo.svg']],
            items: [['galleta','/tarea/stories/es/fig/galleta.jpg','círculo'], ['pelota','/tarea/stories/es/fig/pelota.jpg','círculo'], ['dona','/tarea/stories/es/fig/dona.jpg','círculo'],
                    ['pizza','/tarea/stories/es/fig/pizza.jpg','triángulo'], ['casa de campaña','/tarea/stories/es/fig/tienda.jpg','triángulo'], ['regla','/tarea/stories/es/fig/regla.jpg','triángulo']] },
    /* Memory: the shape with a thing that has that shape */
    memory: [['círculo','/tarea/stories/es/circulo.svg','/tarea/stories/es/fig/galleta.jpg'], ['cuadrado','/tarea/stories/es/cuadrado.svg','/tarea/stories/es/fig/dado.jpg'], ['triángulo','/tarea/stories/es/triangulo.svg','/tarea/stories/es/fig/pizza.jpg'], ['rectángulo','/tarea/stories/es/rectangulo.svg','/tarea/stories/es/fig/puerta.jpg']],
    /* Count up to 10: [word, picture, plural, question] */
    count: [['manzana','/tarea/stories/es/m/manzana.jpg','manzanas','¿Cuántas manzanas hay?'],['pez','/tarea/stories/es/fig/pez.jpg','peces'],['estrella','/tarea/stories/es/fig/estrella.jpg','estrellas','¿Cuántas estrellas hay?'],
            ['globo','/tarea/stories/es/fig/globo.jpg','globos'],['carro','/tarea/stories/es/fig/carro.jpg','carros'],['pato','/tarea/stories/es/fig/pato.jpg','patos']], countMax: 10,
    /* Bubbles: pop the number you hear */
    bubble: [['1','1'],['2','2'],['3','3'],['4','4'],['5','5'],['6','6'],['7','7'],['8','8'],['9','9'],['10','10']],
    trace: ['1','4','7','10']
  },
  {
    /* Letra M (semana 2): palabras con M. Emoji por ahora (M y S usan sus dibujos). */
    id: 'es-letra-m-2', start: '2027-01-11', lang: 'es', title: 'Palabras con M', es: 'Palabras con M',
    icon: "Mm",
    acts: ['story','listen','build','sort','peek','memory','count','say'],
    story: {
      review: [["mamá", "/tarea/stories/es/m/mama.jpg"], ["mano", "/tarea/stories/es/m/mano.jpg"], ["mapa", "/tarea/stories/es/m/mapa.jpg"], ["mesa", "/tarea/stories/es/m/mesa.jpg"], ["melón", "/tarea/stories/es/m/melon.jpg"]],
      pages: [{"img": "Mm", "text": "Palabras con **m**."}, {"img": "/tarea/stories/es/m/mama.jpg", "text": "**Mamá** me **mima**."}, {"img": "/tarea/stories/es/m/melon.jpg", "text": "El **mono** come **melón**."}, {"img": "/tarea/stories/es/m/moto.jpg", "text": "¡Mi **muñeca** va en la **moto**!"}]
    },
    words: [["mamá", "/tarea/stories/es/m/mama.jpg", "mamás", "¿Dónde está la mamá?"], ["mano", "/tarea/stories/es/m/mano.jpg", "manos", "¿Dónde está la mano?"], ["mapa", "/tarea/stories/es/m/mapa.jpg", "mapas", "¿Dónde está el mapa?"], ["mesa", "/tarea/stories/es/m/mesa.jpg", "mesas", "¿Dónde está la mesa?"], ["melón", "/tarea/stories/es/m/melon.jpg", "melones", "¿Dónde está el melón?"], ["mono", "/tarea/stories/es/m/mono.jpg", "monos", "¿Dónde está el mono?"], ["moto", "/tarea/stories/es/m/moto.jpg", "motos", "¿Dónde está la moto?"], ["mochila", "/tarea/stories/es/m/mochila.jpg", "mochilas", "¿Dónde está la mochila?"], ["muñeca", "/tarea/stories/es/m/muneca.jpg", "muñecas", "¿Dónde está la muñeca?"]],
    build: [["mamá", "/tarea/stories/es/m/mama.jpg", ["ma", "má"]], ["mano", "/tarea/stories/es/m/mano.jpg", ["ma", "no"]], ["mapa", "/tarea/stories/es/m/mapa.jpg", ["ma", "pa"]], ["mesa", "/tarea/stories/es/m/mesa.jpg", ["me", "sa"]], ["melón", "/tarea/stories/es/m/melon.jpg", ["me", "lón"]]],
    sort: { boxes: ["ma", "mo"], items: [["mamá", "/tarea/stories/es/m/mama.jpg", "ma"], ["mano", "/tarea/stories/es/m/mano.jpg", "ma"], ["mapa", "/tarea/stories/es/m/mapa.jpg", "ma"], ["mono", "/tarea/stories/es/m/mono.jpg", "mo"], ["moto", "/tarea/stories/es/m/moto.jpg", "mo"], ["mochila", "/tarea/stories/es/m/mochila.jpg", "mo"]] },
    peek: { say: '¡Busca: {w}!' },
    memory: [["mamá", "/tarea/stories/es/m/mama.jpg", "mamá"], ["mano", "/tarea/stories/es/m/mano.jpg", "mano"], ["mapa", "/tarea/stories/es/m/mapa.jpg", "mapa"], ["mesa", "/tarea/stories/es/m/mesa.jpg", "mesa"], ["melón", "/tarea/stories/es/m/melon.jpg", "melón"]],
    count: [["mamá", "/tarea/stories/es/m/mama.jpg", "mamás", "¿Cuántas mamás hay?"], ["mano", "/tarea/stories/es/m/mano.jpg", "manos", "¿Cuántas manos hay?"], ["mapa", "/tarea/stories/es/m/mapa.jpg", "mapas", "¿Cuántos mapas hay?"]], countMax: 5,
    say: [["mamá", "/tarea/stories/es/m/mama.jpg"], ["mano", "/tarea/stories/es/m/mano.jpg"], ["mapa", "/tarea/stories/es/m/mapa.jpg"], ["mesa", "/tarea/stories/es/m/mesa.jpg"]]
  },
  {
    /* Letra S (semana 2): palabras con S. Emoji por ahora (M y S usan sus dibujos). */
    id: 'es-letra-s-2', start: '2027-01-18', lang: 'es', title: 'Palabras con S', es: 'Palabras con S',
    icon: "Ss",
    acts: ['story','listen','build','sort','peek','memory','count','say'],
    story: {
      review: [["sapo", "/tarea/stories/es/s/sapo.jpg"], ["sopa", "/tarea/stories/es/s/sopa.jpg"], ["sofá", "/tarea/stories/es/s/sofa.jpg"], ["silla", "/tarea/stories/es/s/silla.jpg"], ["sol", "/tarea/stories/es/s/sol.jpg"]],
      pages: [{"img": "Ss", "text": "Palabras con **s**."}, {"img": "/tarea/stories/es/s/sopa.jpg", "text": "El **sapo** toma **sopa**."}, {"img": "/tarea/stories/es/s/sol.jpg", "text": "La **sirena** ve el **sol**."}, {"img": "/tarea/stories/es/s/silla.jpg", "text": "¡Me siento en la **silla**!"}]
    },
    words: [["sapo", "/tarea/stories/es/s/sapo.jpg", "sapos", "¿Dónde está el sapo?"], ["sopa", "/tarea/stories/es/s/sopa.jpg", "sopas", "¿Dónde está la sopa?"], ["sofá", "/tarea/stories/es/s/sofa.jpg", "sofás", "¿Dónde está el sofá?"], ["silla", "/tarea/stories/es/s/silla.jpg", "sillas", "¿Dónde está la silla?"], ["sol", "/tarea/stories/es/s/sol.jpg", "soles", "¿Dónde está el sol?"], ["sandía", "/tarea/stories/es/s/sandia.jpg", "sandías", "¿Dónde está la sandía?"], ["sirena", "/tarea/stories/es/s/sirena.jpg", "sirenas", "¿Dónde está la sirena?"], ["sushi", "/tarea/stories/es/s/sushi.jpg", "sushis", "¿Dónde está el sushi?"]],
    build: [["sapo", "/tarea/stories/es/s/sapo.jpg", ["sa", "po"]], ["sopa", "/tarea/stories/es/s/sopa.jpg", ["so", "pa"]], ["sofá", "/tarea/stories/es/s/sofa.jpg", ["so", "fá"]], ["silla", "/tarea/stories/es/s/silla.jpg", ["si", "lla"]], ["sandía", "/tarea/stories/es/s/sandia.jpg", ["san", "dí", "a"]]],
    sort: { boxes: ["sa", "si"], items: [["sapo", "/tarea/stories/es/s/sapo.jpg", "sa"], ["sandía", "/tarea/stories/es/s/sandia.jpg", "sa"], ["silla", "/tarea/stories/es/s/silla.jpg", "si"], ["sirena", "/tarea/stories/es/s/sirena.jpg", "si"]] },
    peek: { say: '¡Busca: {w}!' },
    memory: [["sapo", "/tarea/stories/es/s/sapo.jpg", "sapo"], ["sopa", "/tarea/stories/es/s/sopa.jpg", "sopa"], ["sofá", "/tarea/stories/es/s/sofa.jpg", "sofá"], ["silla", "/tarea/stories/es/s/silla.jpg", "silla"], ["sol", "/tarea/stories/es/s/sol.jpg", "sol"]],
    count: [["sapo", "/tarea/stories/es/s/sapo.jpg", "sapos", "¿Cuántos sapos hay?"], ["sopa", "/tarea/stories/es/s/sopa.jpg", "sopas", "¿Cuántas sopas hay?"], ["sofá", "/tarea/stories/es/s/sofa.jpg", "sofás", "¿Cuántos sofás hay?"]], countMax: 5,
    say: [["sapo", "/tarea/stories/es/s/sapo.jpg"], ["sopa", "/tarea/stories/es/s/sopa.jpg"], ["sofá", "/tarea/stories/es/s/sofa.jpg"], ["silla", "/tarea/stories/es/s/silla.jpg"]]
  },
  {
    /* Letra P (semana 1): sílabas pa, pe, pi, po, pu. Emoji por ahora. */
    id: 'es-letra-p-1', start: '2027-01-25', lang: 'es', title: "Pa, pe, pi, po, pu", es: 'Sílabas con P',
    icon: "Pp",
    acts: ['story','listen','bubble','quiz','memory','say','trace'],
    story: {
      review: [["pato", "🦆"], ["pera", "🍐"], ["piña", "🍍"], ["pollo", "🐔"], ["pulpo", "🐙"]],
      pages: [{"img": "Pp", "text": "Esta es la letra **p**."}, {"img": "🦆", "text": "**pa**, **pa**, **pato**."}, {"img": "🍐", "text": "**pe**, **pe**, **pera**."}, {"img": "🍍", "text": "**pi**, **pi**, **piña**."}, {"img": "🐔", "text": "**po**, **po**, **pollo**."}, {"img": "🐙", "text": "**pu**, **pu**, **pulpo**."}, {"img": "pa pe pi po pu", "text": "**pa**, **pe**, **pi**, **po**, **pu**."}]
    },
    words: [["pato", "🦆"], ["papa", "🥔"], ["pera", "🍐"], ["perro", "🐶"], ["piña", "🍍"], ["pizza", "🍕"], ["pollo", "🐔"], ["pulpo", "🐙"]],
    listen: [["pa", "pa"], ["pe", "pe"], ["pi", "pi"], ["po", "po"], ["pu", "pu"]],
    bubble: [["pa", "pa"], ["pe", "pe"], ["pi", "pi"], ["po", "po"], ["pu", "pu"]],
    questions: [{"q": "¿Con qué sílaba empieza pato?", "a": "pa", "img": "🦆", "opts": [["pa", "pa"], ["pi", "pi"], ["pu", "pu"]]}, {"q": "¿Con qué sílaba empieza pera?", "a": "pe", "img": "🍐", "opts": [["pe", "pe"], ["po", "po"], ["pa", "pa"]]}, {"q": "¿Con qué sílaba empieza piña?", "a": "pi", "img": "🍍", "opts": [["pi", "pi"], ["pu", "pu"], ["pe", "pe"]]}, {"q": "¿Con qué sílaba empieza pollo?", "a": "po", "img": "🐔", "opts": [["po", "po"], ["pa", "pa"], ["pi", "pi"]]}, {"q": "¿Con qué sílaba empieza pulpo?", "a": "pu", "img": "🐙", "opts": [["pu", "pu"], ["pe", "pe"], ["po", "po"]]}],
    memory: [["pa", "pa", "🦆"], ["pe", "pe", "🍐"], ["pi", "pi", "🍍"], ["po", "po", "🐔"], ["pu", "pu", "🐙"]],
    say: [["pa", "pa"], ["pe", "pe"], ["pi", "pi"], ["po", "po"], ["pu", "pu"]],
    trace: ["P", "p", "pa", "po"]
  },
  {
    /* Letra P (semana 2): palabras con P. Emoji por ahora (M y S usan sus dibujos). */
    id: 'es-letra-p-2', start: '2027-02-01', lang: 'es', title: 'Palabras con P', es: 'Palabras con P',
    icon: "Pp",
    acts: ['story','listen','build','sort','peek','memory','count','say'],
    story: {
      review: [["pato", "🦆"], ["papa", "🥔"], ["pera", "🍐"], ["perro", "🐶"], ["piña", "🍍"]],
      pages: [{"img": "Pp", "text": "Palabras con **p**."}, {"img": "🦆", "text": "**Pepe** tiene un **pato**."}, {"img": "🍐", "text": "El **pato** come **pera**."}, {"img": "🍕", "text": "¡**Papá** hace **pizza**!"}]
    },
    words: [["pato", "🦆", "patos", "¿Dónde está el pato?"], ["papa", "🥔", "papas", "¿Dónde está la papa?"], ["pera", "🍐", "peras", "¿Dónde está la pera?"], ["perro", "🐶", "perros", "¿Dónde está el perro?"], ["piña", "🍍", "piñas", "¿Dónde está la piña?"], ["pizza", "🍕", "pizzas", "¿Dónde está la pizza?"], ["pollo", "🐔", "pollos", "¿Dónde está el pollo?"], ["pulpo", "🐙", "pulpos", "¿Dónde está el pulpo?"]],
    build: [["pato", "🦆", ["pa", "to"]], ["papa", "🥔", ["pa", "pa"]], ["pera", "🍐", ["pe", "ra"]], ["perro", "🐶", ["pe", "rro"]], ["piña", "🍍", ["pi", "ña"]]],
    sort: { boxes: ["pa", "pe"], items: [["pato", "🦆", "pa"], ["papa", "🥔", "pa"], ["pera", "🍐", "pe"], ["perro", "🐶", "pe"]] },
    peek: { say: '¡Busca: {w}!' },
    memory: [["pato", "🦆", "pato"], ["papa", "🥔", "papa"], ["pera", "🍐", "pera"], ["perro", "🐶", "perro"], ["piña", "🍍", "piña"]],
    count: [["pato", "🦆", "patos", "¿Cuántos patos hay?"], ["papa", "🥔", "papas", "¿Cuántas papas hay?"], ["pera", "🍐", "peras", "¿Cuántas peras hay?"]], countMax: 5,
    say: [["pato", "🦆"], ["papa", "🥔"], ["pera", "🍐"], ["perro", "🐶"]]
  },
  {
    /* Letra L (semana 1): sílabas la, le, li, lo, lu. Emoji por ahora. */
    id: 'es-letra-l-1', start: '2027-02-08', lang: 'es', title: "La, le, li, lo, lu", es: 'Sílabas con L',
    icon: "Ll",
    acts: ['story','listen','bubble','quiz','memory','say','trace'],
    story: {
      review: [["lápiz", "✏️"], ["león", "🦁"], ["limón", "🍋"], ["loro", "🦜"], ["luna", "🌙"]],
      pages: [{"img": "Ll", "text": "Esta es la letra **l**."}, {"img": "✏️", "text": "**la**, **la**, **lápiz**."}, {"img": "🦁", "text": "**le**, **le**, **león**."}, {"img": "🍋", "text": "**li**, **li**, **limón**."}, {"img": "🦜", "text": "**lo**, **lo**, **loro**."}, {"img": "🌙", "text": "**lu**, **lu**, **luna**."}, {"img": "la le li lo lu", "text": "**la**, **le**, **li**, **lo**, **lu**."}]
    },
    words: [["lápiz", "✏️"], ["lata", "🥫"], ["león", "🦁"], ["leche", "🥛"], ["limón", "🍋"], ["libro", "📖"], ["loro", "🦜"], ["lobo", "🐺"], ["luna", "🌙"], ["lupa", "🔍"]],
    listen: [["la", "la"], ["le", "le"], ["li", "li"], ["lo", "lo"], ["lu", "lu"]],
    bubble: [["la", "la"], ["le", "le"], ["li", "li"], ["lo", "lo"], ["lu", "lu"]],
    questions: [{"q": "¿Con qué sílaba empieza lápiz?", "a": "la", "img": "✏️", "opts": [["la", "la"], ["li", "li"], ["lu", "lu"]]}, {"q": "¿Con qué sílaba empieza león?", "a": "le", "img": "🦁", "opts": [["le", "le"], ["lo", "lo"], ["la", "la"]]}, {"q": "¿Con qué sílaba empieza limón?", "a": "li", "img": "🍋", "opts": [["li", "li"], ["lu", "lu"], ["le", "le"]]}, {"q": "¿Con qué sílaba empieza loro?", "a": "lo", "img": "🦜", "opts": [["lo", "lo"], ["la", "la"], ["li", "li"]]}, {"q": "¿Con qué sílaba empieza luna?", "a": "lu", "img": "🌙", "opts": [["lu", "lu"], ["le", "le"], ["lo", "lo"]]}],
    memory: [["la", "la", "✏️"], ["le", "le", "🦁"], ["li", "li", "🍋"], ["lo", "lo", "🦜"], ["lu", "lu", "🌙"]],
    say: [["la", "la"], ["le", "le"], ["li", "li"], ["lo", "lo"], ["lu", "lu"]],
    trace: ["L", "l", "la", "lo"]
  },
  {
    /* Letra L (semana 2): palabras con L. Emoji por ahora (M y S usan sus dibujos). */
    id: 'es-letra-l-2', start: '2027-02-15', lang: 'es', title: 'Palabras con L', es: 'Palabras con L',
    icon: "Ll",
    acts: ['story','listen','build','sort','peek','memory','count','say'],
    story: {
      review: [["lápiz", "✏️"], ["lata", "🥫"], ["león", "🦁"], ["leche", "🥛"], ["limón", "🍋"]],
      pages: [{"img": "Ll", "text": "Palabras con **l**."}, {"img": "🦜", "text": "**Lola** tiene un **loro**."}, {"img": "🥛", "text": "El **león** toma **leche**."}, {"img": "🌙", "text": "¡Mira la **luna**!"}]
    },
    words: [["lápiz", "✏️", "lápices", "¿Dónde está el lápiz?"], ["lata", "🥫", "latas", "¿Dónde está la lata?"], ["león", "🦁", "leones", "¿Dónde está el león?"], ["leche", "🥛", "leches", "¿Dónde está la leche?"], ["limón", "🍋", "limones", "¿Dónde está el limón?"], ["libro", "📖", "libros", "¿Dónde está el libro?"], ["loro", "🦜", "loros", "¿Dónde está el loro?"], ["lobo", "🐺", "lobos", "¿Dónde está el lobo?"], ["luna", "🌙", "lunas", "¿Dónde está la luna?"], ["lupa", "🔍", "lupas", "¿Dónde está la lupa?"]],
    build: [["lápiz", "✏️", ["lá", "piz"]], ["lata", "🥫", ["la", "ta"]], ["león", "🦁", ["le", "ón"]], ["leche", "🥛", ["le", "che"]], ["limón", "🍋", ["li", "món"]]],
    sort: { boxes: ["le", "lo"], items: [["león", "🦁", "le"], ["leche", "🥛", "le"], ["loro", "🦜", "lo"], ["lobo", "🐺", "lo"]] },
    peek: { say: '¡Busca: {w}!' },
    memory: [["lápiz", "✏️", "lápiz"], ["lata", "🥫", "lata"], ["león", "🦁", "león"], ["leche", "🥛", "leche"], ["limón", "🍋", "limón"]],
    count: [["lápiz", "✏️", "lápices", "¿Cuántos lápices hay?"], ["lata", "🥫", "latas", "¿Cuántas latas hay?"], ["león", "🦁", "leones", "¿Cuántos leones hay?"]], countMax: 5,
    say: [["lápiz", "✏️"], ["lata", "🥫"], ["león", "🦁"], ["leche", "🥛"]]
  },
  {
    /* Letra T (semana 1): sílabas ta, te, ti, to, tu. Emoji por ahora. */
    id: 'es-letra-t-1', start: '2027-02-22', lang: 'es', title: "Ta, te, ti, to, tu", es: 'Sílabas con T',
    icon: "Tt",
    acts: ['story','listen','bubble','quiz','memory','say','trace'],
    story: {
      review: [["taco", "🌮"], ["tenedor", "🍴"], ["tigre", "🐯"], ["tomate", "🍅"], ["tulipán", "🌷"]],
      pages: [{"img": "Tt", "text": "Esta es la letra **t**."}, {"img": "🌮", "text": "**ta**, **ta**, **taco**."}, {"img": "🍴", "text": "**te**, **te**, **tenedor**."}, {"img": "🐯", "text": "**ti**, **ti**, **tigre**."}, {"img": "🍅", "text": "**to**, **to**, **tomate**."}, {"img": "🌷", "text": "**tu**, **tu**, **tulipán**."}, {"img": "ta te ti to tu", "text": "**ta**, **te**, **ti**, **to**, **tu**."}]
    },
    words: [["taco", "🌮"], ["taza", "☕"], ["tambor", "🥁"], ["tenedor", "🍴"], ["tigre", "🐯"], ["tijeras", "✂️"], ["tomate", "🍅"], ["tortuga", "🐢"], ["tulipán", "🌷"]],
    listen: [["ta", "ta"], ["te", "te"], ["ti", "ti"], ["to", "to"], ["tu", "tu"]],
    bubble: [["ta", "ta"], ["te", "te"], ["ti", "ti"], ["to", "to"], ["tu", "tu"]],
    questions: [{"q": "¿Con qué sílaba empieza taco?", "a": "ta", "img": "🌮", "opts": [["ta", "ta"], ["ti", "ti"], ["tu", "tu"]]}, {"q": "¿Con qué sílaba empieza tenedor?", "a": "te", "img": "🍴", "opts": [["te", "te"], ["to", "to"], ["ta", "ta"]]}, {"q": "¿Con qué sílaba empieza tigre?", "a": "ti", "img": "🐯", "opts": [["ti", "ti"], ["tu", "tu"], ["te", "te"]]}, {"q": "¿Con qué sílaba empieza tomate?", "a": "to", "img": "🍅", "opts": [["to", "to"], ["ta", "ta"], ["ti", "ti"]]}, {"q": "¿Con qué sílaba empieza tulipán?", "a": "tu", "img": "🌷", "opts": [["tu", "tu"], ["te", "te"], ["to", "to"]]}],
    memory: [["ta", "ta", "🌮"], ["te", "te", "🍴"], ["ti", "ti", "🐯"], ["to", "to", "🍅"], ["tu", "tu", "🌷"]],
    say: [["ta", "ta"], ["te", "te"], ["ti", "ti"], ["to", "to"], ["tu", "tu"]],
    trace: ["T", "t", "ta", "to"]
  },
  {
    /* Letra T (semana 2): palabras con T. Emoji por ahora (M y S usan sus dibujos). */
    id: 'es-letra-t-2', start: '2027-03-01', lang: 'es', title: 'Palabras con T', es: 'Palabras con T',
    icon: "Tt",
    acts: ['story','listen','build','sort','peek','memory','count','say'],
    story: {
      review: [["taco", "🌮"], ["taza", "☕"], ["tambor", "🥁"], ["tenedor", "🍴"], ["tigre", "🐯"]],
      pages: [{"img": "Tt", "text": "Palabras con **t**."}, {"img": "Tt", "text": "**Tito** come **tacos**."}, {"img": "🐢", "text": "La **tortuga** toma **té**."}, {"img": "🥁", "text": "¡El **tigre** toca el **tambor**!"}]
    },
    words: [["taco", "🌮", "tacos", "¿Dónde está el taco?"], ["taza", "☕", "tazas", "¿Dónde está la taza?"], ["tambor", "🥁", "tambores", "¿Dónde está el tambor?"], ["tenedor", "🍴", "tenedores", "¿Dónde está el tenedor?"], ["tigre", "🐯", "tigres", "¿Dónde está el tigre?"], ["tijeras", "✂️", "tijeras", "¿Dónde está las tijeras?"], ["tomate", "🍅", "tomates", "¿Dónde está el tomate?"], ["tortuga", "🐢", "tortugas", "¿Dónde está la tortuga?"], ["tulipán", "🌷", "tulipanes", "¿Dónde está el tulipán?"]],
    build: [["taco", "🌮", ["ta", "co"]], ["taza", "☕", ["ta", "za"]], ["tambor", "🥁", ["tam", "bor"]], ["tenedor", "🍴", ["te", "ne", "dor"]], ["tigre", "🐯", ["ti", "gre"]]],
    sort: { boxes: ["ta", "ti"], items: [["taco", "🌮", "ta"], ["taza", "☕", "ta"], ["tambor", "🥁", "ta"], ["tigre", "🐯", "ti"], ["tijeras", "✂️", "ti"]] },
    peek: { say: '¡Busca: {w}!' },
    memory: [["taco", "🌮", "taco"], ["taza", "☕", "taza"], ["tambor", "🥁", "tambor"], ["tenedor", "🍴", "tenedor"], ["tigre", "🐯", "tigre"]],
    count: [["taco", "🌮", "tacos", "¿Cuántos tacos hay?"], ["taza", "☕", "tazas", "¿Cuántas tazas hay?"], ["tambor", "🥁", "tambores", "¿Cuántos tambores hay?"]], countMax: 5,
    say: [["taco", "🌮"], ["taza", "☕"], ["tambor", "🥁"], ["tenedor", "🍴"]]
  },
  {
    /* Letra D (semana 1): sílabas da, de, di, do, du. Emoji por ahora. */
    id: 'es-letra-d-1', start: '2027-03-08', lang: 'es', title: "Da, de, di, do, du", es: 'Sílabas con D',
    icon: "Dd",
    acts: ['story','listen','bubble','quiz','memory','say','trace'],
    story: {
      review: [["dado", "🎲"], ["dedo", "👆"], ["dinosaurio", "🦕"], ["dona", "🍩"], ["ducha", "🚿"]],
      pages: [{"img": "Dd", "text": "Esta es la letra **d**."}, {"img": "🎲", "text": "**da**, **da**, **dado**."}, {"img": "👆", "text": "**de**, **de**, **dedo**."}, {"img": "🦕", "text": "**di**, **di**, **dinosaurio**."}, {"img": "🍩", "text": "**do**, **do**, **dona**."}, {"img": "🚿", "text": "**du**, **du**, **ducha**."}, {"img": "da de di do du", "text": "**da**, **de**, **di**, **do**, **du**."}]
    },
    words: [["dado", "🎲"], ["dedo", "👆"], ["delfín", "🐬"], ["dinosaurio", "🦕"], ["diamante", "💎"], ["dona", "🍩"], ["doctor", "🧑‍⚕️"], ["ducha", "🚿"], ["durazno", "🍑"]],
    listen: [["da", "da"], ["de", "de"], ["di", "di"], ["do", "do"], ["du", "du"]],
    bubble: [["da", "da"], ["de", "de"], ["di", "di"], ["do", "do"], ["du", "du"]],
    questions: [{"q": "¿Con qué sílaba empieza dado?", "a": "da", "img": "🎲", "opts": [["da", "da"], ["di", "di"], ["du", "du"]]}, {"q": "¿Con qué sílaba empieza dedo?", "a": "de", "img": "👆", "opts": [["de", "de"], ["do", "do"], ["da", "da"]]}, {"q": "¿Con qué sílaba empieza dinosaurio?", "a": "di", "img": "🦕", "opts": [["di", "di"], ["du", "du"], ["de", "de"]]}, {"q": "¿Con qué sílaba empieza dona?", "a": "do", "img": "🍩", "opts": [["do", "do"], ["da", "da"], ["di", "di"]]}, {"q": "¿Con qué sílaba empieza ducha?", "a": "du", "img": "🚿", "opts": [["du", "du"], ["de", "de"], ["do", "do"]]}],
    memory: [["da", "da", "🎲"], ["de", "de", "👆"], ["di", "di", "🦕"], ["do", "do", "🍩"], ["du", "du", "🚿"]],
    say: [["da", "da"], ["de", "de"], ["di", "di"], ["do", "do"], ["du", "du"]],
    trace: ["D", "d", "da", "do"]
  },
  {
    /* Letra D (semana 2): palabras con D. Emoji por ahora (M y S usan sus dibujos). */
    id: 'es-letra-d-2', start: '2027-03-15', lang: 'es', title: 'Palabras con D', es: 'Palabras con D',
    icon: "Dd",
    acts: ['story','listen','build','sort','peek','memory','count','say'],
    story: {
      review: [["dado", "🎲"], ["dedo", "👆"], ["delfín", "🐬"], ["dinosaurio", "🦕"], ["diamante", "💎"]],
      pages: [{"img": "Dd", "text": "Palabras con **d**."}, {"img": "🎲", "text": "**Dani** tiene un **dado**."}, {"img": "🍩", "text": "El **delfín** come una **dona**."}, {"img": "🚿", "text": "¡El **dinosaurio** se da una **ducha**!"}]
    },
    words: [["dado", "🎲", "dados", "¿Dónde está el dado?"], ["dedo", "👆", "dedos", "¿Dónde está el dedo?"], ["delfín", "🐬", "delfines", "¿Dónde está el delfín?"], ["dinosaurio", "🦕", "dinosaurios", "¿Dónde está el dinosaurio?"], ["diamante", "💎", "diamantes", "¿Dónde está el diamante?"], ["dona", "🍩", "donas", "¿Dónde está la dona?"], ["doctor", "🧑‍⚕️", "doctores", "¿Dónde está el doctor?"], ["ducha", "🚿", "duchas", "¿Dónde está la ducha?"], ["durazno", "🍑", "duraznos", "¿Dónde está el durazno?"]],
    build: [["dado", "🎲", ["da", "do"]], ["dedo", "👆", ["de", "do"]], ["delfín", "🐬", ["del", "fín"]], ["dinosaurio", "🦕", ["di", "no", "sau", "rio"]], ["diamante", "💎", ["dia", "man", "te"]]],
    sort: { boxes: ["do", "du"], items: [["dona", "🍩", "do"], ["doctor", "🧑‍⚕️", "do"], ["ducha", "🚿", "du"], ["durazno", "🍑", "du"]] },
    peek: { say: '¡Busca: {w}!' },
    memory: [["dado", "🎲", "dado"], ["dedo", "👆", "dedo"], ["delfín", "🐬", "delfín"], ["dinosaurio", "🦕", "dinosaurio"], ["diamante", "💎", "diamante"]],
    count: [["dado", "🎲", "dados", "¿Cuántos dados hay?"], ["dedo", "👆", "dedos", "¿Cuántos dedos hay?"], ["delfín", "🐬", "delfines", "¿Cuántos delfines hay?"]], countMax: 5,
    say: [["dado", "🎲"], ["dedo", "👆"], ["delfín", "🐬"], ["dinosaurio", "🦕"]]
  },
  {
    /* Letra N (semana 1): sílabas na, ne, ni, no, nu. Emoji por ahora. */
    id: 'es-letra-n-1', start: '2027-03-22', lang: 'es', title: "Na, ne, ni, no, nu", es: 'Sílabas con N',
    icon: "Nn",
    acts: ['story','listen','bubble','quiz','memory','say','trace'],
    story: {
      review: [["nariz", "👃"], ["nene", "👶"], ["nido", "🪺"], ["nopal", "🌵"], ["nube", "☁️"]],
      pages: [{"img": "Nn", "text": "Esta es la letra **n**."}, {"img": "👃", "text": "**na**, **na**, **nariz**."}, {"img": "👶", "text": "**ne**, **ne**, **nene**."}, {"img": "🪺", "text": "**ni**, **ni**, **nido**."}, {"img": "🌵", "text": "**no**, **no**, **nopal**."}, {"img": "☁️", "text": "**nu**, **nu**, **nube**."}, {"img": "na ne ni no nu", "text": "**na**, **ne**, **ni**, **no**, **nu**."}]
    },
    words: [["nariz", "👃"], ["naranja", "🍊"], ["nene", "👶"], ["nido", "🪺"], ["niño", "🧒"], ["nopal", "🌵"], ["noche", "🌙"], ["nube", "☁️"], ["nuez", "🌰"]],
    listen: [["na", "na"], ["ne", "ne"], ["ni", "ni"], ["no", "no"], ["nu", "nu"]],
    bubble: [["na", "na"], ["ne", "ne"], ["ni", "ni"], ["no", "no"], ["nu", "nu"]],
    questions: [{"q": "¿Con qué sílaba empieza nariz?", "a": "na", "img": "👃", "opts": [["na", "na"], ["ni", "ni"], ["nu", "nu"]]}, {"q": "¿Con qué sílaba empieza nene?", "a": "ne", "img": "👶", "opts": [["ne", "ne"], ["no", "no"], ["na", "na"]]}, {"q": "¿Con qué sílaba empieza nido?", "a": "ni", "img": "🪺", "opts": [["ni", "ni"], ["nu", "nu"], ["ne", "ne"]]}, {"q": "¿Con qué sílaba empieza nopal?", "a": "no", "img": "🌵", "opts": [["no", "no"], ["na", "na"], ["ni", "ni"]]}, {"q": "¿Con qué sílaba empieza nube?", "a": "nu", "img": "☁️", "opts": [["nu", "nu"], ["ne", "ne"], ["no", "no"]]}],
    memory: [["na", "na", "👃"], ["ne", "ne", "👶"], ["ni", "ni", "🪺"], ["no", "no", "🌵"], ["nu", "nu", "☁️"]],
    say: [["na", "na"], ["ne", "ne"], ["ni", "ni"], ["no", "no"], ["nu", "nu"]],
    trace: ["N", "n", "na", "no"]
  },
  {
    /* Letra N (semana 2): palabras con N. Emoji por ahora (M y S usan sus dibujos). */
    id: 'es-letra-n-2', start: '2027-03-29', lang: 'es', title: 'Palabras con N', es: 'Palabras con N',
    icon: "Nn",
    acts: ['story','listen','build','sort','peek','memory','count','say'],
    story: {
      review: [["nariz", "👃"], ["naranja", "🍊"], ["nene", "👶"], ["nido", "🪺"], ["niño", "🧒"]],
      pages: [{"img": "Nn", "text": "Palabras con **n**."}, {"img": "🍊", "text": "**Nora** come una **naranja**."}, {"img": "☁️", "text": "El **nene** ve una **nube**."}, {"img": "🌵", "text": "¡El **nido** está en el **nopal**!"}]
    },
    words: [["nariz", "👃", "narices", "¿Dónde está la nariz?"], ["naranja", "🍊", "naranjas", "¿Dónde está la naranja?"], ["nene", "👶", "nenes", "¿Dónde está el nene?"], ["nido", "🪺", "nidos", "¿Dónde está el nido?"], ["niño", "🧒", "niños", "¿Dónde está el niño?"], ["nopal", "🌵", "nopales", "¿Dónde está el nopal?"], ["noche", "🌙", "noches", "¿Dónde está la noche?"], ["nube", "☁️", "nubes", "¿Dónde está la nube?"], ["nuez", "🌰", "nueces", "¿Dónde está la nuez?"]],
    build: [["nariz", "👃", ["na", "riz"]], ["naranja", "🍊", ["na", "ran", "ja"]], ["nene", "👶", ["ne", "ne"]], ["nido", "🪺", ["ni", "do"]], ["niño", "🧒", ["ni", "ño"]]],
    sort: { boxes: ["na", "no"], items: [["nariz", "👃", "na"], ["naranja", "🍊", "na"], ["nopal", "🌵", "no"], ["noche", "🌙", "no"]] },
    peek: { say: '¡Busca: {w}!' },
    memory: [["nariz", "👃", "nariz"], ["naranja", "🍊", "naranja"], ["nene", "👶", "nene"], ["nido", "🪺", "nido"], ["niño", "🧒", "niño"]],
    count: [["nariz", "👃", "narices", "¿Cuántas narices hay?"], ["naranja", "🍊", "naranjas", "¿Cuántas naranjas hay?"], ["nene", "👶", "nenes", "¿Cuántos nenes hay?"]], countMax: 5,
    say: [["nariz", "👃"], ["naranja", "🍊"], ["nene", "👶"], ["nido", "🪺"]]
  },
  {
    /* Letra R (semana 1): sílabas ra, re, ri, ro, ru. Emoji por ahora. */
    id: 'es-letra-r-1', start: '2027-04-05', lang: 'es', title: "Ra, re, ri, ro, ru", es: 'Sílabas con R',
    icon: "Rr",
    acts: ['story','listen','bubble','quiz','memory','say','trace'],
    story: {
      review: [["rana", "🐸"], ["regalo", "🎁"], ["rinoceronte", "🦏"], ["rosa", "🌹"], ["rueda", "🛞"]],
      pages: [{"img": "Rr", "text": "Esta es la letra **r**."}, {"img": "🐸", "text": "**ra**, **ra**, **rana**."}, {"img": "🎁", "text": "**re**, **re**, **regalo**."}, {"img": "🦏", "text": "**ri**, **ri**, **rinoceronte**."}, {"img": "🌹", "text": "**ro**, **ro**, **rosa**."}, {"img": "🛞", "text": "**ru**, **ru**, **rueda**."}, {"img": "ra re ri ro ru", "text": "**ra**, **re**, **ri**, **ro**, **ru**."}]
    },
    words: [["rana", "🐸"], ["ratón", "🐭"], ["regalo", "🎁"], ["reloj", "⌚"], ["rinoceronte", "🦏"], ["río", "🏞️"], ["rosa", "🌹"], ["robot", "🤖"], ["rueda", "🛞"]],
    listen: [["ra", "ra"], ["re", "re"], ["ri", "ri"], ["ro", "ro"], ["ru", "ru"]],
    bubble: [["ra", "ra"], ["re", "re"], ["ri", "ri"], ["ro", "ro"], ["ru", "ru"]],
    questions: [{"q": "¿Con qué sílaba empieza rana?", "a": "ra", "img": "🐸", "opts": [["ra", "ra"], ["ri", "ri"], ["ru", "ru"]]}, {"q": "¿Con qué sílaba empieza regalo?", "a": "re", "img": "🎁", "opts": [["re", "re"], ["ro", "ro"], ["ra", "ra"]]}, {"q": "¿Con qué sílaba empieza rinoceronte?", "a": "ri", "img": "🦏", "opts": [["ri", "ri"], ["ru", "ru"], ["re", "re"]]}, {"q": "¿Con qué sílaba empieza rosa?", "a": "ro", "img": "🌹", "opts": [["ro", "ro"], ["ra", "ra"], ["ri", "ri"]]}, {"q": "¿Con qué sílaba empieza rueda?", "a": "ru", "img": "🛞", "opts": [["ru", "ru"], ["re", "re"], ["ro", "ro"]]}],
    memory: [["ra", "ra", "🐸"], ["re", "re", "🎁"], ["ri", "ri", "🦏"], ["ro", "ro", "🌹"], ["ru", "ru", "🛞"]],
    say: [["ra", "ra"], ["re", "re"], ["ri", "ri"], ["ro", "ro"], ["ru", "ru"]],
    trace: ["R", "r", "ra", "ro"]
  },
  {
    /* Letra R (semana 2): palabras con R. Emoji por ahora (M y S usan sus dibujos). */
    id: 'es-letra-r-2', start: '2027-04-12', lang: 'es', title: 'Palabras con R', es: 'Palabras con R',
    icon: "Rr",
    acts: ['story','listen','build','sort','peek','memory','count','say'],
    story: {
      review: [["rana", "🐸"], ["ratón", "🐭"], ["regalo", "🎁"], ["reloj", "⌚"], ["rinoceronte", "🦏"]],
      pages: [{"img": "Rr", "text": "Palabras con **r**."}, {"img": "🌹", "text": "**Rita** tiene una **rosa**."}, {"img": "🎁", "text": "La **rana** ve un **regalo**."}, {"img": "⌚", "text": "¡El **ratón** tiene un **reloj**!"}]
    },
    words: [["rana", "🐸", "ranas", "¿Dónde está la rana?"], ["ratón", "🐭", "ratones", "¿Dónde está el ratón?"], ["regalo", "🎁", "regalos", "¿Dónde está el regalo?"], ["reloj", "⌚", "relojes", "¿Dónde está el reloj?"], ["rinoceronte", "🦏", "rinocerontes", "¿Dónde está el rinoceronte?"], ["río", "🏞️", "ríos", "¿Dónde está el río?"], ["rosa", "🌹", "rosas", "¿Dónde está la rosa?"], ["robot", "🤖", "robots", "¿Dónde está el robot?"], ["rueda", "🛞", "ruedas", "¿Dónde está la rueda?"]],
    build: [["rana", "🐸", ["ra", "na"]], ["ratón", "🐭", ["ra", "tón"]], ["regalo", "🎁", ["re", "ga", "lo"]], ["reloj", "⌚", ["re", "loj"]], ["rinoceronte", "🦏", ["ri", "no", "ce", "ron", "te"]]],
    sort: { boxes: ["ra", "ro"], items: [["rana", "🐸", "ra"], ["ratón", "🐭", "ra"], ["rosa", "🌹", "ro"], ["robot", "🤖", "ro"]] },
    peek: { say: '¡Busca: {w}!' },
    memory: [["rana", "🐸", "rana"], ["ratón", "🐭", "ratón"], ["regalo", "🎁", "regalo"], ["reloj", "⌚", "reloj"], ["rinoceronte", "🦏", "rinoceronte"]],
    count: [["rana", "🐸", "ranas", "¿Cuántas ranas hay?"], ["ratón", "🐭", "ratones", "¿Cuántos ratones hay?"], ["regalo", "🎁", "regalos", "¿Cuántos regalos hay?"]], countMax: 5,
    say: [["rana", "🐸"], ["ratón", "🐭"], ["regalo", "🎁"], ["reloj", "⌚"]]
  }
],
};
window.WEEKS = window.WEEK_SETS.K3;   // default set


/* ---------- Lessons & teacher schedule ----------
   Every week above is a "lesson". A teacher can move a lesson to another week, hide it, or
   give her class a lesson from another set (Teacher page -> Lecciones). Those choices come
   from the server as rows { lesson_id, start } (start = Monday 'YYYY-MM-DD', or null = hidden).
   A lesson with no row keeps its own date, if it belongs to the class's set. */
window.ALL_LESSONS = (() => { const seen = {}, out = [];
  for (const [set, list] of Object.entries(window.WEEK_SETS))
    for (const w of list) if (!seen[w.id]) { seen[w.id] = 1; out.push(Object.assign({ set }, w)); }
  return out; })();
/* "Prueba" = test class: every lesson of every group, all open now, for trying out the activities */
window.WEEK_SETS.Prueba = window.ALL_LESSONS;
window.lessonsFor = (content, schedule) => {
  if (content === 'Prueba') {   // one lesson per week from Nov 23, so each has its own row on the calendar
    const d0 = new Date(2026, 10, 23), ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    return window.ALL_LESSONS.map((w, i) => Object.assign({}, w, { open: true, start: ymd(new Date(d0.getFullYear(), d0.getMonth(), d0.getDate() + 7 * i)) }));
  }
  const rows = {}; for (const r of schedule || []) rows[r.lesson_id] = r;
  const own = new Set((window.WEEK_SETS[content] || window.WEEK_SETS.K3 || []).map(w => w.id));
  const out = [];
  for (const w of window.ALL_LESSONS) {
    const r = rows[w.id];
    if (r) { if (r.start) out.push(Object.assign({}, w, { start: r.start, assigned: true })); }
    else if (own.has(w.id) && !w.draft) out.push(Object.assign({}, w));   // a draft waits for the teacher to give it a week
  }
  return out.sort((a, b) => (a.start || '9999').localeCompare(b.start || '9999'));
};
