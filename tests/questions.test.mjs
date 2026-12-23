import test from "node:test";
import assert from "node:assert/strict";
import { baseQuestions, createQuiz, validateBank } from "../src/questions.ts";

test("100 preguntas identificadas, referencias y cuatro opciones únicas", () => {
  assert.equal(baseQuestions.length, 100);
  assert.deepEqual(baseQuestions.map(q => q.id), Array.from({length:100}, (_, i) => i+1));
  assert.doesNotThrow(() => validateBank(baseQuestions));
  for (const q of baseQuestions) {
    assert.equal(q.distractors.length, 3);
    assert.ok(q.references.length >= 1);
    assert.equal(q.distractors.includes(q.answer), false);
  }
});

test("cada sesión conserva todas las preguntas y exactamente una opción correcta", () => {
  for (let i=0; i<50; i++) {
    const quiz = createQuiz();
    assert.equal(quiz.length, 100);
    assert.equal(new Set(quiz.map(q => q.id)).size, 100);
    for (const q of quiz) {
      assert.equal(q.shuffledOptions.length, 4);
      assert.equal(q.shuffledOptions.filter(o => o === q.answer).length, 1);
      assert.deepEqual(new Set(q.shuffledOptions), new Set([q.answer,...q.distractors]));
    }
  }
});

test("la validación detecta identificadores y opciones repetidas y fuentes ausentes", () => {
  const q = baseQuestions[0];
  assert.throws(() => validateBank([q,q]));
  assert.throws(() => validateBank([{...q,distractors:[q.answer,...q.distractors.slice(1)]}]));
  assert.throws(() => validateBank([{...q,references:[]}]));
});

test("regresiones de correcciones críticas", () => {
  const answer = id => baseQuestions.find(q => q.id === id).answer;
  assert.equal(answer(5), "112,5°.");
  assert.equal(answer(7), "3, 2 y 1 millas náuticas.");
  assert.equal(answer(13), "Luces de costado y de alcance.");
  assert.match(answer(40), /remolcado: una larga y tres cortas/);
  assert.match(answer(41), /cada minuto/);
  assert.match(answer(55), /22,5° a popa/);
  assert.match(answer(94), /Río Uruguay.*Arroyo Chuy/);
  assert.match(answer(95), /15 MN.*20 MN.*Río Uruguay/);
});
