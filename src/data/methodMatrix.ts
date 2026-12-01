/**
 * One matrix for /method-comparison and its one-page print sheet.
 *
 * `showDrafts` stays false until Tim reviews the cells marked draft.
 * While it is false, a draft cell renders only `draftLine` and does not
 * show a Fits / Depends / Wrong rating. Flip the flag after review.
 */
export const showDrafts = false;

export const draftLine = 'Depends on your site. Call us.';

export type Rating = 'fits' | 'depends' | 'wrong';
export type CellStatus = 'approved' | 'draft';

export interface MethodEntry {
  id: string;
  name: string;
  printName: string;
  href: string;
  /** Short cost character. No dollar amounts. Omitted when we are not stating one. */
  cost?: string;
}

export interface SituationEntry {
  id: string;
  label: string;
  /** Tight access has no page to link. */
  href?: string;
}

export interface MatrixCell {
  method: string;
  situation: string;
  rating: Rating;
  sentence: string;
  shortLabel: string;
  status: CellStatus;
}

export const methods: MethodEntry[] = [
  {
    id: 'helical',
    name: 'Helical piers',
    printName: 'Helical',
    href: '/helical-piers-deep-dive',
    cost: 'Usually mid-priced, the workhorse',
  },
  {
    id: 'push',
    name: 'Push (resistance) piers',
    printName: 'Push piers',
    href: '/push-piers-deep-dive',
    cost: 'Usually least expensive pier',
  },
  {
    id: 'micropile',
    name: 'Micropiles',
    printName: 'Micropiles',
    href: '/micropiles-deep-dive',
    cost: 'Usually most expensive pier',
  },
  {
    id: 'grout',
    name: 'Compaction grouting and mud jacking',
    printName: 'Grout / mud',
    href: '/compaction-grouting-deep-dive',
  },
  {
    id: 'foam',
    name: 'Foam injection',
    printName: 'Foam',
    href: '/foam-injection-deep-dive',
  },
  {
    id: 'drainage',
    name: 'Drainage and grading',
    printName: 'Drainage',
    href: '/drainage-correction-deep-dive',
    cost: 'Often least expensive overall',
  },
];

export const situations: SituationEntry[] = [
  { id: 'adobe', label: 'Adobe', href: '/santa-fe-nm#adobe' },
  { id: 'wood', label: 'Wood frame on slab', href: '/our-approach' },
  { id: 'heavy', label: 'Heavy or commercial', href: '/common-concerns' },
  { id: 'rock', label: 'Rock, cobbles, caliche', href: '/rio-rancho-nm#geology' },
  { id: 'clay', label: 'Expansive clay', href: '/expansive-soil' },
  { id: 'collapsible', label: 'Collapsible soil or fill', href: '/collapsible-soil' },
  { id: 'valley', label: 'Rio Grande Valley, high water table', href: '/albuquerque-nm#north-valley' },
  { id: 'slab', label: 'Sunken slab or walk', href: '/foam-injection-deep-dive' },
  { id: 'access', label: 'Tight access' },
];

