// K9 英语知识图谱数据生成器
// 输入: kb-english.mjs (概念组 + 单元结构)
// 输出: taxonomy-data.js (window.MARBLE_TAXONOMY_DATA, 兼容数学 demo 的可视化引擎)
//        data/quality-report.json
import { CONCEPTS, UNITS } from "./kb-english.mjs";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const ROOT = path.dirname(new URL(import.meta.url).pathname);

// ---------- 确定性随机 ID ----------
let seed = 20260824;
function rnd() {
  seed = (seed * 1103515245 + 12345) & 0x7fffffff;
  return seed / 0x7fffffff;
}
const CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz0123456789";
function id(prefix) {
  let s = "";
  for (let i = 0; i < 10; i++) s += CHARS[Math.floor(rnd() * CHARS.length)];
  return `${prefix}_${s}`;
}
function shortHash(str) {
  return crypto.createHash("sha256").update(str).digest("hex").slice(0, 8);
}

// ---------- 概念索引 ----------
const conceptMap = new Map(CONCEPTS.map(([key, label, domain, prereqs]) => [key, { key, label, domain, prereqs }]));

// ---------- 课标分级 ----------
function standardFor(grade) {
  if (grade <= 4) return ["义教英语课标2022·一级(3-4年级)"];
  if (grade <= 6) return ["义教英语课标2022·二级(5-6年级)"];
  return ["义教英语课标2022·三级(7-9年级)"];
}

// ---------- 1. 展开单元 → 课时 + 知识点 ----------
const lessons = [];
const topics = [];
const lessonTopicLinks = [];

let lessonSeq = 0;
for (const [book, grade, semester, stage, unit, unitTitle, unitLessons] of UNITS) {
  const chapter = `${unit}、${unitTitle}`;
  unitLessons.forEach(([lessonTitle, lessonTopics], li) => {
    lessonSeq += 1;
    const lessonCode = `${book}-U${String(unit).padStart(2, "0")}-L${li + 1}`;
    const lessonId = id("lr_eng");
    const topicIds = [];
    const lesson = {
      id: lessonId,
      stage,
      grade: `${grade}年级`,
      semester,
      lessonCode,
      chapter,
      section: lessonTitle,
      lessonTitle,
      summary: `${book} ${chapter} · ${lessonTitle}`,
      detailMarkdown: "",
      source: { file: "义务教育英语课程标准(2022年版)+人教版教材结构梳理", sheet: book, row: lessonSeq },
      sequence: lessonSeq,
      bookSlug: book,
      curriculumKey: `cneng:${book}:${shortHash(chapter)}`,
      topicIds,
    };
    lessons.push(lesson);
    lessonTopics.forEach(([name, type, conceptKey], ti) => {
      const topicId = id("mt_eng");
      const concept = conceptMap.get(conceptKey);
      if (!concept) throw new Error(`未知概念: ${conceptKey} (${name})`);
      const ageStart = grade + 5;
      const topic = {
        id: topicId,
        type,
        subject: "English",
        domain: concept.domain,
        name,
        description: `学习目标：${name}。`,
        ageRangeStart: ageStart,
        ageRangeEnd: ageStart + 1,
        evidence: [name, `能在听说读写中正确运用「${name}」。`],
        assessmentPrompt: `请让学习者用英语展示「${name}」的掌握情况，并给出一个例子。`,
        standards: standardFor(grade),
        _lessonId: lessonId,
        _localOrder: ti + 1,
        _conceptKey: conceptKey,
        _grade: grade,
        _order: [lessonSeq, ti + 1], // 全局排序键
      };
      topics.push(topic);
      topicIds.push(topicId);
      lessonTopicLinks.push({ lessonId, topicId, localOrder: ti + 1, role: "learningOutcome" });
    });
  });
}

// ---------- 2. 依赖边 ----------
// 排序索引: 每个概念出现的时间序列
const byConcept = new Map();
for (const t of topics) {
  if (!byConcept.has(t._conceptKey)) byConcept.set(t._conceptKey, []);
  byConcept.get(t._conceptKey).push(t);
}
for (const arr of byConcept.values()) arr.sort((a, b) => a._order[0] - b._order[0] || a._order[1] - b._order[1]);

const dependencies = [];
const depKeys = new Set();
function addDep(topicId, prereqId, strength, reason) {
  const key = `${prereqId}→${topicId}`;
  if (topicId === prereqId || depKeys.has(key)) return false;
  depKeys.add(key);
  dependencies.push({ topicId, prerequisiteId: prereqId, strength, reason });
  return true;
}

