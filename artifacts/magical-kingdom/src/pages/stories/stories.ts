import type { IconName } from '@/art/Icon';
import type { AnimalKind } from '@/store/types';

export type Backdrop = 'forest' | 'sky' | 'night' | 'cave' | 'garden' | 'sea' | 'castle';

export interface StoryNode {
  text: string;
  scene: Backdrop;
  friend?: AnimalKind;
  choices?: { label: string; icon: IconName; to: string }[];
  ending?: boolean;
}

export interface Story {
  id: string;
  title: string;
  cover: Backdrop;
  icon: IconName;
  friend: AnimalKind;
  nodes: Record<string, StoryNode>;
}

export const STORIES: Story[] = [
  {
    id: 'dragon',
    title: 'The Lost Baby Dragon',
    cover: 'forest',
    icon: 'moon',
    friend: 'dragon',
    nodes: {
      start: {
        scene: 'forest',
        friend: 'dragon',
        text: 'One evening, Bella and Della heard a tiny sound in the Whispering Woods. Hic! Hic! It was a baby dragon with the hiccups, lost and far from home. What should the sisters do?',
        choices: [
          { label: 'Follow the sparkles', icon: 'sparkle', to: 'sparkle' },
          { label: 'Ask the wise owl', icon: 'moon', to: 'owl' },
        ],
      },
      sparkle: {
        scene: 'sky',
        friend: 'dragon',
        text: 'The sparkles led up, up, up to a bridge made of clouds. Della held Bella\u2019s hand tight. Far across the clouds, a cave glowed warm and orange.',
        choices: [
          { label: 'Cross the cloud bridge', icon: 'heart', to: 'cave' },
          { label: 'Sing a calling song', icon: 'star', to: 'song' },
        ],
      },
      owl: {
        scene: 'night',
        friend: 'dragon',
        text: 'Wise Old Owl blinked her big eyes. \u201cBaby dragons love warm cocoa and lullabies,\u201d she hooted. \u201cAnd his mama lives by the Lagoon.\u201d',
        choices: [
          { label: 'Go to the Lagoon', icon: 'fish', to: 'lagoon' },
          { label: 'Make warm cocoa', icon: 'cake', to: 'cocoa' },
        ],
      },
      cave: {
        scene: 'cave',
        friend: 'dragon',
        ending: true,
        text: 'Mama Dragon came rushing out of the glowing cave! She wrapped her soft wings around her baby, and then around Bella and Della too. It was the warmest, biggest dragon hug in the whole kingdom. The End.',
      },
      song: {
        scene: 'sky',
        friend: 'dragon',
        ending: true,
        text: 'Bella and Della sang their very best bedtime song, together. Far away, Mama Dragon heard it and swooped down on rainbow wings. \u201cThank you for being so kind,\u201d she said. The End.',
      },
      lagoon: {
        scene: 'sea',
        friend: 'dragon',
        ending: true,
        text: 'At the Lagoon, Mama Dragon was blowing worried bubbles. When she saw her baby, she blew a giant rainbow of joy across the water, and gave the sisters a ride home on her back. The End.',
      },
      cocoa: {
        scene: 'castle',
        friend: 'dragon',
        ending: true,
        text: 'The baby dragon sipped warm cocoa. His hiccups stopped, and he fell fast asleep on Della\u2019s lap while Bella stroked his little head. In the morning, Mama Dragon came to take him home, with a hug for everyone. The End.',
      },
    },
  },
  {
    id: 'rainbow',
    title: 'The Rainbow\u2019s Lost Colours',
    cover: 'garden',
    icon: 'color',
    friend: 'bunny',
    nodes: {
      start: {
        scene: 'garden',
        friend: 'bunny',
        text: 'One morning, the rainbow over the kingdom had turned all grey! \u201cOh no,\u201d said Della. \u201cDon\u2019t worry,\u201d said Bella. \u201cWe\u2019ll find the colours together.\u201d Where should they look?',
        choices: [
          { label: 'The flower garden', icon: 'flower', to: 'flowers' },
          { label: 'Under the sea', icon: 'fish', to: 'sea' },
        ],
      },
      flowers: {
        scene: 'garden',
        friend: 'bunny',
        text: 'In the flower garden, Buttons the bunny pointed his nose. The red and yellow colours were hiding inside the tulips, giggling!',
        choices: [
          { label: 'Tickle the tulips', icon: 'hand', to: 'tickle' },
          { label: 'Ask them nicely', icon: 'heart', to: 'ask' },
        ],
      },
      sea: {
        scene: 'sea',
        friend: 'duckling',
        text: 'Down in the sparkly sea, the blue and green colours were playing tag with the little fish. Swish, swish!',
        choices: [
          { label: 'Play tag too', icon: 'ball', to: 'tag' },
          { label: 'Blow a magic bubble', icon: 'bubbles', to: 'bubble' },
        ],
      },
      tickle: {
        scene: 'sky',
        friend: 'bunny',
        ending: true,
        text: 'Bella and Della tickled the tulips, and the colours laughed so hard they bounced right back up into the sky! The rainbow shone brighter than ever. The End.',
      },
      ask: {
        scene: 'sky',
        friend: 'bunny',
        ending: true,
        text: '\u201cPlease come home, colours,\u201d said Della, in her kindest voice. \u201cThe kingdom misses you,\u201d said Bella. The colours flew home, painting a rainbow with two extra stripes: one for each sister. The End.',
      },
      tag: {
        scene: 'sea',
        friend: 'duckling',
        ending: true,
        text: 'The sisters played tag with the colours until everyone was out of breath and happy. Then the colours swam up into the sky, and the rainbow sparkled over the sea. The End.',
      },
      bubble: {
        scene: 'sky',
        friend: 'duckling',
        ending: true,
        text: 'Bella and Della blew one giant bubble together. The blue and green colours jumped inside, and the bubble floated up, up, up, and popped into a beautiful rainbow. The End.',
      },
    },
  },
  {
    id: 'moon',
    title: 'The Moon\u2019s Missing Lullaby',
    cover: 'night',
    icon: 'star',
    friend: 'unicorn',
    nodes: {
      start: {
        scene: 'night',
        friend: 'unicorn',
        text: 'The Moon could not fall asleep. She had forgotten her lullaby! Bella and Della climbed onto Starlight the unicorn to help. Where should they fly?',
        choices: [
          { label: 'Up to the stars', icon: 'star', to: 'stars' },
          { label: 'To the sleepy bunnies', icon: 'heart', to: 'bunnies' },
        ],
      },
      stars: {
        scene: 'sky',
        friend: 'unicorn',
        text: 'The stars twinkled in a little tune. \u201cWe remember the first part,\u201d they whispered. \u201cTwinkle, twinkle\u2026\u201d But what comes next?',
        choices: [
          { label: 'Count the stars', icon: 'number', to: 'count' },
          { label: 'Hum together', icon: 'speaker', to: 'hum' },
        ],
      },
      bunnies: {
        scene: 'forest',
        friend: 'bunny',
        text: 'The sleepy bunnies were snuggled in their burrow. \u201cThe Moon\u2019s lullaby?\u201d yawned the littlest bunny. \u201cIt sounds like a hug.\u201d',
        choices: [
          { label: 'Give a big hug', icon: 'cuddle', to: 'hug' },
          { label: 'Tuck them in', icon: 'moon', to: 'tuck' },
        ],
      },
      count: {
        scene: 'night',
        friend: 'unicorn',
        ending: true,
        text: 'One, two, three, four, five! Each star the sisters counted rang like a tiny bell, and together they made the Moon\u2019s lullaby. The Moon smiled, yawned, and drifted off to sleep. Goodnight, Moon. The End.',
      },
      hum: {
        scene: 'night',
        friend: 'unicorn',
        ending: true,
        text: 'Bella hummed high and Della hummed low, and together it sounded just right. \u201cThat\u2019s my song!\u201d said the Moon. She sang it all night long, softly, for every child in the kingdom. The End.',
      },
      hug: {
        scene: 'night',
        friend: 'bunny',
        ending: true,
        text: 'Bella and Della hugged each other tight, and the hug made a soft, warm sound, like a lullaby. The Moon heard it and remembered. She sang until the whole kingdom was dreaming. The End.',
      },
      tuck: {
        scene: 'castle',
        friend: 'bunny',
        ending: true,
        text: 'As the sisters tucked the bunnies in, they whispered, \u201cGoodnight, sleep tight.\u201d That was it! That was the Moon\u2019s lullaby. The Moon sang it softly, and Bella and Della flew home to their own cosy beds. The End.',
      },
    },
  },
];