export const cells: MatrixCell[] = [
  {
    method: 'Helical piers',
    situation: 'Adobe',
    rating: 'depends',
    sentence:
      'Helical piers depend on the site for adobe because they need no building weight, but the footing must be able to hold a bracket.',
    shortLabel: 'Depends · footing must hold',
    status: 'draft',
  },
  {
    method: 'Helical piers',
    situation: 'Wood frame on slab',
    rating: 'fits',
    sentence:
      'Helical piers fit a wood-frame house on a slab because they need no building weight and are the usual first choice when the soil and the depth allow.',
    shortLabel: 'Fits · first choice',
    status: 'approved',
  },
  {
    method: 'Helical piers',
    situation: 'Heavy or commercial',
    rating: 'depends',
    sentence:
      'Helical piers depend on the site for a heavy or commercial building because pier size and count are designed to the load.',
    shortLabel: 'Depends · sized to the load',
    status: 'draft',
  },
  {
    method: 'Helical piers',
    situation: 'Rock, cobbles, caliche',
    rating: 'depends',
    sentence:
      'Helical piers depend on the site in rock, cobbles, or caliche because they can stop short of the needed depth, and a micropile is the fallback.',
    shortLabel: 'Depends · may stop short',
    status: 'approved',
  },
  {
    method: 'Helical piers',
    situation: 'Expansive clay',
    rating: 'depends',
    sentence:
      'Helical piers depend on the site in expansive clay because they carry load to deeper soil and do nothing about the moisture that makes the clay swell.',
    shortLabel: 'Depends · swell remains',
    status: 'approved',
  },
  {
    method: 'Helical piers',
    situation: 'Collapsible soil or fill',
    rating: 'fits',
    sentence:
      'Helical piers fit collapsible soil or fill when firm soil can be reached below the loose material.',
    shortLabel: 'Fits · firm soil below',
    status: 'approved',
  },
  {
    method: 'Helical piers',
    situation: 'Rio Grande Valley, high water table',
    rating: 'fits',
    sentence:
      'Helical piers fit the Rio Grande Valley, including a high water table, because they are used often here, and the design still needs soil strength, measured in blow counts, and water depth.',
    shortLabel: 'Fits · needs blow counts',
    status: 'approved',
  },
  {
    method: 'Helical piers',
    situation: 'Sunken slab or walk',
    rating: 'wrong',
    sentence:
      'Helical piers are usually the wrong tool for a sunken slab or walk because they hold up footings and are not the tool for a walk or a driveway.',
    shortLabel: 'Wrong · holds footings only',
    status: 'draft',
  },
  {
    method: 'Helical piers',
    situation: 'Tight access',
    rating: 'depends',
    sentence:
      'Helical piers depend on the site in tight access because hand-held equipment is an option, and it still depends on the load and the depth.',
    shortLabel: 'Depends · load and depth',
    status: 'draft',
  },
  {
    method: 'Push (resistance) piers',
    situation: 'Adobe',
    rating: 'wrong',
    sentence:
      'Push (resistance) piers are usually the wrong tool for adobe because jacking against an adobe wall can crack it, even though the wall is heavy.',
    shortLabel: 'Wrong · can crack wall',
    status: 'approved',
  },
  {
    method: 'Push (resistance) piers',
    situation: 'Wood frame on slab',
    rating: 'wrong',
    sentence:
      'Push (resistance) piers are usually the wrong tool for a wood-frame house on a slab because there is usually not enough building weight to use them.',
    shortLabel: 'Wrong · not enough weight',
    status: 'approved',
  },
  {
    method: 'Push (resistance) piers',
    situation: 'Heavy or commercial',
    rating: 'fits',
    sentence:
      'Push (resistance) piers fit a heavy or commercial building when there is enough building weight to use them and the footing can take the force.',
    shortLabel: 'Fits · if footing holds',
    status: 'approved',
  },
  {
    method: 'Push (resistance) piers',
    situation: 'Rock, cobbles, caliche',
    rating: 'depends',
    sentence:
      'Push (resistance) piers depend on the site in rock, cobbles, or caliche because they can work where a hard layer sits at a known, steady depth and the building is heavy enough.',
    shortLabel: 'Depends · known hard layer',
    status: 'approved',
  },
  {
    method: 'Push (resistance) piers',
    situation: 'Expansive clay',
    rating: 'wrong',
    sentence:
      'Push (resistance) piers are usually the wrong tool in expansive clay because piers meant for settlement can make a heaving house worse.',
    shortLabel: 'Wrong · can worsen heave',
    status: 'approved',
  },
  {
    method: 'Push (resistance) piers',
    situation: 'Collapsible soil or fill',
    rating: 'depends',
    sentence:
      'Push (resistance) piers depend on the site in collapsible soil or fill because they can be used only with enough building weight.',
    shortLabel: 'Depends · needs the weight',
    status: 'approved',
  },
  {
    method: 'Push (resistance) piers',
    situation: 'Rio Grande Valley, high water table',
    rating: 'depends',
    sentence:
      'Push (resistance) piers depend on the site in the Rio Grande Valley, including a high water table, because they need enough building weight to use them.',
    shortLabel: 'Depends · valley needs weight',
    status: 'draft',
  },
  {
    method: 'Push (resistance) piers',
    situation: 'Sunken slab or walk',
    rating: 'wrong',
    sentence:
      'Push (resistance) piers are usually the wrong tool for a sunken slab or walk because they are not for a lightly loaded floor slab or flatwork.',
    shortLabel: 'Wrong · not for flatwork',
    status: 'approved',
  },
  {
    method: 'Push (resistance) piers',
    situation: 'Tight access',
    rating: 'depends',
    sentence:
      'Push (resistance) piers depend on the site in tight access because the footing still has to be dug out and reached.',
    shortLabel: 'Depends · footing dug out',
    status: 'draft',
  },
  {
    method: 'Micropiles',
    situation: 'Adobe',
    rating: 'depends',
    sentence:
      'Micropiles depend on the site for adobe because they do not push against the wall, but they still need a sound connection.',
    shortLabel: 'Depends · needs a connection',
    status: 'draft',
  },
  {
    method: 'Micropiles',
    situation: 'Wood frame on slab',
    rating: 'depends',
    sentence:
      'Micropiles depend on the site for a wood-frame house on a slab because they work, but they cost more than most houses need.',
    shortLabel: 'Depends · more than needed',
    status: 'approved',
  },
  {
    method: 'Micropiles',
    situation: 'Heavy or commercial',
    rating: 'fits',
    sentence:
      'Micropiles fit a heavy or commercial building because they carry real structural load with an engineered design.',
    shortLabel: 'Fits · engineered load',
    status: 'approved',
  },
  {
    method: 'Micropiles',
    situation: 'Rock, cobbles, caliche',
    rating: 'fits',
    sentence:
      'Micropiles fit rock, cobbles, or caliche because they drill through what stops other piers, and where a micropile is needed, a push pier or a helical pier cannot be installed.',
    shortLabel: 'Fits · drills through',
    status: 'approved',
  },
  {
    method: 'Micropiles',
    situation: 'Expansive clay',
    rating: 'depends',
    sentence:
      'Micropiles depend on the site in expansive clay because they can resist uplift when designed for it, and water still has to be handled.',
    shortLabel: 'Depends · water remains',
    status: 'approved',
  },
  {
    method: 'Micropiles',
    situation: 'Collapsible soil or fill',
    rating: 'depends',
    sentence:
      'Micropiles depend on the site in collapsible soil or fill because they hold along their length, and loose layers can mean a deeper pile.',
    shortLabel: 'Depends · may go deeper',
    status: 'approved',
  },
  {
    method: 'Micropiles',
    situation: 'Rio Grande Valley, high water table',
    rating: 'depends',
    sentence:
      'Micropiles depend on the site in the Rio Grande Valley, including a high water table, because wet or layered ground makes drilling harder and costlier.',
    shortLabel: 'Depends · drilling costs more',
    status: 'draft',
  },
  {
    method: 'Micropiles',
    situation: 'Sunken slab or walk',
    rating: 'wrong',
    sentence:
      'Micropiles are usually the wrong tool for a sunken slab or walk because they are not the tool for a walk or a driveway.',
    shortLabel: 'Wrong · not a slab tool',
    status: 'draft',
  },
  {
    method: 'Micropiles',
    situation: 'Tight access',
    rating: 'fits',
    sentence:
      'Micropiles fit tight access because they are used where access is limited, and the work is slower and messier.',
    shortLabel: 'Fits · where access is tight',
    status: 'approved',
  },
  {
    method: 'Compaction grouting and mud jacking',
    situation: 'Adobe',
    rating: 'depends',
    sentence:
      'Compaction grouting and mud jacking depend on the site for adobe because pressure and ground lift must be tightly controlled near brittle walls.',
    shortLabel: 'Depends · control the pressure',
    status: 'draft',
  },
  {
    method: 'Compaction grouting and mud jacking',
    situation: 'Wood frame on slab',
    rating: 'depends',
    sentence:
      'Compaction grouting and mud jacking depend on the site for a wood-frame house on a slab because they apply only where soil can be densified or a slab has a void.',
    shortLabel: 'Depends · void or densify',
    status: 'approved',
  },
  {
    method: 'Compaction grouting and mud jacking',
    situation: 'Heavy or commercial',
    rating: 'depends',
    sentence:
      'Compaction grouting and mud jacking depend on the site for a heavy or commercial building because they improve the ground and do not carry load to a deep layer.',
    shortLabel: 'Depends · not deep support',
    status: 'approved',
  },
  {
    method: 'Compaction grouting and mud jacking',
    situation: 'Rock, cobbles, caliche',
    rating: 'wrong',
    sentence:
      'Compaction grouting and mud jacking are usually the wrong tool in rock, cobbles, or caliche because there is little to densify in rock or hardpan.',
    shortLabel: 'Wrong · little to densify',
    status: 'draft',
  },
  {
    method: 'Compaction grouting and mud jacking',
    situation: 'Expansive clay',
    rating: 'wrong',
    sentence:
      'Compaction grouting and mud jacking are usually the wrong tool in expansive clay because packing soil tighter does not stop clay from swelling.',
    shortLabel: 'Wrong · clay still swells',
    status: 'draft',
  },
  {
    method: 'Compaction grouting and mud jacking',
    situation: 'Collapsible soil or fill',
    rating: 'fits',
    sentence:
      'Compaction grouting and mud jacking fit collapsible soil or fill because they densify loose soil when the depth and the soil are right.',
    shortLabel: 'Fits · densifies loose soil',
    status: 'approved',
  },
  {
    method: 'Compaction grouting and mud jacking',
    situation: 'Rio Grande Valley, high water table',
    rating: 'depends',
    sentence:
      'Compaction grouting and mud jacking depend on the site in the Rio Grande Valley, including a high water table, because saturated fine soil may not densify, and water depth matters.',
    shortLabel: 'Depends · may not densify',
    status: 'draft',
  },
  {
    method: 'Compaction grouting and mud jacking',
    situation: 'Sunken slab or walk',
    rating: 'fits',
    sentence:
      'Compaction grouting and mud jacking fit a sunken slab or walk because mud jacking fills the void and lifts the slab.',
    shortLabel: 'Fits · fills and lifts',
    status: 'approved',
  },
  {
    method: 'Compaction grouting and mud jacking',
    situation: 'Tight access',
    rating: 'depends',
    sentence:
      'Compaction grouting and mud jacking depend on the site in tight access because the holes are small, but the pump and hose must reach.',
    shortLabel: 'Depends · hose must reach',
    status: 'draft',
  },
  {
    method: 'Foam injection',
    situation: 'Adobe',
    rating: 'wrong',
    sentence:
      'Foam injection is usually the wrong tool for adobe because it is not a way to support heavy earthen walls.',
    shortLabel: 'Wrong · not for earthen walls',
    status: 'draft',
  },
  {
    method: 'Foam injection',
    situation: 'Wood frame on slab',
    rating: 'depends',
    sentence:
      'Foam injection depends on the site for a wood-frame house on a slab because it is good for slabs and voids and is not a substitute for piers.',
    shortLabel: 'Depends · voids, not piers',
    status: 'approved',
  },
  {
    method: 'Foam injection',
    situation: 'Heavy or commercial',
    rating: 'wrong',
    sentence:
      'Foam injection is usually the wrong tool for a heavy or commercial building because it is not for heavy structural loads.',
    shortLabel: 'Wrong · not structural',
    status: 'approved',
  },
  {
    method: 'Foam injection',
    situation: 'Rock, cobbles, caliche',
    rating: 'depends',
    sentence:
      'Foam injection depends on the site in rock, cobbles, or caliche because it fills voids under concrete and does not fix deeper movement.',
    shortLabel: 'Depends · voids in concrete',
    status: 'draft',
  },
  {
    method: 'Foam injection',
    situation: 'Expansive clay',
    rating: 'wrong',
    sentence:
      'Foam injection is usually the wrong tool in expansive clay because it does not change the moisture that drives swelling.',
    shortLabel: 'Wrong · moisture still drives it',
    status: 'draft',
  },
  {
    method: 'Foam injection',
    situation: 'Collapsible soil or fill',
    rating: 'depends',
    sentence:
      'Foam injection depends on the site in collapsible soil or fill because it applies only where the soil and the depth are known, and movement can continue below the treated zone.',
    shortLabel: 'Depends · may move below',
    status: 'approved',
  },
  {
    method: 'Foam injection',
    situation: 'Rio Grande Valley, high water table',
    rating: 'depends',
    sentence:
      'Foam injection depends on the site in the Rio Grande Valley, including a high water table, because wet or weak soil below can bring the settlement back.',
    shortLabel: 'Depends · settlement can return',
    status: 'approved',
  },
  {
    method: 'Foam injection',
    situation: 'Sunken slab or walk',
    rating: 'fits',
    sentence:
      'Foam injection fits a sunken slab or walk because it gives a quick, controlled lift, and the surface is often walkable the same day.',
    shortLabel: 'Fits · same-day lift',
    status: 'approved',
  },
  {
    method: 'Foam injection',
    situation: 'Tight access',
    rating: 'fits',
    sentence:
      'Foam injection fits tight access because the holes are small and the equipment is light.',
    shortLabel: 'Fits · small light equipment',
    status: 'draft',
  },
  {
    method: 'Drainage and grading',
    situation: 'Adobe',
    rating: 'fits',
    sentence:
      'Drainage and grading fit adobe because keeping water off the base of adobe walls is some of the best protection.',
    shortLabel: 'Fits · water off the wall',
    status: 'approved',
  },
  {
    method: 'Drainage and grading',
    situation: 'Wood frame on slab',
    rating: 'fits',
    sentence:
      'Drainage and grading fit a wood-frame house on a slab because they are often the right first step.',
    shortLabel: 'Fits · often first',
    status: 'approved',
  },
  {
    method: 'Drainage and grading',
    situation: 'Heavy or commercial',
    rating: 'fits',
    sentence:
      'Drainage and grading fit a heavy or commercial building because they are often the right first step when water is the cause.',
    shortLabel: 'Fits · when water is the cause',
    status: 'draft',
  },
  {
    method: 'Drainage and grading',
    situation: 'Rock, cobbles, caliche',
    rating: 'depends',
    sentence:
      'Drainage and grading depend on the site in rock, cobbles, or caliche because they help only if water is driving the movement.',
    shortLabel: 'Depends · only if water moves it',
    status: 'draft',
  },
  {
    method: 'Drainage and grading',
    situation: 'Expansive clay',
    rating: 'depends',
    sentence:
      'Drainage and grading depend on the site in expansive clay because they are a first step and are not enough alone where Mancos Shale heaves.',
    shortLabel: 'Depends · not enough alone',
    status: 'approved',
  },
  {
    method: 'Drainage and grading',
    situation: 'Collapsible soil or fill',
    rating: 'depends',
    sentence:
      'Drainage and grading depend on the site in collapsible soil or fill because they stop new wetting and do not undo collapse that already happened.',
    shortLabel: 'Depends · stops new wetting',
    status: 'approved',
  },
  {
    method: 'Drainage and grading',
    situation: 'Rio Grande Valley, high water table',
    rating: 'depends',
    sentence:
      'Drainage and grading depend on the site in the Rio Grande Valley, including a high water table, because they handle surface water and do not lower a high water table.',
    shortLabel: 'Depends · surface water only',
    status: 'draft',
  },
  {
    method: 'Drainage and grading',
    situation: 'Sunken slab or walk',
    rating: 'depends',
    sentence:
      'Drainage and grading depend on the site for a sunken slab or walk because they can stop the cause and do not lift the slab.',
    shortLabel: 'Depends · does not lift it',
    status: 'draft',
  },
  {
    method: 'Drainage and grading',
    situation: 'Tight access',
    rating: 'fits',
    sentence:
      'Drainage and grading fit tight access because no structural equipment is needed.',
    shortLabel: 'Fits · no structural gear',
    status: 'draft',
  },
];