// 2a. hard: 概念前置链 (链接到前置概念在目标之前最近一次出现)
const skippedConceptPrerequisites = [];
for (const t of topics) {
  const concept = conceptMap.get(t._conceptKey);
  for (const prereqKey of concept.prereqs) {
    const candidates = (byConcept.get(prereqKey) || []).filter(
      (p) => p._order[0] < t._order[0] || (p._order[0] === t._order[0] && p._order[1] < t._order[1])
    );
    if (candidates.length === 0) {
      skippedConceptPrerequisites.push({
        concept: t._conceptKey,
        prerequisite: prereqKey,
        reason: "更早教材位置中未出现该前置概念节点",
      });
      continue;
    }
    const latest = candidates[candidates.length - 1];
    addDep(t.id, latest.id, "hard", `概念前置：掌握「${conceptMap.get(prereqKey).label}」是学习「${concept.label}」的前提`);
  }
}

// 2b. soft: 同一概念的跨课时学习进阶
for (const [key, arr] of byConcept) {
  for (let i = 1; i < arr.length; i++) {
    addDep(arr[i].id, arr[i - 1].id, "soft", `同一概念的跨课时学习进阶：「${conceptMap.get(key).label}」`);
  }
}

// ---------- 3. 教材顺序边 (curriculumSequence) ----------
const curriculumSequenceEdges = [];
for (let i = 1; i < lessons.length; i++) {
  const prev = lessons[i - 1];
  const cur = lessons[i];
  if (prev.bookSlug !== cur.bookSlug) {
    curriculumSequenceEdges.push({ fromLessonId: prev.id, toLessonId: cur.id, scope: "bookTransition", reason: "教材册与册之间的衔接" });
  } else if (prev.chapter !== cur.chapter) {
    curriculumSequenceEdges.push({ fromLessonId: prev.id, toLessonId: cur.id, scope: "chapterTransition", reason: "教材相邻单元过渡" });
  } else {
    curriculumSequenceEdges.push({ fromLessonId: prev.id, toLessonId: cur.id, scope: "withinChapter", reason: "教材同单元相邻顺序" });
  }
}

// ---------- 4. 概念组 ----------
const conceptsSection = [];
const topicConcepts = {};
for (const [key, label, domain] of CONCEPTS) {
  const arr = byConcept.get(key) || [];
  conceptsSection.push({
    key,
    label,
    domain,
    prerequisites: conceptMap.get(key).prereqs,
    topicCount: arr.length,
    anchorTopicId: arr[0] ? arr[0].id : null,
    topicIds: arr.map((t) => t.id),
  });
  for (const t of arr) topicConcepts[t.id] = key;
}

// ---------- 5. centrality (度中心性, 归一化) ----------
const degree = new Map(topics.map((t) => [t.id, 0]));
for (const d of dependencies) {
  degree.set(d.topicId, degree.get(d.topicId) + 1);
  degree.set(d.prerequisiteId, degree.get(d.prerequisiteId) + 1);
}
const nTopics = topics.length;
for (const t of topics) {
  t.centrality = Math.round(((degree.get(t.id) || 0) / Math.max(1, nTopics - 1)) * 1e6) / 1e6;
}

// ---------- 6. topicMetadata ----------
const lessonById = new Map(lessons.map((l) => [l.id, l]));
const topicMetadata = topics.map((t) => {
  const l = lessonById.get(t._lessonId);
  return {
    topicId: t.id,
    lessonId: l.id,
    localOrder: t._localOrder,
    atomicText: t.name,
    sourceFragments: [`${l.bookSlug} ${l.chapter}`],
    supportingEvidence: [],
    splitMethod: "single-outcome",
    stage: l.stage,
    grade: l.grade,
    semester: l.semester,
    lessonCode: l.lessonCode,
    chapter: l.chapter,
    section: l.section,
    lessonTitle: l.lessonTitle,
    sequence: l.sequence,
    bookSlug: l.bookSlug,
    curriculumKey: l.curriculumKey,
    conceptKey: t._conceptKey,
    conceptLabel: conceptMap.get(t._conceptKey).label,
  };
});

