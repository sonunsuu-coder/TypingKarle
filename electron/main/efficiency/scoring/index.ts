// ---------------------------------------------------------------------------
// Recovered from the shipped esbuild bundle (dist-electron).
// TypeScript type annotations were erased by the bundler; cross-module symbol
// references were re-linked into ES imports/exports. Statement code, comments
// and string literals are otherwise the shipped bytes.
// ---------------------------------------------------------------------------
import { DEFAULT_PARAGRAPH_FORMAT, DEFAULT_SETTINGS, DOCUMENT_FONTS, PAGE_SIZES } from "./defaults";
import { TOPIC_LABELS, topicOf, weakTopics } from "./topics";
import { activeSheet, evaluateExcelAssertion, formulaFunctions, formulaReferencesRange, parseRef } from "./excelCheckers";
import { evaluateExcelQuestion, evaluateExcelQuestionSet } from "./excelEvaluate";
import { evaluateQuestionSet, integrityReport, selectorTargets } from "./evaluate";
import { excelRssbLdc01 } from "./questionSets/excel-rssb-ldc-01";
import { excelRssbLdc02 } from "./questionSets/excel-rssb-ldc-02";
import { excelRssbLdc03 } from "./questionSets/excel-rssb-ldc-03";
import { excelRssbLdc04 } from "./questionSets/excel-rssb-ldc-04";
import { excelRssbLdc05 } from "./questionSets/excel-rssb-ldc-05";
import { excelRssbLdc06 } from "./questionSets/excel-rssb-ldc-06";
import { excelSet01 } from "./questionSets/excel-set-01";
import { ldcWordPapers, ldcWordPapersKruti } from "./questionSets/ldcWordPapers.generated";
import { modelPapers, modelPapersKruti } from "./questionSets/modelPapers.generated";
import { resolveNodes } from "./checkers";
import { wordCpct01 } from "./questionSets/word-cpct-01";
import { wordCpct02 } from "./questionSets/word-cpct-02";
import { wordPassage01, wordPassage02 } from "./wordPassages";
import { wordSet01 } from "./questionSets/word-set-01";

const scoring_exports = { DEFAULT_PARAGRAPH_FORMAT, DEFAULT_SETTINGS, DOCUMENT_FONTS, PAGE_SIZES, TOPIC_LABELS, activeSheet, evaluateExcelAssertion, evaluateExcelQuestion, evaluateExcelQuestionSet, evaluateQuestionSet, excelRssbLdc01, excelRssbLdc02, excelRssbLdc03, excelRssbLdc04, excelRssbLdc05, excelRssbLdc06, excelSet01, formulaFunctions, formulaReferencesRange, integrityReport, ldcWordPapers, ldcWordPapersKruti, modelPapers, modelPapersKruti, parseRef, resolveNodes, selectorTargets, topicOf, weakTopics, wordCpct01, wordCpct02, wordPassage01, wordPassage02, wordSet01 };

export { DEFAULT_PARAGRAPH_FORMAT, DEFAULT_SETTINGS, DOCUMENT_FONTS, PAGE_SIZES, TOPIC_LABELS, activeSheet, evaluateExcelAssertion, evaluateExcelQuestion, evaluateExcelQuestionSet, evaluateQuestionSet, excelRssbLdc01, excelRssbLdc02, excelRssbLdc03, excelRssbLdc04, excelRssbLdc05, excelRssbLdc06, excelSet01, formulaFunctions, formulaReferencesRange, integrityReport, ldcWordPapers, ldcWordPapersKruti, modelPapers, modelPapersKruti, parseRef, resolveNodes, scoring_exports, selectorTargets, topicOf, weakTopics, wordCpct01, wordCpct02, wordPassage01, wordPassage02, wordSet01 };