const ratingWords: Record<Rating, string[]> = {
  fits: ['fit', 'fits'],
  depends: ['depend', 'depends'],
  wrong: ['wrong'],
};

for (const method of methods) {
  for (const situation of situations) {
    const found = cells.filter((cell) => cell.method === method.name && cell.situation === situation.label);
    if (found.length !== 1) {
      throw new Error(`method matrix: expected 1 cell for ${method.name} / ${situation.label}, found ${found.length}`);
    }
  }
}

if (cells.length !== methods.length * situations.length) {
  throw new Error(`method matrix: expected ${methods.length * situations.length} cells, found ${cells.length}`);
}

const drafts = cells.filter((cell) => cell.status === 'draft');
const approved = cells.filter((cell) => cell.status === 'approved');
if (drafts.length !== 23 || approved.length !== 31) {
  throw new Error(`method matrix: expected 23 draft and 31 approved, found ${drafts.length} draft and ${approved.length} approved`);
}

const shortLabels = new Set<string>();
for (const cell of cells) {
  if (shortLabels.has(cell.shortLabel)) {
    throw new Error(`method matrix: duplicate short label “${cell.shortLabel}”`);
  }
  shortLabels.add(cell.shortLabel);
  if (!cell.shortLabel.includes(' · ')) {
    throw new Error(`method matrix: short label missing a rating mark: ${cell.method} / ${cell.situation}`);
  }
  if ((cell.sentence.match(/\./g) || []).length !== 1 || !cell.sentence.endsWith('.')) {
    throw new Error(`method matrix: sentence must be one sentence: ${cell.sentence}`);
  }
  if (cell.sentence === draftLine) {
    throw new Error('method matrix: a stored sentence collides with the draft line');
  }
  const words = ratingWords[cell.rating];
  const lower = cell.sentence.toLowerCase();
  if (!words.some((word) => lower.includes(word))) {
    throw new Error(`method matrix: sentence missing its rating: ${cell.sentence}`);
  }
  if (!lower.includes(cell.method.toLowerCase())) {
    throw new Error(`method matrix: sentence missing the method: ${cell.sentence}`);
  }
}

export function cellIsPublic(cell: MatrixCell): boolean {
  return showDrafts || cell.status === 'approved';
}

export function visibleSentence(cell: MatrixCell): string {
  return cellIsPublic(cell) ? cell.sentence : draftLine;
}

export function visibleLabel(cell: MatrixCell): string {
  return cellIsPublic(cell) ? cell.shortLabel : draftLine;
}

export function labelMark(cell: MatrixCell): string {
  return cell.shortLabel.split(' · ')[0] ?? cell.shortLabel;
}

export function labelReason(cell: MatrixCell): string {
  return cell.shortLabel.split(' · ').slice(1).join(' · ');
}

export const board = methods.map((method) => ({
  method,
  cells: situations.map((situation) => {
    const cell = cells.find((entry) => entry.method === method.name && entry.situation === situation.label);
    if (!cell) throw new Error(`method matrix: missing ${method.name} / ${situation.label}`);
    return cell;
  }),
}));

export const bySituation = situations.map((situation) => ({
  situation,
  entries: methods.map((method) => {
    const cell = cells.find((entry) => entry.method === method.name && entry.situation === situation.label);
    if (!cell) throw new Error(`method matrix: missing ${method.name} / ${situation.label}`);
    return { method, cell };
  }),
}));