// ---------- 7. 质量报告 ----------
function graphCheck() {
  const byId = new Map(topics.map((t) => [t.id, t]));
  const adj = new Map(topics.map((t) => [t.id, []]));
  let dangling = 0,
    selfLoops = 0;
  const pairs = new Set();
  let dupPairs = 0;
  for (const d of dependencies) {
    if (!byId.has(d.topicId) || !byId.has(d.prerequisiteId)) dangling++;
    if (d.topicId === d.prerequisiteId) selfLoops++;
    const pk = `${d.prerequisiteId}→${d.topicId}`;
    if (pairs.has(pk)) dupPairs++;
    pairs.add(pk);
    adj.get(d.prerequisiteId)?.push(d.topicId);
  }
  // 环检测 (依赖边按出现顺序由早指向晚, 理论上无环; 仍做 Kahn 校验)
  const inDeg = new Map(topics.map((t) => [t.id, 0]));
  for (const d of dependencies) inDeg.set(d.topicId, (inDeg.get(d.topicId) || 0) + 1);
  const queue = topics.filter((t) => inDeg.get(t.id) === 0).map((t) => t.id);
  const topo = [];
  const deg = new Map(inDeg);
  while (queue.length) {
    const cur = queue.shift();
    topo.push(cur);
    for (const nxt of adj.get(cur) || []) {
      deg.set(nxt, deg.get(nxt) - 1);
      if (deg.get(nxt) === 0) queue.push(nxt);
    }
  }
  const acyclic = topo.length === topics.length;
  // 无向连通分量
  const undirected = new Map(topics.map((t) => [t.id, []]));
  for (const d of dependencies) {
    undirected.get(d.prerequisiteId)?.push(d.topicId);
    undirected.get(d.topicId)?.push(d.prerequisiteId);
  }
  // 课时内相邻 + 课时顺序边也算入连通性 (与 app.js 的织网一致)
  for (const l of lessons) {
    for (let i = 1; i < l.topicIds.length; i++) {
      undirected.get(l.topicIds[i - 1])?.push(l.topicIds[i]);
      undirected.get(l.topicIds[i])?.push(l.topicIds[i - 1]);
    }
  }
  for (const e of curriculumSequenceEdges) {
    const from = lessonById.get(e.fromLessonId);
    const to = lessonById.get(e.toLessonId);
    if (from?.topicIds?.length && to?.topicIds?.length) {
      undirected.get(from.topicIds[from.topicIds.length - 1])?.push(to.topicIds[0]);
      undirected.get(to.topicIds[0])?.push(from.topicIds[from.topicIds.length - 1]);
    }
  }
  const seen = new Set();
  let components = 0,
    isolated = 0;
  for (const t of topics) {
    if (seen.has(t.id)) continue;
    components++;
    const stack = [t.id];
    let size = 0;
    while (stack.length) {
      const cur = stack.pop();
      if (seen.has(cur)) continue;
      seen.add(cur);
      size++;
      for (const nxt of undirected.get(cur) || []) if (!seen.has(nxt)) stack.push(nxt);
    }
    if (size === 1) isolated++;
  }
  const hardAdj = new Map(topics.map((t) => [t.id, []]));
  const hardIn = new Map(topics.map((t) => [t.id, 0]));
  const totalOut = new Map(topics.map((t) => [t.id, 0]));
  for (const d of dependencies) {
    hardAdj.get(d.prerequisiteId)?.push(d.topicId);
    totalOut.set(d.prerequisiteId, (totalOut.get(d.prerequisiteId) || 0) + 1);
    if (d.strength === "hard") hardIn.set(d.topicId, (hardIn.get(d.topicId) || 0) + 1);
  }
  const outDegs = [...totalOut.values()];
  return {
    danglingEndpoints: dangling,
    selfLoops,
    duplicatePairs: dupPairs,
    acyclic,
    components,
    roots: topics.filter((t) => hardIn.get(t.id) === 0).length,
    leaves: topics.filter((t) => (totalOut.get(t.id) || 0) === 0).length,
    isolated,
    maxHardOutdegree: Math.max(0, ...[...hardAdj.values()].map((a) => a.length)),
    maxTotalOutdegree: Math.max(0, ...outDegs),
  };
}

const hardCount = dependencies.filter((d) => d.strength === "hard").length;
const softCount = dependencies.filter((d) => d.strength === "soft").length;
const byType = {},
  byGrade = {};
for (const t of topics) {
  byType[t.type] = (byType[t.type] || 0) + 1;
  byGrade[t._grade] = (byGrade[t._grade] || 0) + 1;
}
const nameCount = {};
for (const t of topics) nameCount[t.name] = (nameCount[t.name] || 0) + 1;

