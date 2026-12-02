/**
 * One matrix for /method-comparison and its one-page print sheet.
 *
 * Tim approved every cell. `showDrafts` stays false so a future draft
 * stays unpublished. Published sentences are his wording.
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
  { id: 'valley', label: 'Valley deposits, shallow water table', href: '/albuquerque-nm#north-valley' },
  { id: 'slab', label: 'Sunken slab or walk', href: '/foam-injection-deep-dive' },
  { id: 'access', label: 'Tight access' },
];

export const cells: MatrixCell[] = [
  {
    method: 'Helical piers',
    situation: 'Adobe',
    rating: 'depends',
    sentence:
      'Helical piers on adobe depend on the footing: a concrete footing can hold a bracket, and a mud or rubble foundation usually needs a member to spread the load.',
    shortLabel: 'Depends · footing can hold',
    status: 'approved',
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
      'Helical piers on a heavy or commercial building depend on pier size and count, because the loads differ, and a third-party engineer designs the piers, the grade beam, and the reinforcing for those loads.',
    shortLabel: 'Depends · sized by an engineer',
    status: 'approved',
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
    situation: 'Valley deposits, shallow water table',
    rating: 'fits',
    sentence:
      'Helical piers fit valley deposits with a shallow water table because they are used often here, and the design still needs soil strength, measured in blow counts, and water depth.',
    shortLabel: 'Fits · needs blow counts',
    status: 'approved',
  },
  {
    method: 'Helical piers',
    situation: 'Sunken slab or walk',
    rating: 'depends',
    sentence:
      'Helical piers are not the usual tool for a sidewalk or slab, but they are used when the soil is bad enough and the walk cannot be allowed to move.',
    shortLabel: 'Depends · when the walk cannot move',
    status: 'approved',
  },
  {
    method: 'Helical piers',
    situation: 'Tight access',
    rating: 'depends',
    sentence:
      'Helical piers in tight access can be hand-driven, and that costs more. Depth is less of the issue.',
    shortLabel: 'Depends · hand-driven costs more',
    status: 'approved',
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
    situation: 'Valley deposits, shallow water table',
    rating: 'depends',
    sentence:
      'Push piers in valley deposits with a shallow water table need enough building weight, and in New Mexico they are rarely the right tool. A method that is common where the bad soil is shallower often does not fit here.',
    shortLabel: 'Depends · rarely the right tool',
    status: 'approved',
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
    rating: 'fits',
    sentence:
      'Push piers in tight access need the least equipment, and you still have to reach the bottom of the footing, same as with helicals. They are still not always the right repair.',
    shortLabel: 'Fits · least equipment',
    status: 'approved',
  },
  {
    method: 'Micropiles',
    situation: 'Adobe',
    rating: 'fits',
    sentence:
      'Micropiles are drilled on their own, so an adobe wall, a wood-frame wall, or rammed earth does not change the method. Load and soil still decide the design.',
    shortLabel: 'Fits · drilled on their own',
    status: 'approved',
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
    situation: 'Valley deposits, shallow water table',
    rating: 'depends',
    sentence:
      'Micropiles can be used on any structure in any soil, including a shallow water table, but the type of micropile has to fit the soil and the conditions.',
    shortLabel: 'Depends · type must fit the soil',
    status: 'approved',
  },
  {
    method: 'Micropiles',
    situation: 'Sunken slab or walk',
    rating: 'depends',
    sentence:
      'Micropiles can hold a sidewalk or slab that cannot move, and there is usually a less expensive option.',
    shortLabel: 'Depends · usually a cheaper option',
    status: 'approved',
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
    rating: 'fits',
    sentence:
      'Compaction grouting and mud jacking on adobe are fine, and on a rubble or rock foundation compaction grouting is often the right repair because it changes the soil and needs no structural connection.',
    shortLabel: 'Fits · often the right repair',
    status: 'approved',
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
      'Compaction grouting in rock, cobbles, or caliche has little soil to densify, and once the ground is more than medium dense it is hard to get grout in to improve it.',
    shortLabel: 'Wrong · little soil to densify',
    status: 'approved',
  },
  {
    method: 'Compaction grouting and mud jacking',
    situation: 'Expansive clay',
    rating: 'depends',
    sentence:
      'Compaction grouting in expansive clay can be done, but only when you know whether the clay is swelling or shrinking and why you are grouting. That call belongs with a geotechnical engineer, not a contractor proposing it out of the blue.',
    shortLabel: 'Depends · know swell or shrink',
    status: 'approved',
  },
  {
    method: 'Compaction grouting and mud jacking',
    situation: 'Collapsible soil or fill',
    rating: 'depends',
    sentence:
      'Compaction grouting can be used in collapsible soil or fill because it densifies loose soil, but it needs a competent bearing layer beneath it to rest on.',
    shortLabel: 'Depends · needs a bearing layer',
    status: 'approved',
  },
  {
    method: 'Compaction grouting and mud jacking',
    situation: 'Valley deposits, shallow water table',
    rating: 'wrong',
    sentence:
      'Compaction grouting where the water table is shallow is rarely the right repair. The grout adds weight to soil that can already lose bearing because of the water.',
    shortLabel: 'Wrong · shallow water',
    status: 'approved',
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
    rating: 'fits',
    sentence:
      'Compaction grouting is a good fit in tight access. It needs little room, the hoses are not a problem, and there is little overhead restraint.',
    shortLabel: 'Fits · little room needed',
    status: 'approved',
  },
  {
    method: 'Foam injection',
    situation: 'Adobe',
    rating: 'depends',
    sentence:
      'Foam injection on adobe can be used as a soil improvement, and it only works in the right soils and the right conditions.',
    shortLabel: 'Depends · right soils only',
    status: 'approved',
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
      'Foam injection in rock, cobbles, or caliche is the same idea as compaction grouting, except foam can be designed to fill fissures and fractures. A geotechnical engineer specifies it, because you have to know how and why you are improving the soil.',
    shortLabel: 'Depends · engineer specifies it',
    status: 'approved',
  },
  {
    method: 'Foam injection',
    situation: 'Expansive clay',
    rating: 'depends',
    sentence:
      'Foam injection in expansive clay can be done, but only when you know whether the clay is swelling or shrinking and why you are injecting. A geotechnical engineer specifies it. A contractor does not propose it out of the blue.',
    shortLabel: 'Depends · engineer specifies clay',
    status: 'approved',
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
    situation: 'Valley deposits, shallow water table',
    rating: 'depends',
    sentence:
      'Foam injection depends on the site in valley deposits with a shallow water table because wet or weak soil below can bring the settlement back.',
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
      'Foam injection in tight access uses small holes and light equipment, and the soil still decides whether it is the right repair.',
    shortLabel: 'Fits · small holes',
    status: 'approved',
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
      'Drainage and grading on a heavy or commercial building are often the right first step when water is the cause.',
    shortLabel: 'Fits · first step when water',
    status: 'approved',
  },
  {
    method: 'Drainage and grading',
    situation: 'Rock, cobbles, caliche',
    rating: 'depends',
    sentence:
      'Drainage and grading in rock, cobbles, or caliche help only when water is what is moving the building.',
    shortLabel: 'Depends · only when water moves it',
    status: 'approved',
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
    situation: 'Valley deposits, shallow water table',
    rating: 'fits',
    sentence:
      'Drainage and grading are always a good idea where valley deposits have a shallow water table. They move surface water. They do not lower the water table.',
    shortLabel: 'Fits · surface water only',
    status: 'approved',
  },
  {
    method: 'Drainage and grading',
    situation: 'Sunken slab or walk',
    rating: 'depends',
    sentence:
      'Drainage and grading under a sunken slab or walk can stop the cause, and they do not lift the slab.',
    shortLabel: 'Depends · does not lift the slab',
    status: 'approved',
  },
  {
    method: 'Drainage and grading',
    situation: 'Tight access',
    rating: 'fits',
    sentence:
      'Drainage and grading in tight access need no structural equipment.',
    shortLabel: 'Fits · no structural equipment',
    status: 'approved',
  },
];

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
if (drafts.length !== 0 || approved.length !== 54) {
  throw new Error(`method matrix: expected 0 draft and 54 approved, found ${drafts.length} draft and ${approved.length} approved`);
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
  if (!cell.sentence.endsWith('.')) {
    throw new Error(`method matrix: sentence must end with a period: ${cell.sentence}`);
  }
  if (cell.sentence === draftLine) {
    throw new Error('method matrix: a stored sentence collides with the draft line');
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
