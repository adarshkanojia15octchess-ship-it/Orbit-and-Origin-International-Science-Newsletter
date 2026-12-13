"use client";

import { useState } from "react";

const questions = [
  { prompt:"Which relationship connects a wave's speed, frequency and wavelength in a vacuum?", options:["c = fλ","c = f / λ","c = λ / f","c = f + λ"], answer:0, explanation:"For electromagnetic radiation in a vacuum, the speed of light equals frequency multiplied by wavelength." },
  { prompt:"What does one astronomical unit (AU) represent?", options:["The distance light travels in one year","The defined mean Earth–Sun distance","The distance from Earth to the Moon","The radius of the Milky Way"], answer:1, explanation:"The astronomical unit is defined as exactly 149,597,870,700 metres." },
  { prompt:"Which probe made the first successful landing on Titan?", options:["Voyager 1","Cassini","Huygens","Pioneer 10"], answer:2, explanation:"ESA's Huygens probe descended through Titan's atmosphere and reached its surface on 14 January 2005." },
  { prompt:"Which satellite was launched on 12 December 1961 as the first amateur-radio satellite?", options:["OSCAR I","Sputnik 2","Explorer 1","Telstar 1"], answer:0, explanation:"OSCAR I was built by Project OSCAR and launched as a secondary payload on 12 December 1961." },
];

export default function QuickQuiz() {
  const [answers,setAnswers]=useState<Record<number,number>>({});
  const [submitted,setSubmitted]=useState(false);
  const score=questions.reduce((total,question,index)=>total+(answers[index]===question.answer?1:0),0);
  const complete=questions.every((_,index)=>answers[index]!==undefined);
  return (
    <section className="oo-sd-quiz" aria-labelledby="oo-sd-quiz-title">
      <div className="oo-sd-section-heading">
        <div><span className="kicker">THE QUICK KNOWLEDGE CHECK</span><h2 id="oo-sd-quiz-title">Test your <em>understanding.</em></h2></div>
        <p>Four questions. One small checkpoint in the learning process.</p>
      </div>
      <div className="oo-sd-quiz-list">
        {questions.map((question,index)=>(
          <fieldset className="oo-sd-question" key={question.prompt}>
            <legend><span>0{index+1}</span>{question.prompt}</legend>
            <div className="oo-sd-options">
              {question.options.map((option,optionIndex)=>{
                const selected=answers[index]===optionIndex;
                const stateClass=submitted
                  ? optionIndex===question.answer?" is-correct":selected?" is-incorrect":""
                  : selected?" is-selected":"";
                return <button type="button" className={"oo-sd-option"+stateClass} key={option} aria-pressed={selected}
                  onClick={()=>{setAnswers(current=>({...current,[index]:optionIndex}));setSubmitted(false);}}>
                  <span>{String.fromCharCode(65+optionIndex)}</span>{option}
                </button>;
              })}
            </div>
            {submitted&&<p className="oo-sd-answer-note">{answers[index]===question.answer?"Correct. ":"Not quite. "}{question.explanation}</p>}
          </fieldset>
        ))}
      </div>
      <div className="oo-sd-quiz-actions">
        <button type="button" onClick={()=>setSubmitted(true)} disabled={!complete}>Check answers</button>
        <button type="button" className="oo-sd-reset" onClick={()=>{setAnswers({});setSubmitted(false);}}>Reset quiz</button>
        {submitted&&<strong className="oo-sd-score" aria-live="polite">Score: {score} / {questions.length}</strong>}
      </div>
    </section>
  );
}