const lessonsWithOne = lessons.filter((l) => l.topicIds.length === 1).length;
const quality = {
  version: "1.0.0",
  sourceRecords: lessons.length,
  lessonRecords: lessons.length,
  topics: topics.length,
  lessonsWithOneTopic: lessonsWithOne,
  lessonsWithMultipleTopics: lessons.length - lessonsWithOne,
  averageTopicsPerLesson: Math.round((topics.length / lessons.length) * 1000) / 1000,
  maxTopicsPerLesson: Math.max(...lessons.map((l) => l.topicIds.length)),
  lessonTopicLinks: lessonTopicLinks.length,
  dependencies: dependencies.length,
  hardDependencies: hardCount,
  softProgressions: softCount,
  curriculumSequenceEdges: curriculumSequenceEdges.length,
  assignedConcepts: byConcept.size,
  fallbackTopics: 0,
  topicsByType: byType,
  topicsByGrade: Object.fromEntries(Object.entries(byGrade).sort()),
  missingAssessmentPrompt: topics.filter((t) => !t.assessmentPrompt).length,
  missingCentrality: topics.filter((t) => t.centrality == null).length,
  evidenceUnderTwo: topics.filter((t) => (t.evidence || []).length < 2).length,
  duplicateTopicIds: nTopics - new Set(topics.map((t) => t.id)).size,
  duplicateNames: Object.entries(nameCount).filter(([, c]) => c > 1).length,
  lessonsWithoutTopics: lessons.filter((l) => !l.topicIds.length).length,
  overlongAtomicTargets: topics.filter((t) => t.name.length > 40).length,
  splitMethods: { "single-outcome": topics.length },
  skippedConceptPrerequisites,
  graph: graphCheck(),
};

// ---------- 8. 输出 ----------
const data = {
  topics: { version: "1.0.0", topicCount: topics.length, topics: topics.map(({ _lessonId, _localOrder, _conceptKey, _grade, _order, ...rest }) => rest) },
  dependencies: {
    version: "1.0.0",
    note: "hard=概念级必要先修; soft=同一概念的跨课时学习进阶",
    edgeCount: dependencies.length,
    dependencies,
  },
  lessonRecords: {
    version: "1.0.0",
    definition: "一条课时记录对应教材一个单元中的一节课，负责教材位置与课时顺序，不直接充当微节点。",
    lessonCount: lessons.length,
    lessons,
  },
  topicMetadata: { version: "1.0.0", topicCount: topicMetadata.length, topics: topicMetadata },
  lessonTopicLinks: {
    version: "1.0.0",
    definition: "课时与知识点的归属关系，用于同一课时内相邻知识点连线。",
    linkCount: lessonTopicLinks.length,
    links: lessonTopicLinks,
  },
  curriculumSequence: {
    version: "1.0.0",
    definition: "教材课时记录之间的编排顺序，不是知识先修关系。",
    edgeCount: curriculumSequenceEdges.length,
    edges: curriculumSequenceEdges,
  },
  concepts: {
    version: "1.0.0",
    definition: "高阶概念组：把同概念知识点聚簇，概念间存在前置依赖链。",
    conceptCount: conceptsSection.length,
    concepts: conceptsSection,
    topicConcepts,
  },
  quality,
};

const out = `window.MARBLE_TAXONOMY_DATA = ${JSON.stringify(data)};\n`;
fs.writeFileSync(path.join(ROOT, "taxonomy-data.js"), out);
fs.mkdirSync(path.join(ROOT, "data"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "data", "quality-report.json"), JSON.stringify(quality, null, 2));

console.log("=== K9 英语知识图谱 · 数据生成完成 ===");
console.log(`知识点: ${topics.length}, 课时: ${lessons.length}, 概念组: ${conceptsSection.length}`);
console.log(`依赖边: ${dependencies.length} (hard ${hardCount} / soft ${softCount}), 教材顺序边: ${curriculumSequenceEdges.length}`);
console.log(`按类型:`, byType);
console.log(`按年级:`, quality.topicsByGrade);
console.log(`跳过的概念前置: ${skippedConceptPrerequisites.length}`);
console.log(`图检验:`, JSON.stringify(quality.graph));
console.log(`产出: taxonomy-data.js (${(out.length / 1024).toFixed(1)} KB), data/quality-report.json`);
