document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('questionGeneratorButton');
    const questionMainDiv = document.getElementById('questionMainDiv');

//    const questionDiv = document.getElementById('questionDiv');
    const questionInitDiv = document.getElementById('questionInitDiv');
    const processingDiv = document.getElementById('processingDiv');

    const questionHeader = document.getElementById('questionHeader');
    const choiceDiv = document.getElementById('choiceDiv');
    const explainDiv = document.getElementById('explainDiv');

    generateBtn.addEventListener('click', async () => {
        try {
            // 버튼 누를때마다 초기화
            // todo 문제 생성 중에는 버튼클릭 막기
            questionInitDiv.classList.add('d-none')
            processingDiv.classList.remove('d-none')
            questionHeader.classList.add('d-none')
            choiceDiv.classList.add('d-none')
            explainDiv.classList.add('d-none')

            // api 통신
            const response = await fetch(`/api/toeic/rc/generate-question/${5}/${500}`);
            const data = await response.json(); // {q, o, a, e}
//            const data = {
//                "q": "All new employees must ---------- attend the mandatory orientation session to ensure they are familiar with company policies.",
//                "o": [
//                    "promptly",
//                    "reluctantly",
//                    "occasionally",
//                    "vaguely"
//                ],
//                "a": 0,
//                "e": "이 문제는 문맥에 가장 적절한 부사를 선택하는 어휘 문제입니다.\n\n**문제 해석:** 모든 신입 사원들은 회사 정책에 익숙해지도록 하기 위해 의무적인 오리엔테이션 세션에 ---------- 참석해야 합니다.\n\n**선택지 분석:**\n*   **A. promptly (신속하게, 즉시):** '의무적인(mandatory)' 오리엔테이션에 '신속하게' 참석해야 한다는 의미는 문맥상 매우 자연스럽고, 회사 정책을 빨리 숙지해야 한다는 목적과 잘 부합합니다. TOEIC 시험에서 'mandatory'와 같은 의무를 나타내는 단어와 함께 'promptly'가 정답으로 자주 나옵니다.\n*   **B. reluctantly (마지못해, 꺼려하여):** '의무적인' 세션에 '마지못해' 참석한다는 것은 어색합니다. 회사에서는 신입 사원이 적극적으로 참여하기를 기대합니다.\n*   **C. occasionally (가끔):** '의무적인' 세션에 '가끔' 참석한다는 것은 논리적으로 모순됩니다. 의무적인 것은 보통 특정 시기나 모든 경우에 반드시 참석해야 한다는 의미를 가집니다.\n*   **D. vaguely (모호하게, 불분명하게):** '모호하게' 참석한다는 것은 문법적으로나 의미상으로 말이 되지 않습니다.\n\n따라서, '의무적인 오리엔테이션 세션에 신속하게 참석하여 회사 정책을 숙지하도록 한다'는 문맥에 가장 적합한 부사는 'promptly'입니다."
//            }
            console.log('responseData : ', data)
            let currentAnswer = data.a;

            // 문제 텍스트 생성
            questionHeader.classList.remove('d-none')
            questionHeader.innerText = data.q;

            choiceDiv.classList.remove('d-none')

            data.o.forEach((opt, idx) => {
                const questionButton = document.getElementById('questionBtn' + idx);
                const span = questionButton.querySelector('span');
                span.innerText = opt;

                // 클릭 이벤트 연결
                questionButton.onclick = (e) => handleAnswer(e.currentTarget, idx, data.e, currentAnswer);
            });

            processingDiv.classList.add('d-none')

        } catch (error) {
            console.error(error);
            alert('오류발생')
            processingDiv.classList.add('d-none')
        }
    });

    function handleAnswer(selectedBtn, selectedIdx, explanationText, currentAnswer) {
        const allBtns = document.querySelectorAll('.option-btn');
        allBtns.forEach(btn => btn.disabled = true); // 중복 클릭 방지

        const isCorrect = (selectedIdx == currentAnswer);

        // 결과 알림창 생성
        const feedback = document.createElement('div');
        feedback.className = `alert mt-4 ${isCorrect ? 'alert-success' : 'alert-danger'}`;
        feedback.innerHTML = isCorrect ? '<b>정답입니다!</b>' : `<b>틀렸습니다.</b> 정답은 ${String.fromCharCode(65 + parseInt(currentAnswer))}입니다.`;
        choiceDiv.appendChild(feedback);

        // 해설창 생성
        explainDiv.classList.remove('d-none')
        const expBox = explainDiv.querySelector('p');
        expBox.innerHTML = explanationText;

        // 정답/오답 버튼 색상 변경
        if (isCorrect) {
            selectedBtn.classList.replace('btn-outline-secondary', 'btn-success');
        } else {
            selectedBtn.classList.replace('btn-outline-secondary', 'btn-danger');
            allBtns[currentAnswer].classList.replace('btn-outline-secondary', 'btn-success');
        }
    }
});